/**
 * A body of revolution about an upright axis (a radar dish, a turntable, a machine's round case), against an upright
 * capsule and against a ray.
 *
 * Its shape is one closed outline in (r, y) — how far out from the axis, how high — turned about the axis. The nearest
 * point of such a body to any point lies in the plane through the axis and that point, and every point of an upright
 * capsule's core lies in one such plane: so the capsule is solved there, in two dimensions, exactly, however the outline
 * bends. The ray is solved against the cone each edge of the outline sweeps.
 */

import * as THREE from 'three'
import type { BoxHit } from './capsule'

export interface Lathe {
  /** Where its axis stands, from the middle of the body it belongs to. */
  x: number
  z: number
  /**
   * Its outline as r, y, r, y ... (y from the body's middle), closed: the last point joins the first. Going round with
   * what is solid on the left: out along the underside, up the rim, back in over the top. Points on the axis have r 0.
   */
  profile: readonly number[]
}

/** Flatter than this (its normal's y) and it is a floor to whoever comes down on it. */
const FLOOR_Y = 0.7

const _n = new THREE.Vector3()
const _hit: BoxHit = { normal: _n, depth: 0 }
const _rayPoint = new THREE.Vector3()
const _rayNormal = new THREE.Vector3()
const _rayHit = { distance: 0, point: _rayPoint, normal: _rayNormal }

/** The furthest it reaches out from its axis. */
export function latheReach(l: Lathe): number {
  let r = 0
  for (let i = 0; i < l.profile.length; i += 2) r = Math.max(r, l.profile[i]!)
  return r
}

/**
 * Whether a box (world, square to it) comes more than `slack` into the body standing with its middle at (cx, cy, cz). Exact:
 * what the box covers, as (r, y), is every distance from its nearest to its farthest from the axis at every height it has,
 * so the two meet where that rectangle meets the outline.
 */
export function latheMeetsBox(l: Lathe, cx: number, cy: number, cz: number, b: THREE.Box3, slack = 0): boolean {
  const x0 = b.min.x + slack - cx - l.x
  const x1 = b.max.x - slack - cx - l.x
  const z0 = b.min.z + slack - cz - l.z
  const z1 = b.max.z - slack - cz - l.z
  const y0 = b.min.y + slack - cy
  const y1 = b.max.y - slack - cy
  if (x1 <= x0 || y1 <= y0 || z1 <= z0) return false
  const r0 = Math.hypot(Math.max(x0, -x1, 0), Math.max(z0, -z1, 0))
  const r1 = Math.hypot(Math.max(-x0, x1), Math.max(-z0, z1))
  const p = l.profile
  const n = p.length
  if (within(p, (r0 + r1) / 2, (y0 + y1) / 2)) return true
  // An edge of the outline through the rectangle: what of it is left once cut by its four sides.
  for (let j = n - 2, i = 0; i < n; j = i, i += 2) {
    let from = 0
    let to = 1
    const cut = (a: number, d: number, low: number, high: number): void => {
      if (Math.abs(d) < 1e-12) {
        if (a <= low || a >= high) to = -1
        return
      }
      const s = (low - a) / d
      const t = (high - a) / d
      from = Math.max(from, Math.min(s, t))
      to = Math.min(to, Math.max(s, t))
    }
    cut(p[j]!, p[i]! - p[j]!, r0, r1)
    cut(p[j + 1]!, p[i + 1]! - p[j + 1]!, y0, y1)
    if (to - from > 1e-6) return true
  }
  return false
}

/** Is the point (r, y) inside the outline? */
function within(p: readonly number[], r: number, y: number): boolean {
  let inside = false
  const n = p.length
  for (let i = 0, j = n - 2; i < n; j = i, i += 2) {
    const yi = p[i + 1]!
    const yj = p[j + 1]!
    if (yi > y !== yj > y && r < ((p[j]! - p[i]!) * (y - yi)) / (yj - yi) + p[i]!) inside = !inside
  }
  return inside
}

/**
 * If `segment` (an upright capsule's core) is within `radius` of the body standing with its middle at (cx, cy, cz), push
 * it out and return the contact, as resolveCapsuleBox does of a box: the true depth, moved by `maxDepth` at the most.
 */
export function resolveCapsuleLathe(segment: THREE.Line3, radius: number, cx: number, cy: number, cz: number, l: Lathe, maxDepth = Number.POSITIVE_INFINITY): BoxHit | null {
  const dx = segment.start.x - cx - l.x
  const dz = segment.start.z - cz - l.z
  const r = Math.hypot(dx, dz)
  const y0 = Math.min(segment.start.y, segment.end.y) - cy
  const y1 = Math.max(segment.start.y, segment.end.y) - cy
  const p = l.profile
  const n = p.length

  // The nearest the core comes to the outline, and which way from the outline to it. (The core is a segment along y at r;
  // an edge's nearest pair with it is at an end of one or the other, or where they cross.)
  let best = Infinity
  let nr = 0
  let ny = 0
  let crosses = false
  for (let j = n - 2, i = 0; i < n; j = i, i += 2) {
    const ar = p[j]!
    const ay = p[j + 1]!
    const br = p[i]!
    const by = p[i + 1]!
    // An edge down the axis is no surface.
    if (ar === 0 && br === 0) continue
    const er = br - ar
    const ey = by - ay
    const len2 = er * er + ey * ey
    if (len2 < 1e-12) continue
    // Where the edge passes the core's line, if it does, and at a height the core has.
    if (Math.abs(er) > 1e-9) {
      const t = (r - ar) / er
      if (t >= 0 && t <= 1) {
        const y = ay + ey * t
        if (y >= y0 && y <= y1) crosses = true
      }
    }
    // The core's two ends to the edge.
    for (let k = 0; k < 2; k++) {
      const y = k === 0 ? y0 : y1
      const t = Math.min(1, Math.max(0, ((r - ar) * er + (y - ay) * ey) / len2))
      const vr = r - (ar + er * t)
      const vy = y - (ay + ey * t)
      const d = vr * vr + vy * vy
      if (d < best) {
        best = d
        nr = vr
        ny = vy
      }
    }
    // The edge's two ends to the core (level with it: straight across).
    for (let k = 0; k < 2; k++) {
      const er0 = k === 0 ? ar : br
      const ey0 = k === 0 ? ay : by
      if (ey0 <= y0 || ey0 >= y1) continue
      const vr = r - er0
      const d = vr * vr
      if (d < best) {
        best = d
        nr = vr
        ny = 0
      }
    }
  }
  if (best === Infinity) return null

  let depth: number
  if (!crosses && !within(p, r, (y0 + y1) / 2)) {
    if (best >= radius * radius) return null
    const d = Math.sqrt(best)
    if (d < 1e-6) return null
    nr /= d
    ny /= d
    depth = radius - d
  } else {
    // The core is in it: out by the face that is nearest to being clear of it, among those it is over.
    depth = Infinity
    for (let j = n - 2, i = 0; i < n; j = i, i += 2) {
      const ar = p[j]!
      const ay = p[j + 1]!
      const er = p[i]! - ar
      const ey = p[i + 1]! - ay
      if (ar === 0 && p[i]! === 0) continue
      const len = Math.hypot(er, ey)
      if (len < 1e-6) continue
      // What is solid is on the left: out is to the right.
      const outR = ey / len
      const outY = -er / len
      // The end of the core deepest behind this face.
      const y = outY >= 0 ? y0 : y1
      const t = ((r - ar) * er + (y - ay) * ey) / (len * len)
      if (t < -0.02 || t > 1.02) continue
      const pen = radius - ((r - ar) * outR + (y - ay) * outY)
      // (Clear of this face already, but for a rounding: in a corner of it, it is another that it is still in.)
      if (pen > 1e-6 && pen < depth) {
        depth = pen
        nr = outR
        ny = outY
      }
    }
    if (depth === Infinity) return null
  }

  // Back into the round: outward along the way from the axis (any way, on it).
  if (r > 1e-6) _n.set((nr * dx) / r, ny, (nr * dz) / r)
  else _n.set(nr, ny, 0)
  _hit.depth = depth
  // Stood on: straight up out of it, not along the slope's own normal, or whoever stands still on one creeps down it.
  if (ny > FLOOR_Y) {
    const up = Math.min(depth / ny, maxDepth)
    segment.start.y += up
    segment.end.y += up
    return _hit
  }
  const applied = Math.min(depth, maxDepth)
  segment.start.addScaledVector(_n, applied)
  segment.end.addScaledVector(_n, applied)
  return _hit
}

/** Where a ray first meets the body standing with its middle at (cx, cy, cz), within `far`, and the way its surface faces. Shared: read it before the next. */
export function rayLathe(ray: THREE.Ray, far: number, cx: number, cy: number, cz: number, l: Lathe): { distance: number; point: THREE.Vector3; normal: THREE.Vector3 } | null {
  const ox = ray.origin.x - cx - l.x
  const oy = ray.origin.y - cy
  const oz = ray.origin.z - cz - l.z
  const { x: vx, y: vy, z: vz } = ray.direction
  const p = l.profile
  const n = p.length
  let best = far
  let found = false
  for (let j = n - 2, i = 0; i < n; j = i, i += 2) {
    const ar = p[j]!
    const ay = p[j + 1]!
    const br = p[i]!
    const by = p[i + 1]!
    if (ar === 0 && br === 0) continue
    const er = br - ar
    const ey = by - ay
    const len = Math.hypot(er, ey)
    if (len < 1e-6) continue
    const outR = ey / len
    const outY = -er / len
    const take = (t: number): void => {
      if (!(t >= 0) || t >= best) return
      const x = ox + vx * t
      const y = oy + vy * t
      const z = oz + vz * t
      const r = Math.hypot(x, z)
      // On the edge: along it, between its ends.
      const k = ((r - ar) * er + (y - ay) * ey) / (len * len)
      if (k < -1e-6 || k > 1 + 1e-6) return
      // (And on it at all: a cone goes on past its tip, upside down, and a ray meets that half of it too.)
      if (Math.abs((r - ar) * outR + (y - ay) * outY) > 1e-4) return
      const nx = r > 1e-6 ? (outR * x) / r : outR
      const nz = r > 1e-6 ? (outR * z) / r : 0
      // Its outside only: a ray that starts in it goes out through it.
      if (nx * vx + outY * vy + nz * vz >= 0) return
      best = t
      found = true
      _rayNormal.set(nx, outY, nz)
    }
    if (Math.abs(ey) < 1e-9) {
      // Flat: a ring of the plane at its height.
      if (Math.abs(vy) > 1e-9) take((ay - oy) / vy)
      continue
    }
    // A cone (a cylinder, straight up): r = ar + m (y - ay).
    const m = er / ey
    const c0 = ar + m * (oy - ay)
    const a = vx * vx + vz * vz - m * m * vy * vy
    const b = 2 * (ox * vx + oz * vz - m * vy * c0)
    const c = ox * ox + oz * oz - c0 * c0
    if (Math.abs(a) < 1e-9) {
      if (Math.abs(b) > 1e-9) take(-c / b)
      continue
    }
    const disc = b * b - 4 * a * c
    if (disc < 0) continue
    const s = Math.sqrt(disc)
    take((-b - s) / (2 * a))
    take((-b + s) / (2 * a))
  }
  if (!found) return null
  _rayHit.distance = best
  _rayPoint.copy(ray.origin).addScaledVector(ray.direction, best)
  return _rayHit
}
