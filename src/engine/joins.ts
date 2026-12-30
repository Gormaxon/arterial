/**
 * Walls that meet join.
 *
 * A wall's build leaves a strip at each end set back from its faces (the frame of its first and last panel). At a free
 * end that is its edge; where two walls meet end to end, or one runs into another's side or into a pillar, the two
 * strips made a notch down the joint, and the wall read as two pieces pushed together rather than one (the user,
 * 2026-12-08). So before every bake each wall is told which of its ends meet another solid piece (Buildable.ends), and
 * builds those ends flush. Worked out from where everything stands, every time, so a wall moved away from another is
 * free again at once and nothing has to be kept in step by hand.
 */

import * as THREE from 'three'
import type { Buildable } from '../entities/buildable'

/** How near two faces count as meeting: the float left by grid arithmetic, as the editor's overlap test allows. */
const TOUCH = 0.02

const _box = new THREE.Box3()

/** Each piece's world box as six numbers (min x y z, max x y z), for the solid visible pieces. */
function solidBoxes(all: readonly Buildable[]): { owners: Buildable[]; boxes: Float64Array } {
  const owners: Buildable[] = []
  for (const b of all) if (b.solid && b.visible) owners.push(b)
  const boxes = new Float64Array(owners.length * 6)
  owners.forEach((b, i) => {
    b.computeAABB(_box)
    boxes.set([_box.min.x, _box.min.y, _box.min.z, _box.max.x, _box.max.y, _box.max.z], i * 6)
  })
  return { owners, boxes }
}

/**
 * The world axis (0 x, 2 z) and its sign that a piece's join axis lies along, or null where it lies along neither
 * (turned other than by quarter turns about the vertical, or tipped): such a wall keeps both ends as they are.
 */
export function joinDirection(b: Buildable): { axis: 0 | 2; sign: 1 | -1 } | null {
  const local = b.joinAxis()
  if (local === null) return null
  b.object.updateMatrix()
  const m = b.object.matrix.elements
  if (Math.abs(m[5]!) < 0.999) return null
  const c = local * 4
  const x = m[c]!
  const z = m[c + 2]!
  if (Math.abs(x) > 0.999) return { axis: 0, sign: x > 0 ? 1 : -1 }
  if (Math.abs(z) > 0.999) return { axis: 2, sign: z > 0 ? 1 : -1 }
  return null
}

/**
 * Does a piece in `boxes` (other than index `self`) stand against the face at `plane` on world axis `k`, facing `dir`
 * (-1 the low face, 1 the high), over enough of the face to be a joint: half the wall's thickness and a metre of its
 * height (or half of it, a low wall).
 */
function faceMet(boxes: Float64Array, self: number, k: 0 | 2, dir: -1 | 1, plane: number): boolean {
  const o = k === 0 ? 2 : 0
  const s = self * 6
  const thick = boxes[s + 3 + o]! - boxes[s + o]!
  const tall = boxes[s + 4]! - boxes[s + 1]!
  const needT = thick * 0.5
  const needY = Math.min(1, tall * 0.5)
  for (let j = 0, n = boxes.length / 6; j < n; j++) {
    if (j === self) continue
    const q = j * 6
    const face = dir < 0 ? boxes[q + 3 + k]! : boxes[q + k]!
    if (Math.abs(face - plane) > TOUCH) continue
    const oy = Math.min(boxes[s + 4]!, boxes[q + 4]!) - Math.max(boxes[s + 1]!, boxes[q + 1]!)
    if (oy < needY) continue
    const ot = Math.min(boxes[s + 3 + o]!, boxes[q + 3 + o]!) - Math.max(boxes[s + o]!, boxes[q + o]!)
    if (ot >= needT) return true
  }
  return false
}

/** Set every wall's `ends` from what its ends stand against. Returns how many changed (each is built again by the bake). */
export function joinEnds(all: readonly Buildable[]): number {
  const { owners, boxes } = solidBoxes(all)
  const index = new Map<Buildable, number>()
  owners.forEach((b, i) => index.set(b, i))
  let changed = 0
  for (const b of all) {
    let ends = 0
    const i = index.get(b)
    const dirn = i === undefined ? null : joinDirection(b)
    if (i !== undefined && dirn) {
      const { axis: k, sign } = dirn
      const lo = faceMet(boxes, i, k, -1, boxes[i * 6 + k]!)
      const hi = faceMet(boxes, i, k, 1, boxes[i * 6 + 3 + k]!)
      // The local low end is the world low face when the wall's axis points along the world's, the high face if against.
      const localLo = sign > 0 ? lo : hi
      const localHi = sign > 0 ? hi : lo
      ends = (localLo ? 1 : 0) | (localHi ? 2 : 0)
    }
    if (b.ends !== ends) {
      b.ends = ends
      changed++
    }
    // And whatever else of its shape goes by what stands round it.
    b.meetNeighbours(owners, boxes)
  }
  return changed
}
