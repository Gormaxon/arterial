/**
 * What of the level lies over and under the middle of every square of a grid, and what stands in it: a whole level looked down
 * through, square by square (engine/navgrid.ts), without a ray cast for it.
 *
 * A ray asks a tree which of ten thousand triangles it meets, and forty thousand squares each asked it five times over. Here
 * each triangle is laid on the grid once, and told to the squares whose middles it covers: a tenth of the work, where the
 * browser's optimising compiler is off and every step is paid for. The sums are the ray's own (physics/rays.ts `straight`), in
 * the same order, so what a square is told is what a ray down through its middle meets, to the last bit. Only where a floor's top
 * and some other face are as good as equally far does the ray's answer hang on the order its tree is built in: `under` says so,
 * and the ray is to be asked.
 */

import { facing, met, type RayTree } from './rays'

/** Two faces nearer to each other than this (metres) may be told in either order. */
const TIE = 1e-5
/** How much farther than its own height a triangle is taken to stand, for what a level ray's sums round (metres). */
const HAIR = 1e-6

/** What `under` met: nothing; the top of something level enough to stand on; any other face; or it cannot tell. */
export const NOTHING = 0
export const TOP = 1
export const OTHER = 2
export const UNSURE = 3

export class Columns {
  /** How high the face is that `under` met. */
  y = 0
  /** Every triangle: its corners' places, nine numbers each, and whether it is a top (its normal within sixty degrees of up). */
  private readonly at: Float64Array
  private readonly top: Uint8Array
  private readonly count: number
  /** By the row it begins in: the first triangle, and after each one the next. The last row each reaches into. */
  private readonly begins: Int32Array
  private readonly after: Int32Array
  private readonly last: Int32Array
  /** Those over the row looked at now. */
  private readonly over: Int32Array
  private overs = 0
  /** What lies over that row's middles: the first in each square, after each one the next, and the sums a ray down there would do. */
  private readonly first: Int32Array
  private next = new Int32Array(1024)
  private sums = new Float64Array(1024 * 6)
  private kind = new Uint8Array(1024)

  /** `trees`: every tree a ray goes through (CollisionSystem.rayTrees). The grid: its corner, how wide a square is, how many each way. */
  constructor(trees: readonly RayTree[], private readonly x0: number, private readonly z0: number, private readonly cell: number, private readonly nx: number, private readonly nz: number) {
    let n = 0
    for (const t of trees) n += t.index.length / 3
    this.count = n
    const at = (this.at = new Float64Array(n * 9))
    const top = (this.top = new Uint8Array(n))
    const begins = (this.begins = new Int32Array(nz).fill(-1))
    const after = (this.after = new Int32Array(n))
    const last = (this.last = new Int32Array(n))
    this.over = new Int32Array(n)
    this.first = new Int32Array(nx).fill(-1)
    let i = 0
    for (const t of trees) {
      const { index, at: places } = t
      for (let k = 0; k < index.length; k += 3, i++) {
        const o = i * 9
        for (let j = 0; j < 3; j++) {
          const v = index[k + j]! * 3
          at[o + j * 3] = places[v]!
          at[o + j * 3 + 1] = places[v + 1]!
          at[o + j * 3 + 2] = places[v + 2]!
        }
        met.triangle = k / 3
        facing(t)
        top[i] = met.ny > 0.5 ? TOP : OTHER
        // The rows whose middles it reaches over (one more either way: what is over a middle is asked exactly, below).
        const az = at[o + 2]!, bz = at[o + 5]!, cz = at[o + 8]!
        const from = Math.max(0, Math.ceil((Math.min(az, bz, cz) - z0) / cell - 0.5) - 1)
        last[i] = Math.min(nz - 1, Math.floor((Math.max(az, bz, cz) - z0) / cell - 0.5) + 1)
        if (last[i]! < from) continue
        after[i] = begins[from]!
        begins[from] = i
      }
    }
  }

  /** The squares of row `z` looked at from here on (`under`). Row after row, from the first. */
  row(z: number): void {
    const { at, over, last, first, x0, cell, nx } = this
    for (let i = this.begins[z]!; i >= 0; i = this.after[i]!) over[this.overs++] = i
    first.fill(-1)
    const oz = this.z0 + (z + 0.5) * cell
    let kept = 0
    let n = 0
    for (let j = 0; j < this.overs; j++) {
      const i = over[j]!
      if (last[i]! > z) over[kept++] = i
      const o = i * 9
      const ax = at[o]!, ay = at[o + 1]!, az = at[o + 2]!
      const bx = at[o + 3]!, bz = at[o + 5]!
      const cx = at[o + 6]!, cz = at[o + 8]!
      if (az > oz ? bz > oz && cz > oz : az < oz && bz < oz && cz < oz) continue
      // (From here on it is `straight` of physics/rays.ts, down the y axis: what does not change along the row first.)
      const px = bx - ax, pz = bz - az, qx = cx - ax, qz = cz - az
      let dn = -(pz * qx - px * qz)
      let sign = 1
      if (dn < 0) {
        sign = -1
        dn = -dn
      } else if (!(dn > 0)) continue
      const py = at[o + 4]! - ay, qy = at[o + 7]! - ay
      const sz = oz - az
      const nX = py * qz - pz * qy, nY = pz * qx - px * qz, onZ = sz * (px * qy - py * qx)
      const low = ax < bx ? (ax < cx ? ax : cx) : bx < cx ? bx : cx
      const high = ax > bx ? (ax > cx ? ax : cx) : bx > cx ? bx : cx
      const to = Math.min(nx - 1, Math.floor((high - x0) / cell - 0.5) + 1)
      for (let x = Math.max(0, Math.ceil((low - x0) / cell - 0.5) - 1); x <= to; x++) {
        const ox = x0 + (x + 0.5) * cell
        if (ox < low || ox > high) continue
        const sx = ox - ax
        const u = sign * -(sz * qx - sx * qz)
        if (u < 0) continue
        const v = sign * -(pz * sx - px * sz)
        if (v < 0 || u + v > dn) continue
        if (n === this.next.length) this.grow()
        const { sums } = this
        const s = n * 6
        sums[s] = sx * nX
        sums[s + 1] = ay
        sums[s + 2] = nY
        sums[s + 3] = onZ
        sums[s + 4] = sign
        sums[s + 5] = dn
        this.kind[n] = this.top[i]!
        this.next[n] = first[x]!
        first[x] = n++
      }
    }
    this.overs = kept
  }

  /**
   * The nearest face straight under the height `from` in the middle of square `x` of the row, no farther down than `far`: what
   * kind it is, and its height in `y`. The faces count either way round.
   */
  under(x: number, from: number, far: number): number {
    const { sums, next, kind } = this
    // The nearest top, and the nearest of all else.
    let top = Infinity, other = Infinity, topY = 0, otherY = 0
    for (let n = this.first[x]!; n >= 0; n = next[n]!) {
      const s = n * 6
      const k = -sums[s + 4]! * (sums[s]! + (from - sums[s + 1]!) * sums[s + 2]! + sums[s + 3]!)
      if (k < 0) continue
      const y = from - k / sums[s + 5]!
      const gone = from - y
      const down = Math.sqrt(gone * gone)
      if (down > far) continue
      if (kind[n] === TOP) {
        if (down < top) {
          top = down
          topY = y
        }
      } else if (down < other) {
        other = down
        otherY = y
      }
    }
    if (top === Infinity && other === Infinity) return NOTHING
    if (Math.abs(top - other) < TIE) return UNSURE
    this.y = top < other ? topY : otherY
    return top < other ? TOP : OTHER
  }

  /**
   * Every triangle that is not level, told to each square it may reach into or touch (all under the box round it): the square, and
   * from what height to what. Where a level ray's height is in none of them, in no square it crosses, nothing stops it.
   */
  standing(tell: (square: number, low: number, high: number) => void): void {
    const { at, x0, z0, cell, nx, nz } = this
    for (let i = 0; i < this.count; i++) {
      const o = i * 9
      const ay = at[o + 1]!, by = at[o + 4]!, cy = at[o + 7]!
      if (ay === by && by === cy) continue
      const low = Math.min(ay, by, cy) - HAIR, high = Math.max(ay, by, cy) + HAIR
      const ax = at[o]!, bx = at[o + 3]!, cx = at[o + 6]!, az = at[o + 2]!, bz = at[o + 5]!, cz = at[o + 8]!
      const fromX = Math.max(0, Math.ceil((Math.min(ax, bx, cx) - x0) / cell) - 1), toX = Math.min(nx - 1, Math.floor((Math.max(ax, bx, cx) - x0) / cell))
      const fromZ = Math.max(0, Math.ceil((Math.min(az, bz, cz) - z0) / cell) - 1), toZ = Math.min(nz - 1, Math.floor((Math.max(az, bz, cz) - z0) / cell))
      for (let z = fromZ; z <= toZ; z++) for (let x = fromX; x <= toX; x++) tell(z * nx + x, low, high)
    }
  }

  private grow(): void {
    const n = this.next.length * 2
    const next = new Int32Array(n), sums = new Float64Array(n * 6), kind = new Uint8Array(n)
    next.set(this.next)
    sums.set(this.sums)
    kind.set(this.kind)
    this.next = next
    this.sums = sums
    this.kind = kind
  }
}
