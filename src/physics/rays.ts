/**
 * A ray through one cell's tree: the nearest of its triangles the ray meets.
 *
 * The tree is three-mesh-bvh's, as it built it; the walk through it is this one, in plain numbers. The library's own
 * goes through three's vectors and makes an object of every triangle met — some forty calls a ray, which a browser with
 * its optimising compiler folds away and the Chromebook, where that is off, runs one by one: 36 microseconds a ray, and a
 * level casts hundreds of thousands as it loads (the enemies' walking map, engine/navgrid.ts; its rooms, entities/rooms.ts).
 * Here it is a fifth of that, and nothing is made. Most rays run straight along an axis (down for a floor, level for a
 * wall): for those a box is four comparisons, and a triangle is passed over by its edges' ends.
 *
 * What it finds is what the library finds, to the last bit — the same sums in the same order, and of two triangles
 * equally far the same one (tools/simtest.ts holds the two against each other).
 */

import * as THREE from 'three'
import type { MeshBVH } from 'three-mesh-bvh'

/** One cell's tree and triangles, as a ray reads them: views of the library's own memory, not copies. */
export interface RayTree {
  /** Its nodes, eight words each. First its box: the low corner, the high one. */
  box: Float32Array
  /** Then a leaf's first triangle; or how many nodes on its second half starts (its first is the next one), and in the word after, the axis it is halved across. */
  word: Uint32Array
  /** The last word in halves: how many triangles a leaf has, and that it is one (LEAF). */
  half: Uint16Array
  /** The corners' places, and which three are each triangle's. */
  at: Float32Array
  index: ArrayLike<number>
}

/** What marks a leaf. */
const LEAF = 0xffff
const NODE_WORDS = 8
/**
 * Metres past the nearest hit so far that a box is still looked into: far more than the sums are out by, so of two
 * triangles as good as equally far the choice is the library's, not a rounding's.
 */
const TIE = 1e-3

/** What the last ray met (`rayThrough` true): how far off and where, and which triangle, in the tree's order; and, once asked for (`facing`), the way that faces. */
export const met = { distance: 0, x: 0, y: 0, z: 0, triangle: -1, nx: 0, ny: 0, nz: 0 }

/** The halves still to look into, three numbers each: its node, how many hits there were when it was put by, and which side of its box is toward the half before it. */
const stack = new Int32Array(3 * 64)
/** Where the nearest hit so far is. */
const near = new Float64Array(3)

/** A tree as a ray reads it: one, or one for each of the geometry's groups. */
export function rayTrees(bvh: MeshBVH): RayTree[] {
  const at = bvh.geometry.getAttribute('position').array as Float32Array
  const index = bvh.geometry.index!.array
  return (bvh as unknown as { _roots: ArrayBuffer[] })._roots.map((root) => ({ box: new Float32Array(root), word: new Uint32Array(root), half: new Uint16Array(root), at, index }))
}

/**
 * The nearest triangle along a ray no farther than `far`, into `met`; false if there is none. `side`: which faces count
 * (three's: those turned toward the ray, those turned away, both).
 */
export function rayThrough(t: RayTree, ox: number, oy: number, oz: number, dx: number, dy: number, dz: number, far: number, side: THREE.Side): boolean {
  if (dx === 0 && dz === 0) return straight(t, 1, 2, 0, oy, oz, ox, dy, far, side, ox, oy, oz)
  if (dy === 0 && dz === 0) return straight(t, 0, 1, 2, ox, oy, oz, dx, far, side, ox, oy, oz)
  if (dx === 0 && dy === 0) return straight(t, 2, 0, 1, oz, ox, oy, dz, far, side, ox, oy, oz)
  return slanting(t, ox, oy, oz, dx, dy, dz, far, side)
}

/** The ray's end: what it met, if anything, into `met`. */
function told(triangle: number, distance: number): boolean {
  if (triangle < 0) return false
  met.triangle = triangle
  met.distance = distance
  met.x = near[0]!
  met.y = near[1]!
  met.z = near[2]!
  return true
}

/** The way the triangle last met faces, into `met` (three's Triangle.getNormal). `t`: the tree it was met in. */
export function facing(t: RayTree): void {
  const at = t.at
  const i = met.triangle * 3
  const a = t.index[i]! * 3, b = t.index[i + 1]! * 3, c = t.index[i + 2]! * 3
  const bx = at[b]!, by = at[b + 1]!, bz = at[b + 2]!
  const px = at[c]! - bx, py = at[c + 1]! - by, pz = at[c + 2]! - bz
  const qx = at[a]! - bx, qy = at[a + 1]! - by, qz = at[a + 2]! - bz
  const nx = py * qz - pz * qy, ny = pz * qx - px * qz, nz = px * qy - py * qx
  const sq = nx * nx + ny * ny + nz * nz
  const k = sq > 0 ? 1 / Math.sqrt(sq) : 0
  met.nx = nx * k
  met.ny = ny * k
  met.nz = nz * k
}

/**
 * A ray straight along the axis A; B and C are the two across it, in turn (x y z, y z x, z x y). It starts at `oa` along
 * and at `ob`, `oc` across, and goes `d` along. (Its start as x, y, z too, for the sums that are taken in that order.)
 */
function straight(t: RayTree, A: number, B: number, C: number, oa: number, ob: number, oc: number, d: number, far: number, side: THREE.Side, ox: number, oy: number, oz: number): boolean {
  const box = t.box, word = t.word, half = t.half, at = t.at, index = t.index
  const inv = 1 / d
  // The side of a box the ray comes in by, and the one it goes out by.
  const into = inv >= 0 ? A : A + 3
  const outof = inv >= 0 ? A + 3 : A
  const B1 = B + 3, C1 = C + 3
  const oneSided = side !== THREE.DoubleSide
  const back = side === THREE.BackSide
  let best = Infinity
  let reach = far
  let tri = -1
  let hits = 0
  let n = 0
  let sp = 0
  for (;;) {
    if (half[n * 2 + 15] === LEAF) {
      let i = word[n + 6]! * 3
      for (const end = i + half[n * 2 + 14]! * 3; i < end; i += 3) {
        let a = index[i]! * 3
        const b = index[i + 1]! * 3
        let c = index[i + 2]! * 3
        // All three corners to one side of it: passed by.
        let aB = at[a + B]!, cB = at[c + B]!
        const bB = at[b + B]!
        if (aB > ob ? bB > ob && cB > ob : aB < ob && bB < ob && cB < ob) continue
        let aC = at[a + C]!, cC = at[c + C]!
        const bC = at[b + C]!
        if (aC > oc ? bC > oc && cC > oc : aC < oc && bC < oc && cC < oc) continue
        if (back) {
          let was = a
          a = c
          c = was
          was = aB
          aB = cB
          cB = was
          was = aC
          aC = cC
          cC = was
        }
        // (three's Ray.intersectTriangle, the terms that are nothing for such a ray left out.)
        const pB = bB - aB, pC = bC - aC, qB = cB - aB, qC = cC - aC
        let dn = d * (pB * qC - pC * qB)
        let sign = 1
        if (dn > 0) {
          if (oneSided) continue
        } else if (dn < 0) {
          sign = -1
          dn = -dn
        } else continue
        const sB = ob - aB, sC = oc - aC
        const u = sign * (d * (sB * qC - sC * qB))
        if (u < 0) continue
        const v = sign * (d * (pB * sC - pC * sB))
        if (v < 0 || u + v > dn) continue
        const ax = at[a]!, ay = at[a + 1]!, az = at[a + 2]!
        const px = at[b]! - ax, py = at[b + 1]! - ay, pz = at[b + 2]! - az
        const qx = at[c]! - ax, qy = at[c + 1]! - ay, qz = at[c + 2]! - az
        const s = -sign * ((ox - ax) * (py * qz - pz * qy) + (oy - ay) * (pz * qx - px * qz) + (oz - az) * (px * qy - py * qx))
        if (s < 0) continue
        const end1 = oa + d * (s / dn)
        const gone = oa - end1
        const dist = Math.sqrt(gone * gone)
        if (dist > far || !(dist < best)) continue
        best = dist
        if (dist + TIE < reach) reach = dist + TIE
        tri = i / 3
        near[A] = end1
        near[B] = ob
        near[C] = oc
        hits++
      }
    } else {
      // The half it comes to first, then (put by) the other. (Across the ray, neither is first: the lower one, as the library.)
      const axis = word[n + 7]!
      const second = n + word[n + 6]! * NODE_WORDS
      const forward = axis !== A || d >= 0
      stack[sp] = forward ? second : n + NODE_WORDS
      stack[sp + 1] = hits
      stack[sp + 2] = forward ? axis : axis + 3
      sp += 3
      n = forward ? n + NODE_WORDS : second
      if (!(box[n + B]! > ob || box[n + B1]! < ob || box[n + C]! > oc || box[n + C1]! < oc || (box[n + into]! - oa) * inv > reach || (box[n + outof]! - oa) * inv < 0)) continue
    }
    for (;;) {
      if (sp === 0) return told(tri, best)
      sp -= 3
      n = stack[sp]!
      if (stack[sp + 1] !== hits) {
        // Its first half gave the nearest so far: that settles it if it is not into this half's box yet.
        const e = stack[sp + 2]!
        if (e < 3 ? near[e]! <= box[n + e]! : near[e - 3]! >= box[n + e]!) continue
      }
      if (!(box[n + B]! > ob || box[n + B1]! < ob || box[n + C]! > oc || box[n + C1]! < oc || (box[n + into]! - oa) * inv > reach || (box[n + outof]! - oa) * inv < 0)) break
    }
  }
}

/** Any other ray. */
function slanting(t: RayTree, ox: number, oy: number, oz: number, dx: number, dy: number, dz: number, far: number, side: THREE.Side): boolean {
  const box = t.box, word = t.word, half = t.half, at = t.at, index = t.index
  const ix = 1 / dx, iy = 1 / dy, iz = 1 / dz
  // The sides of a box the ray comes in by, and those it goes out by.
  const x0 = ix >= 0 ? 0 : 3, x1 = 3 - x0
  const y0 = iy >= 0 ? 1 : 4, y1 = 5 - y0
  const z0 = iz >= 0 ? 2 : 5, z1 = 7 - z0
  const oneSided = side !== THREE.DoubleSide
  const back = side === THREE.BackSide
  let best = Infinity
  let reach = far
  let tri = -1
  let hits = 0
  let n = 0
  let sp = 0
  for (;;) {
    if (half[n * 2 + 15] === LEAF) {
      let i = word[n + 6]! * 3
      for (const end = i + half[n * 2 + 14]! * 3; i < end; i += 3) {
        const a = index[back ? i + 2 : i]! * 3, b = index[i + 1]! * 3, c = index[back ? i : i + 2]! * 3
        // (three's Ray.intersectTriangle.)
        const ax = at[a]!, ay = at[a + 1]!, az = at[a + 2]!
        const px = at[b]! - ax, py = at[b + 1]! - ay, pz = at[b + 2]! - az
        const qx = at[c]! - ax, qy = at[c + 1]! - ay, qz = at[c + 2]! - az
        const nx = py * qz - pz * qy, ny = pz * qx - px * qz, nz = px * qy - py * qx
        let dn = dx * nx + dy * ny + dz * nz
        let sign = 1
        if (dn > 0) {
          if (oneSided) continue
        } else if (dn < 0) {
          sign = -1
          dn = -dn
        } else continue
        const sx = ox - ax, sy = oy - ay, sz = oz - az
        const u = sign * (dx * (sy * qz - sz * qy) + dy * (sz * qx - sx * qz) + dz * (sx * qy - sy * qx))
        if (u < 0) continue
        const v = sign * (dx * (py * sz - pz * sy) + dy * (pz * sx - px * sz) + dz * (px * sy - py * sx))
        if (v < 0 || u + v > dn) continue
        const s = -sign * (sx * nx + sy * ny + sz * nz)
        if (s < 0) continue
        const k = s / dn
        const hx = ox + dx * k, hy = oy + dy * k, hz = oz + dz * k
        const gx = ox - hx, gy = oy - hy, gz = oz - hz
        const dist = Math.sqrt(gx * gx + gy * gy + gz * gz)
        if (dist > far || !(dist < best)) continue
        best = dist
        if (dist + TIE < reach) reach = dist + TIE
        tri = i / 3
        near[0] = hx
        near[1] = hy
        near[2] = hz
        hits++
      }
    } else {
      const axis = word[n + 7]!
      const second = n + word[n + 6]! * NODE_WORDS
      const forward = (axis === 0 ? dx : axis === 1 ? dy : dz) >= 0
      stack[sp] = forward ? second : n + NODE_WORDS
      stack[sp + 1] = hits
      stack[sp + 2] = forward ? axis : axis + 3
      sp += 3
      // (The half it comes to first is put by last, and so taken up next.)
      stack[sp] = forward ? n + NODE_WORDS : second
      stack[sp + 1] = hits
      sp += 3
    }
    for (;;) {
      if (sp === 0) return told(tri, best)
      sp -= 3
      n = stack[sp]!
      if (stack[sp + 1] !== hits) {
        const e = stack[sp + 2]!
        if (e < 3 ? near[e]! <= box[n + e]! : near[e - 3]! >= box[n + e]!) continue
      }
      // Does it go through the box, within reach? (A ray along one of its faces is in it: the comparisons are made so that
      // what is no number — nothing times no end — says nothing.)
      let from = (box[n + x0]! - ox) * ix
      let to = (box[n + x1]! - ox) * ix
      const fromY = (box[n + y0]! - oy) * iy, toY = (box[n + y1]! - oy) * iy
      if (from > toY || fromY > to) continue
      if (fromY > from || from !== from) from = fromY
      if (toY < to || to !== to) to = toY
      const fromZ = (box[n + z0]! - oz) * iz, toZ = (box[n + z1]! - oz) * iz
      if (from > toZ || fromZ > to) continue
      if (fromZ > from || from !== from) from = fromZ
      if (toZ < to || to !== to) to = toZ
      if (from <= reach && to >= 0) break
    }
  }
}
