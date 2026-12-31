/**
 * The level as the enemies walk it, and the way to you from everywhere at once: a crowd's pathfinding done once for all
 * of them, not once for each.
 *
 *   The grid    the level's floors in CELL-metre squares, every storey of them: for each square, each floor a man can
 *               stand on in it (a surface with room over it for him — not inside a wall, not under a pipe), and which
 *               floor of each neighbouring square he can cross to (a step he can take, no wall between at his knees).
 *               Worked out from the level's own collision, a slice at a time (`build`, `buildAsync`); again whenever the
 *               level's static collision changes.
 *   The field   from every floor he could walk from, how many squares it is to the one you are standing on, round walls,
 *               through doors that are open, up and down stairs — the solid things that move (a door's leaves, a crate)
 *               stamped onto the grid afresh each time. Worked out again as you move, a slice a frame (`tick`), into a
 *               second copy that takes over when it is done, so a fight never waits for it.
 *
 * An enemy asks the way (`toward`: downhill on the field, round corners and through doorways, from wherever it is), and
 * whether a step is clear (`clear`: the floor there, no wall or solid thing in the way, no drop) — a look-up each, where
 * every rifleman had cast his own rays through the level, several times a second, for both. Each is asked from where he
 * is, height and all: the floor he is on is the one under his feet, not the storey above or below.
 *
 * (Every storey: the grid was one floor only, looked for a little under where the player starts — and Level 1 and Level
 * 2 start at the top of a 56 m shaft, so it found no floor at all in either: nothing stopped an enemy walking into a
 * wall, and nothing led one round it. The user, 2026-11-24: "enemies get stuck on wall decorations and sometimes in walls
 * and objects".)
 */

import * as THREE from 'three'
import type { CollisionSystem } from '../physics/collision'
import { Columns, NOTHING, OTHER, TOP, UNSURE } from '../physics/columns'
import { met } from '../physics/rays'

/** Metres a cell is across. */
export const NAV_CELL = 1
/** How far over the floor (metres) walls are looked for, and the step up or down a man can take between two cells. */
const KNEE = 0.5
const STEP = 0.6
/**
 * And how far over it where a closed side truly stops is looked for a second time: a big pipe lying on its saddles is
 * wider at a man's chest than at his knees, and kept clear of it only down there he walked along it with his chest in it
 * (2026-12-31: the turbines' penstocks in Level 3, the cooling pipes in Level 4).
 */
const CHEST = 1.2
/**
 * Two floors further apart than a step may still be one stair: up to this far, the floor is looked for between them too
 * (CLIMB_PROBES places), and they are joined if it climbs a step at a time. (Asked only at the squares' middles, a stair
 * at 0.55 a metre in 0.18 risers rose three risers across one pair and four, 0.72, across the next: cut there, and with
 * it every way up. The user, 2026-12-24: "the enemies below you will just go below the platform to the closest point".)
 */
const CLIMB = 1.3
const CLIMB_PROBES = 3
/** Room a man needs over a floor for it to be one he can stand on (metres). */
const HEAD = 1.8
/** At most this many floors one over another in a square, and surfaces a column is looked down through for them. */
const MAX_LAYERS = 8
const MAX_HITS = 64
/** A man this far over the floor under him is not on it (falling, flying, inside something): the grid has no say. */
const ON_FLOOR = 2.5
/** Cells beyond this many from you are not worked out: an enemy that far off walks straight at you until it is nearer. */
const FIELD_REACH = 90
/** And on the way to a place that stays where it is (wayTo): worked out once, so further. */
const WAY_REACH = 180
const UNREACHED = 0xffff
/** How often a second the field is worked out again (sooner when you move to another cell). */
const FIELD_HZ = 4
/** Your feet this far over the floor the way leads to (metres): a storey up, not on a step or a crate. */
const PERCH_M = 2.2
/** On something: its box this near your feet (metres; in it, when it is hollow: a dish), and this wide at least: not a man's head. */
const PERCH_NEAR = 0.3
const PERCH_WIDE = 2
/** Off it, in a jump: still on it, no further than this from over it. */
const PERCH_KEPT = 4
/** The four ways out of a square, as `link` holds them: +X, -X, +Z, -Z. */
const PX = 0
const NX = 1
const PZ = 2
const NZ = 3

/** Something solid that moves, as the grid sees it: its box, or the boxes of its pieces (physics/collision.ts). */
export interface NavSolid {
  solid: boolean
  aabb: THREE.Box3
  walkRound?: readonly THREE.Box3[]
}

/**
 * A way to a place that stays where it is (NavGrid.wayTo): a field of its own over the same squares, worked out once, a
 * slice a frame after the one to you, and again if the level's floors change. For who is sent somewhere, not after you.
 */
export class NavWay {
  /** Cells to it, per node; null: not worked out yet. */
  dist: Uint16Array | null = null
  constructor(readonly at: THREE.Vector3) {}
}

export class NavGrid {
  minX = 0
  minZ = 0
  /** The lowest the level is built (its height, metres). */
  bottom = -Infinity
  nx = 0
  nz = 0
  /** Squares in the grid (nx * nz). A floor is a node: layer * cells + square. */
  cells = 0
  /** Floors one over another in the square that has most (each square's from its highest, layer 0, down). */
  layers = 0
  /** Floor height per node; NaN: no floor. */
  floor = new Float32Array(0)
  /** Per node: bit 2, its floor is flat — level with, and crossable to, a floor in each of its four neighbours. */
  side = new Uint8Array(0)
  /** Per node, four of them (PX, NX, PZ, NZ): the layer of the floor next door it crosses to that way; -1, none. */
  link = new Int8Array(0)
  /**
   * Per node, four of them (as `link`): on a side it cannot be crossed out of, how far from the square's middle the wall
   * there truly stands, if inside the square (metres, under half a cell); NaN, none in it. The grid is metre squares, so
   * a wall's face partway into one let a man's edge go on to the square's own edge: half a metre into the wall (the
   * user, 2026-12-07: "enemies slightly phase through walls, like they embed themselves a bit"). `wallStop` reads it.
   */
  wall = new Float32Array(0)
  /** Ready to be asked (the grid is built). */
  ready = false
  /** Where the level's player starts (kept for the world that sets it; the grid looks for every floor). */
  ground = 0
  /** The static collision it was built from (CollisionSystem.signature). */
  private builtFor = ''
  private building: Generator<void> | null = null
  private buildingFor = ''

  // ---- the field
  /** Cells to you, per node (UNREACHED: not reached); the one being asked, and the one being worked out. */
  private dist = new Uint16Array(0)
  private next = new Uint16Array(0)
  /** Nodes covered this time by solid things that move. */
  private blocked = new Uint8Array(0)
  private queue = new Int32Array(0)
  private qHead = 0
  private qTail = 0
  private filling = false
  /** The ways asked for (wayTo), and the one of them being worked out. */
  private readonly ways: NavWay[] = []
  private wayFilling: NavWay | null = null
  /** The node the field leads to (-1: none yet), and the one being worked out toward. */
  private target = -1
  private fillTarget = -1
  private sinceFill = Infinity
  /** A field has been worked out at least once. */
  fieldReady = false
  /**
   * What you are up on, its box as it is now (null: nothing): something that moves, hung over the floor the way leads to (a
   * dish in its shaft, a lift between floors). The way ends under you there, where nobody reaches you nor sees you: who
   * comes for you waits out from under it (entities/soldier.ts waitOut).
   */
  perch: THREE.Box3 | null = null

  constructor(private readonly collision: CollisionSystem) {}

  /**
   * The level it was worked out for is gone (World.clear): its way to you is not asked for again until worked out afresh
   * — it would lead the next level's crowd by the old one's walls. The grid itself is kept: it is built again only if the
   * next level's collision differs (`current`), and a level loaded again as it was (every restart) keeps it: built anew
   * each time, it was seconds of a slow machine's frames after every restart.
   */
  forget(): void {
    this.ways.length = 0
    this.wayFilling = null
    this.fieldReady = false
    this.perch = null
    this.filling = false
    this.target = -1
    this.sinceFill = Infinity
  }

  /** The whole grid, at once. */
  build(): void {
    for (const _ of this.buildSteps()) {
      /* all of it */
    }
  }

  /** The grid built a slice at a time, `slice` awaited between (a loading screen paints). */
  async buildAsync(slice: () => Promise<void> = async () => {}, sliceMs = 14): Promise<void> {
    let t = performance.now()
    for (const _ of this.buildSteps()) {
      if (performance.now() - t > sliceMs) {
        await slice()
        t = performance.now()
      }
    }
  }

  /** Is it built for the level as it stands? (Not: built again by `tick`, a slice a frame.) */
  get current(): boolean {
    return this.ready && this.builtFor === this.collision.signature
  }

  private *buildSteps(): Generator<void> {
    const sig = this.collision.signature
    const b = this.collision.staticBounds(new THREE.Box3())
    this.ready = false
    if (b.isEmpty()) {
      this.builtFor = sig
      return
    }
    const nx = Math.max(1, Math.ceil((b.max.x - b.min.x) / NAV_CELL))
    const nz = Math.max(1, Math.ceil((b.max.z - b.min.z) / NAV_CELL))
    const cells = nx * nz
    // Each square's floors, from the top down, every surface over its middle one after another, whichever way it faces
    // (physics/columns.ts). A floor is a surface's top with open air over it, HEAD at least, up to the last thing above —
    // not the top of a slab under another's top (inside a wall: its floor runs under it), not under a pipe.
    const found = new Float32Array(cells * MAX_LAYERS).fill(NaN)
    const count = new Uint8Array(cells)
    let layers = 0
    const top = b.max.y + 1
    const bottom = b.min.y - 1
    const { collision } = this
    const columns = new Columns(collision.rayTrees, b.min.x, b.min.z, NAV_CELL, nx, nz)
    yield
    for (let z = 0; z < nz; z++) {
      columns.row(z)
      for (let x = 0; x < nx; x++) {
        const c = z * nx + x
        // The last surface met over the one now, and whether there was open air under it (an underside, or the sky).
        let aboveY = Infinity
        let openUnder = true
        let from = top
        for (let k = 0; k < MAX_HITS && from > bottom; k++) {
          let kind = columns.under(x, from, from - bottom)
          let y = columns.y
          if (kind === UNSURE) {
            // (Two faces at one height: which of them a ray down there meets.)
            if (!collision.meets(b.min.x + (x + 0.5) * NAV_CELL, from, b.min.z + (z + 0.5) * NAV_CELL, 0, -1, 0, from - bottom, THREE.DoubleSide)) break
            kind = collision.metFacing().ny > 0.5 ? TOP : OTHER
            y = met.y
          }
          if (kind === NOTHING) break
          if (kind === TOP) {
            if (openUnder && aboveY - y >= HEAD && count[c]! < MAX_LAYERS) found[c * MAX_LAYERS + count[c]!++] = y
            openUnder = false
          } else openUnder = true
          aboveY = y
          from = y - 0.002
        }
        if (count[c]! > layers) layers = count[c]!
      }
      yield
    }
    layers = Math.max(1, layers)
    const nodes = cells * layers
    const floor = new Float32Array(nodes).fill(NaN)
    for (let c = 0; c < cells; c++) for (let l = 0; l < count[c]!; l++) floor[l * cells + c] = found[c * MAX_LAYERS + l]!
    const side = new Uint8Array(nodes)
    const link = new Int8Array(nodes * 4).fill(-1)
    // Where something stands at a man's knee over each floor (LEVEL), or up to a climb higher (ABOVE), in its square: only
    // there are rays cast for walls. Most of a level is open floor.
    const LEVEL = 1
    const ABOVE = 2
    const AT_CHEST = 4
    const stands = new Uint8Array(nodes)
    columns.standing((c, low, high) => {
      for (let l = 0; l < count[c]!; l++) {
        const f = floor[l * cells + c]!
        const knee = f + KNEE
        if (high < knee || low > knee + CLIMB) continue
        stands[l * cells + c]! |= (low <= knee ? LEVEL | ABOVE : ABOVE) | (low <= f + CHEST && high >= f + CHEST ? AT_CHEST : 0)
      }
    })
    yield
    // Does the floor climb from `fa` to `fb`, the next square along, a step at a time?
    const climbs = (ax: number, az: number, dx: number, dz: number, fa: number, fb: number): boolean => {
      const up = Math.max(fa, fb)
      let was = fa
      for (let i = 1; i <= CLIMB_PROBES; i++) {
        const k = (i / (CLIMB_PROBES + 1)) * NAV_CELL
        if (!collision.meets(b.min.x + (ax + 0.5) * NAV_CELL + dx * k, up + KNEE, b.min.z + (az + 0.5) * NAV_CELL + dz * k, 0, -1, 0, KNEE + CLIMB + 0.1)) return false
        collision.metFacing()
        if (met.ny <= 0.5 || Math.abs(met.y - was) > STEP) return false
        was = met.y
      }
      return Math.abs(fb - was) <= STEP
    }
    // Which floor next door each floor crosses to: the one within a step of it (the nearest), with no wall between at
    // his knees (faces turned either way: a wall's face is only met from in front of it, and one cast seeing both is
    // half the casts of looking from each end).
    const pair = (c: number, n: number, ax: number, az: number, dx: number, dz: number, out: number, back: number): void => {
      for (let la = 0; la < count[c]!; la++) {
        const fa = floor[la * cells + c]!
        let lb = -1
        let best = CLIMB
        for (let l = 0; l < count[n]!; l++) {
          const d = Math.abs(floor[l * cells + n]! - fa)
          if (d <= best) {
            best = d
            lb = l
          }
        }
        if (lb < 0) continue
        const fb = floor[lb * cells + n]!
        if (best > STEP && !climbs(ax, az, dx, dz, fa, fb)) continue
        const stood = (stands[la * cells + c]! | stands[lb * cells + n]!) & (fa === fb ? LEVEL : ABOVE)
        if (stood && collision.meets(b.min.x + (ax + 0.5) * NAV_CELL, Math.max(fa, fb) + KNEE, b.min.z + (az + 0.5) * NAV_CELL, dx, 0, dz, NAV_CELL, THREE.DoubleSide)) continue
        link[(la * cells + c) * 4 + out] = lb
        link[(lb * cells + n) * 4 + back] = la
      }
    }
    for (let z = 0; z < nz; z++) {
      for (let x = 0; x < nx; x++) {
        const c = z * nx + x
        if (!count[c]) continue
        if (x + 1 < nx) pair(c, c + 1, x, z, 1, 0, PX, NX)
        if (z + 1 < nz) pair(c, c + nx, x, z, 0, 1, PZ, NZ)
      }
      yield
    }
    // Flat: crossable each of the four ways to a floor level with its own — the floor anywhere in it is its own height.
    for (let n = 0; n < nodes; n++) {
      const f = floor[n]!
      if (Number.isNaN(f)) continue
      const c = n % cells
      let flat = true
      for (let w = 0; w < 4 && flat; w++) {
        const l = link[n * 4 + w]!
        const nb = l < 0 ? -1 : this.stepCell(c, w, nx, cells)
        if (nb < 0 || Math.abs(floor[l * cells + nb]! - f) > 0.01) flat = false
      }
      if (flat) side[n]! |= 4
    }
    // Where each floor's closed sides truly stop: a ray from its middle at the knee, and one at the chest where something
    // stands there too, out half a cell, each way it cannot be crossed (only those: a square's edges, a fraction of the
    // grid); the nearer of the two.
    const wall = new Float32Array(nodes * 4).fill(NaN)
    for (let z = 0; z < nz; z++) {
      for (let x = 0; x < nx; x++) {
        const c = z * nx + x
        for (let l = 0; l < count[c]!; l++) {
          const n = l * cells + c
          const st = stands[n]!
          if (!(st & (LEVEL | AT_CHEST))) continue
          for (let w = 0; w < 4; w++) {
            if (link[n * 4 + w]! >= 0) continue
            const dx = w === PX ? 1 : w === NX ? -1 : 0
            const dz = w === PZ ? 1 : w === NZ ? -1 : 0
            const mx = b.min.x + (x + 0.5) * NAV_CELL
            const mz = b.min.z + (z + 0.5) * NAV_CELL
            let out = NAV_CELL * 0.5
            if (st & LEVEL && collision.meets(mx, floor[n]! + KNEE, mz, dx, 0, dz, out, THREE.DoubleSide)) wall[n * 4 + w] = out = met.distance
            if (st & AT_CHEST && collision.meets(mx, floor[n]! + CHEST, mz, dx, 0, dz, out, THREE.DoubleSide)) wall[n * 4 + w] = met.distance
          }
        }
      }
      yield
    }
    this.minX = b.min.x
    this.minZ = b.min.z
    this.bottom = b.min.y
    this.nx = nx
    this.nz = nz
    this.cells = cells
    this.layers = layers
    this.floor = floor
    this.side = side
    this.link = link
    this.wall = wall
    this.dist = new Uint16Array(nodes).fill(UNREACHED)
    this.next = new Uint16Array(nodes).fill(UNREACHED)
    this.blocked = new Uint8Array(nodes)
    this.queue = new Int32Array(nodes)
    for (const w of this.ways) w.dist = null
    this.wayFilling = null
    this.filling = false
    this.fieldReady = false
    this.target = -1
    this.sinceFill = Infinity
    this.builtFor = sig
    this.ready = true
  }

  /** The square next to `c` the way `w` goes, or -1 off the grid. */
  private stepCell(c: number, w: number, nx = this.nx, cells = this.cells): number {
    const x = c % nx
    if (w === PX) return x + 1 < nx ? c + 1 : -1
    if (w === NX) return x > 0 ? c - 1 : -1
    if (w === PZ) return c + nx < cells ? c + nx : -1
    return c - nx >= 0 ? c - nx : -1
  }

  /** The square at (x, z), or -1 off the grid. */
  cellAt(x: number, z: number): number {
    const cx = Math.floor((x - this.minX) / NAV_CELL)
    const cz = Math.floor((z - this.minZ) / NAV_CELL)
    if (cx < 0 || cz < 0 || cx >= this.nx || cz >= this.nz) return -1
    return cz * this.nx + cx
  }

  /**
   * The floor someone at (x, y, z) is on: the highest in that square at or under his feet (a step up allowed), so long as
   * he is no more than `reach` over it. -1: none (off the grid, no floor under him, or not on it).
   */
  nodeAt(x: number, y: number, z: number, reach = ON_FLOOR): number {
    const c = this.cellAt(x, z)
    if (c < 0) return -1
    for (let l = 0; l < this.layers; l++) {
      const n = l * this.cells + c
      const f = this.floor[n]!
      if (Number.isNaN(f)) return -1
      if (f <= y + STEP) return y - f <= reach ? n : -1
    }
    return -1
  }

  /** The floor a man on node `a` crosses to going way `w` (one of the four), now; -1 if he cannot. */
  private open(a: number, w: number): number {
    const l = this.link[a * 4 + w]!
    if (l < 0) return -1
    const c = this.stepCell(a % this.cells, w)
    if (c < 0) return -1
    const n = l * this.cells + c
    return this.blocked[n] ? -1 : n
  }

  /** From node `a`, a diagonal (ways `wx` then `wz`, or `wz` then `wx`): the floor it reaches if both ways round are open; else -1. */
  private corner(a: number, wx: number, wz: number): number {
    const m1 = this.open(a, wx)
    const m2 = this.open(a, wz)
    if (m1 < 0 || m2 < 0) return -1
    const n1 = this.open(m1, wz)
    const n2 = this.open(m2, wx)
    return n1 >= 0 && n1 === n2 ? n1 : -1
  }

  /** The node a step of (dx, dz) squares (each -1, 0 or 1) from `a` reaches by the grid; -1 if it cannot be taken. */
  private stepFrom(a: number, dx: number, dz: number): number {
    const wx = dx > 0 ? PX : NX
    const wz = dz > 0 ? PZ : NZ
    if (dx && dz) return this.corner(a, wx, wz)
    if (dx) return this.open(a, wx)
    if (dz) return this.open(a, wz)
    return a
  }

  // ---- the field ---------------------------------------------------------------------------------------------------

  /**
   * Once a frame: build the grid if the level has changed (a slice of it), and work the field out toward `goal` (a
   * slice of it), for up to `budgetMs` milliseconds. `solids` are the solid things that move, stamped on as they are now
   * each time the field is begun.
   */
  tick(goal: THREE.Vector3, dt: number, budgetMs: number, solids: Iterable<NavSolid>): void {
    const until = performance.now() + budgetMs
    if (!this.current) {
      const sig = this.collision.signature
      if (!this.building || this.buildingFor !== sig) {
        this.building = this.buildSteps()
        this.buildingFor = sig
      }
      while (performance.now() < until) {
        if (this.building.next().done) {
          this.building = null
          break
        }
      }
      if (!this.current) return
    }
    this.sinceFill += dt
    const goalNode = this.goalNode(goal)
    this.perch = this.perchAt(goal, goalNode, solids)
    if (!this.filling) {
      // (A way that is wanted has its turn between two of the ones to you, over what stood about as the last was begun.)
      if (this.fieldReady && (this.wayFilling || this.ways.some((w) => !w.dist))) {
        this.fillWay(until)
        return
      }
      if (goalNode < 0 || (goalNode === this.target && this.sinceFill < 1 / FIELD_HZ)) return
      this.beginFill(goalNode, solids)
    }
    this.fill(until)
  }

  /** The way to `at`, a place that stays where it is: asked with `toward` and `distanceAt` once it has been worked out. */
  wayTo(at: THREE.Vector3): NavWay {
    for (const w of this.ways) if (w.at.distanceToSquared(at) < 0.01) return w
    const w = new NavWay(at.clone())
    this.ways.push(w)
    return w
  }

  private fillWay(until: number): void {
    if (!this.wayFilling) {
      const w = this.ways.find((q) => !q.dist)!
      const goal = this.goalNode(w.at)
      if (goal < 0) {
        w.dist = new Uint16Array(this.floor.length).fill(UNREACHED)
        return
      }
      this.wayFilling = w
      this.next.fill(UNREACHED)
      this.next[goal] = 0
      this.queue[0] = goal
      this.qHead = 0
      this.qTail = 1
    }
    if (!this.spread(until)) return
    this.wayFilling.dist = this.next.slice()
    this.wayFilling = null
  }

  /**
   * The floor the way to you leads to: of the squares round you, the one nearest under your feet that can be walked to
   * from beside it — so at the edge of a walkway (the square's middle past it) it is the walkway, not the floor below;
   * on a crate or a rail, the floor beside it; and mid-jump, the floor you left.
   */
  private goalNode(at: THREE.Vector3): number {
    let best = Infinity
    let node = -1
    for (let dz = -1; dz <= 1; dz++) {
      for (let dx = -1; dx <= 1; dx++) {
        const n = this.nodeAt(at.x + dx * NAV_CELL, at.y, at.z + dz * NAV_CELL, Infinity)
        if (n < 0) continue
        const o = n * 4
        if (this.link[o]! < 0 && this.link[o + 1]! < 0 && this.link[o + 2]! < 0 && this.link[o + 3]! < 0) continue
        const score = Math.max(0, at.y - this.floor[n]! - 0.3) + (dx || dz ? 0.8 + 0.2 * (Math.abs(dx) + Math.abs(dz)) : 0)
        if (score < best) {
          best = score
          node = n
        }
      }
    }
    return node >= 0 ? node : this.nodeAt(at.x, at.y, at.z, Infinity)
  }

  /** `perch`, you at `at` with the way leading to `node`: kept through a jump, till there is a floor under you again or you are well clear of it. */
  private perchAt(at: THREE.Vector3, node: number, solids: Iterable<NavSolid>): THREE.Box3 | null {
    if (node < 0 || at.y - this.floor[node]! <= PERCH_M) return null
    for (const s of solids) {
      const { min, max } = s.aabb
      if (!s.solid || at.x < min.x || at.x > max.x || at.z < min.z || at.z > max.z || at.y < min.y - PERCH_NEAR || at.y > max.y + PERCH_NEAR) continue
      if (Math.min(max.x - min.x, max.z - min.z) >= PERCH_WIDE) return s.aabb
    }
    const was = this.perch
    return was && at.x > was.min.x - PERCH_KEPT && at.x < was.max.x + PERCH_KEPT && at.z > was.min.z - PERCH_KEPT && at.z < was.max.z + PERCH_KEPT ? was : null
  }

  /** Is `p` on the grid with no way to you at all (you are up where nothing walks to)? */
  cutOff(p: THREE.Vector3): boolean {
    if (!this.fieldReady) return false
    const a = this.nodeAt(p.x, p.y, p.z)
    return a >= 0 && this.dist[a] === UNREACHED
  }

  private beginFill(goal: number, solids: Iterable<NavSolid>): void {
    this.blocked.fill(0)
    for (const s of solids) {
      if (!s.solid) continue
      if (s.walkRound) for (const b of s.walkRound) this.block(b)
      else this.block(s.aabb)
    }
    this.next.fill(UNREACHED)
    this.fillTarget = goal
    this.next[goal] = 0
    this.queue[0] = goal
    this.qHead = 0
    this.qTail = 1
    this.filling = true
  }

  /** What a solid thing's box stands in the way of: only over the floor, under a man's head. */
  private block(a: THREE.Box3): void {
    const cells = this.cells
    const x0 = Math.max(0, Math.floor((a.min.x - this.minX) / NAV_CELL))
    const x1 = Math.min(this.nx - 1, Math.floor((a.max.x - this.minX) / NAV_CELL))
    const z0 = Math.max(0, Math.floor((a.min.z - this.minZ) / NAV_CELL))
    const z1 = Math.min(this.nz - 1, Math.floor((a.max.z - this.minZ) / NAV_CELL))
    if ((x1 - x0 + 1) * (z1 - z0 + 1) > 400) return
    for (let z = z0; z <= z1; z++) {
      for (let x = x0; x <= x1; x++) {
        for (let l = 0; l < this.layers; l++) {
          const i = l * cells + z * this.nx + x
          const f = this.floor[i]!
          if (Number.isNaN(f)) break
          if (a.min.y < f + 1.6 && a.max.y > f + 0.25) this.blocked[i] = 1
        }
      }
    }
  }

  private fill(until: number): void {
    if (!this.spread(until)) return
    // Done: this field takes over.
    const t = this.dist
    this.dist = this.next
    this.next = t
    this.target = this.fillTarget
    this.filling = false
    this.sinceFill = 0
    this.fieldReady = true
  }

  /** The field being worked out carried on from where it had got to: true once it is all of it. */
  private spread(until: number): boolean {
    // The four ways out of each node written out, on locals: a method call and its property loads for every neighbour
    // of every node was a microsecond each without the optimising compiler.
    const nx = this.nx
    const cells = this.cells
    const next = this.next
    const queue = this.queue
    const blocked = this.blocked
    const link = this.link
    const reach = this.wayFilling ? WAY_REACH : FIELD_REACH
    let head = this.qHead
    let tail = this.qTail
    let n = 0
    while (head < tail) {
      const a = queue[head++]!
      const d = next[a]! + 1
      if (d <= reach) {
        const c = a % cells
        const x = c % nx
        const o = a * 4
        for (let w = 0; w < 4; w++) {
          const l = link[o + w]!
          if (l < 0) continue
          const nc = w === PX ? (x + 1 < nx ? c + 1 : -1) : w === NX ? (x > 0 ? c - 1 : -1) : w === PZ ? (c + nx < cells ? c + nx : -1) : c - nx
          if (nc < 0) continue
          const nb = l * cells + nc
          if (next[nb] === UNREACHED && !blocked[nb]) {
            next[nb] = d
            queue[tail++] = nb
          }
        }
      }
      if ((++n & 63) === 0 && performance.now() > until) {
        this.qHead = head
        this.qTail = tail
        return false
      }
    }
    this.qHead = head
    this.qTail = tail
    return true
  }

  /**
   * The way to you from `p` (flat, unit, into `out`): toward the neighbouring square nearest you on the field, of the
   * eight (a corner only if both its sides are open). Null if `p` is not on the field (off the grid, too far, shut off).
   * With `way`, not to you: to where that leads (wayTo).
   */
  toward(p: THREE.Vector3, out: THREE.Vector3, way?: NavWay): THREE.Vector3 | null {
    const dist = way ? way.dist : this.fieldReady ? this.dist : null
    if (!dist || !this.ready) return null
    const a = this.nodeAt(p.x, p.y, p.z)
    if (a < 0) return null
    const here = dist[a]!
    if (here === UNREACHED) return null
    let best = here
    let bx = 0
    let bz = 0
    for (let dz = -1; dz <= 1; dz++) {
      for (let dx = -1; dx <= 1; dx++) {
        if (!dx && !dz) continue
        const nb = this.stepFrom(a, dx, dz)
        if (nb < 0) continue
        // A diagonal step is longer: weighed so a straight one at the same count is taken.
        const v = dist[nb]! + (dx && dz ? 0.4 : 0)
        if (v < best) {
          best = v
          bx = dx
          bz = dz
        }
      }
    }
    // On your floor, or hemmed in: no way to give.
    if (bx === 0 && bz === 0) return null
    // Toward the middle of that square (which also keeps him off the walls of a corridor).
    const c = a % this.cells
    const cx = this.minX + ((c % this.nx) + bx + 0.5) * NAV_CELL
    const cz = this.minZ + (Math.floor(c / this.nx) + bz + 0.5) * NAV_CELL
    out.set(cx - p.x, 0, cz - p.z)
    const l = out.length()
    if (l < 1e-4) return out.set(bx, 0, bz).normalize()
    return out.divideScalar(l)
  }

  /**
   * The way from `p` to `to` (flat, unit, into `out`), round walls: straight while the floor between is open; else a step
   * on the field to you that brings him level with where `to` stands on it (on toward you when `to` is nearer you, back
   * along it when further), leaning to the side `to` is on. For keeping with someone (a shield carrier's men, him with
   * a crawler) without a path of its own. Null if `p` is not on the field or he is there.
   */
  follow(p: THREE.Vector3, to: THREE.Vector3, out: THREE.Vector3): THREE.Vector3 | null {
    out.set(to.x - p.x, 0, to.z - p.z)
    const far = out.length()
    if (far < 0.3) return null
    out.divideScalar(far)
    if (this.clear(p, out, far) !== false) return out
    if (!this.fieldReady) return null
    const a = this.nodeAt(p.x, p.y, p.z)
    if (a < 0) return null
    const here = this.dist[a]!
    const there = this.distanceAt(to)
    if (here === UNREACHED || !Number.isFinite(there)) return null
    const ax = out.x
    const az = out.z
    let best = Infinity
    let bx = 0
    let bz = 0
    for (let dz = -1; dz <= 1; dz++) {
      for (let dx = -1; dx <= 1; dx++) {
        if (!dx && !dz) continue
        const nb = this.stepFrom(a, dx, dz)
        if (nb < 0) continue
        const v = this.dist[nb]!
        if (v === UNREACHED) continue
        // Off the field's own steps (neither one on nor one back) only to stay level with him, never wandering.
        const along = Math.abs(v - here) > 0.5 ? 0 : 0.6
        const l = dx && dz ? Math.SQRT2 : 1
        const score = Math.abs(v - there) + along - ((dx * ax + dz * az) / l) * 0.45 + (dx && dz ? 0.1 : 0)
        if (score < best) {
          best = score
          bx = dx
          bz = dz
        }
      }
    }
    if (bx === 0 && bz === 0) return null
    const c = a % this.cells
    const cx = this.minX + ((c % this.nx) + bx + 0.5) * NAV_CELL
    const cz = this.minZ + (Math.floor(c / this.nx) + bz + 0.5) * NAV_CELL
    out.set(cx - p.x, 0, cz - p.z)
    const l = out.length()
    if (l < 1e-4) return out.set(bx, 0, bz).normalize()
    return out.divideScalar(l)
  }

  /** The floor's height under someone standing at (x, y, z) if it is somewhere flat (with nothing standing on it now); else null. */
  flatFloor(x: number, y: number, z: number): number | null {
    if (!this.ready) return null
    const a = this.nodeAt(x, y, z, 0.3)
    if (a < 0 || (this.side[a]! & 4) === 0 || this.blocked[a]) return null
    return this.floor[a]!
  }

  /**
   * May a man at height `y` go from (fx, fz) to (tx, tz) by the grid: the same square, or a neighbour whose floor he can
   * cross to (round a corner, both ways round it open)? True off the grid, or where he is on no floor it knows (inside
   * something already, falling, flying: let out), so it only ever stops a step through a wall or up a sheer edge.
   */
  canEnter(fx: number, fz: number, tx: number, tz: number, y: number): boolean {
    if (!this.ready) return true
    const a = this.nodeAt(fx, y, fz)
    if (a < 0) return true
    const c = a % this.cells
    const n = this.cellAt(tx, tz)
    if (n === c) return true
    if (n < 0) return false
    const nx = this.nx
    const dx = (n % nx) - (c % nx)
    const dz = Math.floor(n / nx) - Math.floor(c / nx)
    // A step over more than one cell (a hard shove, a blast's throw, a dodge, a long frame): walked a half cell at a time,
    // every crossing asked — once let through unasked, and a man thrown at a wall went through it (the user, 2026-11-24:
    // "enemies phase through walls sometimes").
    if (dx < -1 || dx > 1 || dz < -1 || dz > 1) {
      const steps = Math.ceil(Math.max(Math.abs(tx - fx), Math.abs(tz - fz)) / (NAV_CELL * 0.5))
      let px = fx
      let pz = fz
      let py = y
      for (let i = 1; i <= steps; i++) {
        const qx = fx + ((tx - fx) * i) / steps
        const qz = fz + ((tz - fz) * i) / steps
        if (!this.canEnter(px, pz, qx, qz, py)) return false
        // On whatever floor that step came onto (a stair taken partway).
        const on = this.nodeAt(qx, py, qz)
        if (on >= 0) py = this.floor[on]!
        px = qx
        pz = qz
      }
      return true
    }
    return this.stepFrom(a, dx, dz) >= 0
  }

  /**
   * Where a body `r` metres in half-width, at height `y`, stepping along one axis (`alongX`: x, else z) from `from` to
   * `to` with `across` its other coordinate, may get to: `to`, unless its leading edge would pass a wall standing inside
   * the square that edge is in (`wall`) — then up to the wall and no further, never back from `from` (one in a wall
   * already is not pushed: let walk out). Asked after `canEnter`, which holds it at a closed square's own edge.
   */
  wallStop(alongX: boolean, from: number, to: number, across: number, y: number, r: number): number {
    const s = Math.sign(to - from)
    if (!s || !this.ready) return to
    const edge = to + s * r
    const n = alongX ? this.nodeAt(edge, y, across) : this.nodeAt(across, y, edge)
    if (n < 0) return to
    const d = this.wall[n * 4 + (alongX ? (s > 0 ? PX : NX) : s > 0 ? PZ : NZ)]!
    if (!(d < NAV_CELL * 0.5)) return to
    const c = n % this.cells
    const mid = alongX ? this.minX + ((c % this.nx) + 0.5) * NAV_CELL : this.minZ + (Math.floor(c / this.nx) + 0.5) * NAV_CELL
    const stop = mid + s * (d - r)
    return s > 0 ? Math.min(to, Math.max(from, stop)) : Math.max(to, Math.min(from, stop))
  }

  /**
   * A step from (fx, fz) to `to` by a body `r` metres in half-width, at height `y`: `to` moved clear of the walls standing
   * inside the square it is in, by `most` metres at the most, and while it is not clear of one yet, no further along it.
   * `wallStop` asks only of what is ahead, and a square is crossed into if its middle is open: going along a thin wall's
   * line, a man came in by its end and went on inside it, a metre and more (the cloaker, 2026-12-24). He goes round the end.
   */
  besideWalls(fx: number, fz: number, to: { x: number; z: number }, y: number, r: number, most: number): void {
    if (!this.ready) return
    const n = this.nodeAt(to.x, y, to.z)
    if (n < 0) return
    const c = n % this.cells
    const ox = this.offWalls(n * 4 + PX, n * 4 + NX, this.minX + ((c % this.nx) + 0.5) * NAV_CELL, to.x, r)
    const oz = this.offWalls(n * 4 + PZ, n * 4 + NZ, this.minZ + (Math.floor(c / this.nx) + 0.5) * NAV_CELL, to.z, r)
    if (ox === 0 && oz === 0) return
    const px = Math.min(most, Math.max(-most, ox))
    const pz = Math.min(most, Math.max(-most, oz))
    if (Math.abs(oz - pz) > 0.02) to.x = fx
    if (Math.abs(ox - px) > 0.02) to.z = fz
    to.x += px
    to.z += pz
  }

  /** How far a body `r` in half-width at `at` is from clear of the walls on two facing sides of a square with its middle at `mid` (between them, in a gap narrower than it is). */
  private offWalls(plus: number, minus: number, mid: number, at: number, r: number): number {
    const up = this.wall[plus]!
    const down = this.wall[minus]!
    const hi = up < NAV_CELL * 0.5 ? mid + up - r : Infinity
    const lo = down < NAV_CELL * 0.5 ? mid - down + r : -Infinity
    if (lo > hi) return (lo + hi) / 2 - at
    return at > hi ? hi - at : at < lo ? lo - at : 0
  }

  /** How many cells it is to you from `p`, on the field (Infinity: not on it). */
  distanceAt(p: THREE.Vector3, way?: NavWay): number {
    const dist = way ? way.dist : this.fieldReady ? this.dist : null
    if (!dist || !this.ready) return Infinity
    const a = this.nodeAt(p.x, p.y, p.z)
    if (a < 0) return Infinity
    const d = dist[a]!
    return d === UNREACHED ? Infinity : d
  }

  /**
   * Can a man walk from `p` `reach` metres along `dir` (flat, unit)? Every square the step passes into must have a floor
   * he can step onto from the last, with no wall or solid thing in the way, and no drop. Null if `p` is on no floor the
   * grid knows (ask the level itself).
   */
  clear(p: THREE.Vector3, dir: THREE.Vector3, reach: number): boolean | null {
    if (!this.ready) return null
    let a = this.nodeAt(p.x, p.y, p.z)
    if (a < 0) return null
    const steps = Math.max(1, Math.ceil(reach / (NAV_CELL * 0.5)))
    for (let s = 1; s <= steps; s++) {
      const t = (reach * s) / steps
      const n = this.cellAt(p.x + dir.x * t, p.z + dir.z * t)
      if (n < 0) return false
      const c = a % this.cells
      if (n === c) continue
      const dx = (n % this.nx) - (c % this.nx)
      const dz = Math.floor(n / this.nx) - Math.floor(c / this.nx)
      const nb = this.stepFrom(a, dx, dz)
      if (nb < 0) return false
      a = nb
    }
    return true
  }
}
