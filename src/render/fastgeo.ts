/**
 * Faster stand-ins for three.js geometry steps the boot leans on, with the same results.
 *
 * three's versions work a vertex at a time through Vector3 methods and attribute getters, and `mergeVertices` builds a
 * text key per vertex. On the Chromebook, which runs JavaScript with its optimising compilers switched off, every one
 * of those calls is paid for in full: building the gauntlets and the suit was about a third of the boot. These do the
 * same arithmetic, in the same order, straight on the arrays. Anything they do not cover (interleaved or normalised
 * attributes, morph targets, tangents, stored bounds) goes to three's own version.
 */

import * as THREE from 'three'
import { mergeVertices } from 'three/examples/jsm/utils/BufferGeometryUtils.js'

type Attr = THREE.BufferAttribute | THREE.InterleavedBufferAttribute

function plain(a: Attr | undefined): a is THREE.BufferAttribute {
  return !!a && !(a as THREE.InterleavedBufferAttribute).isInterleavedBufferAttribute && !a.normalized
}

const _nm = new THREE.Matrix3()

/** Does `m` only turn, stretch and move (its last row 0 0 0 1), as everything placed in a level is? Then what it divides by is 1. */
const affine = (e: readonly number[]): boolean => e[3] === 0 && e[7] === 0 && e[11] === 0 && e[15] === 1

/** The places of `n` vertices of `from`, put through `m`, into `to` from its vertex `at` on (`from` itself, to move them where they are). */
export function placePoints(from: Float32Array, m: THREE.Matrix4, to: Float32Array, at: number, n: number): void {
  const e = m.elements
  // (Its numbers taken out of the matrix once: read from it for every vertex, that was half of what a vertex cost.)
  const e0 = e[0]!, e1 = e[1]!, e2 = e[2]!, e4 = e[4]!, e5 = e[5]!, e6 = e[6]!, e8 = e[8]!, e9 = e[9]!, e10 = e[10]!, e12 = e[12]!, e13 = e[13]!, e14 = e[14]!
  if (affine(e)) {
    for (let i = 0, o = at * 3, end = n * 3; i < end; i += 3, o += 3) {
      const x = from[i]!, y = from[i + 1]!, z = from[i + 2]!
      to[o] = e0 * x + e4 * y + e8 * z + e12
      to[o + 1] = e1 * x + e5 * y + e9 * z + e13
      to[o + 2] = e2 * x + e6 * y + e10 * z + e14
    }
    return
  }
  const e3 = e[3]!, e7 = e[7]!, e11 = e[11]!, e15 = e[15]!
  for (let i = 0, o = at * 3, end = n * 3; i < end; i += 3, o += 3) {
    const x = from[i]!, y = from[i + 1]!, z = from[i + 2]!
    const w = 1 / (e3 * x + e7 * y + e11 * z + e15)
    to[o] = (e0 * x + e4 * y + e8 * z + e12) * w
    to[o + 1] = (e1 * x + e5 * y + e9 * z + e13) * w
    to[o + 2] = (e2 * x + e6 * y + e10 * z + e14) * w
  }
}

/** The normals of `n` vertices of `from`, turned as `m` turns what they are on, into `to` from its vertex `at` on. */
export function placeNormals(from: Float32Array, m: THREE.Matrix4, to: Float32Array, at: number, n: number): void {
  const k = _nm.getNormalMatrix(m).elements
  const k0 = k[0]!, k1 = k[1]!, k2 = k[2]!, k3 = k[3]!, k4 = k[4]!, k5 = k[5]!, k6 = k[6]!, k7 = k[7]!, k8 = k[8]!
  // (A flat face's corners lie side by side and face one way: worked out once for all of them.)
  let hx = NaN, hy = NaN, hz = NaN, nx = 0, ny = 0, nz = 0
  for (let i = 0, o = at * 3, end = n * 3; i < end; i += 3, o += 3) {
    const x = from[i]!, y = from[i + 1]!, z = from[i + 2]!
    if (x !== hx || y !== hy || z !== hz) {
      hx = x
      hy = y
      hz = z
      nx = k0 * x + k3 * y + k6 * z
      ny = k1 * x + k4 * y + k7 * z
      nz = k2 * x + k5 * y + k8 * z
      const inv = 1 / (Math.sqrt(nx * nx + ny * ny + nz * nz) || 1)
      nx *= inv
      ny *= inv
      nz *= inv
    }
    to[o] = nx
    to[o + 1] = ny
    to[o + 2] = nz
  }
}

/** `g.applyMatrix4(m)`. */
export function transformGeometry(g: THREE.BufferGeometry, m: THREE.Matrix4): THREE.BufferGeometry {
  const pos = g.attributes.position as Attr | undefined
  const nor = g.attributes.normal as Attr | undefined
  if (g.attributes.tangent || g.boundingBox || g.boundingSphere || (pos && !(plain(pos) && pos.itemSize === 3)) || (nor && !(plain(nor) && nor.itemSize === 3))) return g.applyMatrix4(m)
  if (pos) {
    placePoints(pos.array as Float32Array, m, pos.array as Float32Array, 0, pos.count)
    pos.needsUpdate = true
  }
  if (nor) {
    placeNormals(nor.array as Float32Array, m, nor.array as Float32Array, 0, nor.count)
    nor.needsUpdate = true
  }
  return g
}

/**
 * `g.clone()`, for merging or moving: a plain geometry, whatever shape `g` was made as. (three's own makes a new one of that
 * shape first, from its default measures, only to have it overwritten: a rounded box by the thousand vertices, thrown away
 * for every part of every prop — a fifth of the time a level took to build on the Chromebook.)
 */
export const plainCopy = (g: THREE.BufferGeometry): THREE.BufferGeometry => new THREE.BufferGeometry().copy(g)

/**
 * A copy placed by `m`, for merging (its stored bounds dropped: the merge works out its own): `g.clone().applyMatrix4(m)`
 * through transformGeometry.
 */
export function placedCopy(g: THREE.BufferGeometry, m: THREE.Matrix4): THREE.BufferGeometry {
  const c = plainCopy(g)
  c.boundingBox = null
  c.boundingSphere = null
  return transformGeometry(c, m)
}

/** The box round `n` vertices of `a`, from its vertex `at` on, into `out` (empty round none). */
export function boundPoints(a: Float32Array, at: number, n: number, out: THREE.Box3): THREE.Box3 {
  let minX = Infinity, minY = Infinity, minZ = Infinity, maxX = -Infinity, maxY = -Infinity, maxZ = -Infinity
  for (let i = at * 3, end = i + n * 3; i < end; i += 3) {
    const x = a[i]!, y = a[i + 1]!, z = a[i + 2]!
    if (x < minX) minX = x
    if (y < minY) minY = y
    if (z < minZ) minZ = z
    if (x > maxX) maxX = x
    if (y > maxY) maxY = y
    if (z > maxZ) maxZ = z
  }
  out.min.set(minX, minY, minZ)
  out.max.set(maxX, maxY, maxZ)
  return out
}

/**
 * `computeBoundingSphere` of vertices whose box is known: its middle, out to the farthest of them. They come as pieces, one
 * after another, `counts` of them each, with the box round each (`bounds`: its low corner, its high one); the piece that could
 * reach farthest is looked through first, and one whose box reaches no farther than the farthest vertex yet not at all.
 */
export function sphereRound(a: Float32Array, box: THREE.Box3, bounds: readonly number[], counts: readonly number[]): THREE.Sphere {
  if (box.isEmpty()) return new THREE.Sphere(new THREE.Vector3(), -1)
  const cx = (box.min.x + box.max.x) * 0.5, cy = (box.min.y + box.max.y) * 0.5, cz = (box.min.z + box.max.z) * 0.5
  let at = 0
  const pieces = counts.map((n, i) => {
    const b = i * 6
    const dx = Math.max(Math.abs(bounds[b]! - cx), Math.abs(bounds[b + 3]! - cx)), dy = Math.max(Math.abs(bounds[b + 1]! - cy), Math.abs(bounds[b + 4]! - cy)), dz = Math.max(Math.abs(bounds[b + 2]! - cz), Math.abs(bounds[b + 5]! - cz))
    const from = at
    at += n
    return { from, n, reach: dx * dx + dy * dy + dz * dz }
  })
  pieces.sort((p, q) => q.reach - p.reach)
  let r2 = 0
  for (const p of pieces) {
    if (p.reach <= r2) break
    for (let i = p.from * 3, end = i + p.n * 3; i < end; i += 3) {
      const dx = a[i]! - cx, dy = a[i + 1]! - cy, dz = a[i + 2]! - cz
      const d = dx * dx + dy * dy + dz * dz
      if (d > r2) r2 = d
    }
  }
  return new THREE.Sphere(new THREE.Vector3(cx, cy, cz), Math.sqrt(r2))
}

/** `one` written `n` times over into `a`, from `at` on. */
export function repeat(a: THREE.TypedArray, at: number, one: readonly number[], n: number): void {
  if (n <= 0) return
  a.set(one, at)
  // (What is there already copied on, twice as much each time: the browser's own copying, not a loop of ours.)
  const all = one.length * n
  for (let done = one.length; done < all; done *= 2) a.copyWithin(at + done, at, at + Math.min(done, all - done))
}

const _m4 = new THREE.Matrix4()
export const translateGeometry = (g: THREE.BufferGeometry, x: number, y: number, z: number): THREE.BufferGeometry =>
  transformGeometry(g, _m4.makeTranslation(x, y, z))
export const rotateGeometryX = (g: THREE.BufferGeometry, a: number): THREE.BufferGeometry => transformGeometry(g, _m4.makeRotationX(a))
export const rotateGeometryZ = (g: THREE.BufferGeometry, a: number): THREE.BufferGeometry => transformGeometry(g, _m4.makeRotationZ(a))

/**
 * `mergeVertices(g, tolerance)`: the same vertices kept, in the same order, under the same rounding — keyed by the
 * rounded numbers themselves in a hash table, not by a string built from them.
 */
export function weldVertices(g: THREE.BufferGeometry, tolerance = 1e-4): THREE.BufferGeometry {
  const names = Object.keys(g.attributes)
  const attrs = names.map((n) => g.attributes[n] as Attr)
  if (Object.keys(g.morphAttributes).length > 0 || !attrs.every((a) => plain(a) && a.itemSize <= 4)) return mergeVertices(g, tolerance)
  const list = attrs as THREE.BufferAttribute[]

  tolerance = Math.max(tolerance, Number.EPSILON)
  const halfTolerance = tolerance * 0.5
  const exponent = Math.log10(1 / tolerance)
  const hashMultiplier = Math.pow(10, exponent)
  const hashAdditive = halfTolerance * hashMultiplier

  const index = g.getIndex()
  const count = index ? index.count : g.attributes.position!.count
  let K = 0
  for (const a of list) K += a.itemSize

  // Every source vertex's rounded key, kept for the kept vertices only.
  const keys = new Int32Array(count * K)
  const kept = new Int32Array(count)
  let size = 1
  while (size < count * 2) size <<= 1
  const table = new Int32Array(size).fill(-1)
  const mask = size - 1
  const newIndex = new Uint32Array(count)
  const key = new Int32Array(K)
  let next = 0

  for (let i = 0; i < count; i++) {
    const v = index ? index.getX(i) : i
    let h = 0x811c9dc5 | 0
    let c = 0
    for (let j = 0; j < list.length; j++) {
      const a = list[j]!
      const arr = a.array
      const s = a.itemSize
      const base = v * s
      for (let k = 0; k < s && k < 4; k++) {
        const q = ~~(arr[base + k]! * hashMultiplier + hashAdditive)
        key[c++] = q
        h = Math.imul(h ^ q, 0x01000193)
      }
    }
    let slot = (h ^ (h >>> 15)) & mask
    let found = -1
    for (;;) {
      const t = table[slot]!
      if (t < 0) break
      const o = t * K
      let same = true
      for (let k = 0; k < K; k++) {
        if (keys[o + k] !== key[k]) {
          same = false
          break
        }
      }
      if (same) {
        found = t
        break
      }
      slot = (slot + 1) & mask
    }
    if (found >= 0) {
      newIndex[i] = found
      continue
    }
    table[slot] = next
    keys.set(key, next * K)
    kept[next] = v
    newIndex[i] = next
    next++
  }

  const out = new THREE.BufferGeometry()
  out.name = g.name
  out.userData = JSON.parse(JSON.stringify(g.userData))
  for (const gr of g.groups) out.addGroup(gr.start, gr.count, gr.materialIndex)
  out.drawRange.start = g.drawRange.start
  out.drawRange.count = g.drawRange.count
  if (g.boundingBox) out.boundingBox = g.boundingBox.clone()
  if (g.boundingSphere) out.boundingSphere = g.boundingSphere.clone()
  for (let j = 0; j < list.length; j++) {
    const a = list[j]!
    const s = a.itemSize
    const src = a.array as THREE.TypedArray
    const Ctor = src.constructor as new (n: number) => THREE.TypedArray
    const dst = new Ctor(next * s)
    for (let n = 0; n < next; n++) {
      const from = kept[n]! * s
      const to = n * s
      for (let k = 0; k < s; k++) dst[to + k] = src[from + k]!
    }
    out.setAttribute(names[j]!, new (a.constructor as typeof THREE.BufferAttribute)(dst, s, a.normalized))
  }
  out.setIndex(next > 65535 ? new THREE.Uint32BufferAttribute(newIndex, 1) : new THREE.Uint16BufferAttribute(Uint16Array.from(newIndex), 1))
  return out
}

/**
 * What three's RoundedBoxGeometry works out for every corner that does not depend on the box's size: where the corner
 * is on the unit box (its signs), the direction it is rounded to (its normal), and for each UV the angle term and which
 * branch it takes. One per segment count, made once; `roundedBox` finishes a box from it with the size and radius.
 */
interface RoundTemplate {
  count: number
  sign: Float64Array
  normal: Float64Array
  /** Per UV component: the angle ratio, whether it is on the arc's first half, the side length it uses (0 w, 1 h, 2 d), and whether it is flipped. */
  ratio: Float64Array
  first: Uint8Array
  sideOf: Uint8Array
  flip: Uint8Array
  groups: { start: number; count: number; materialIndex?: number }[]
}
const roundTemplates = new Map<number, RoundTemplate>()

function roundTemplate(segments: number): RoundTemplate {
  let t = roundTemplates.get(segments)
  if (t) return t
  const total = segments * 2 + 1
  const unit = new THREE.BoxGeometry(1, 1, 1, total, total, total)
  const flat = unit.toNonIndexed()
  const positions = flat.attributes.position!.array as Float32Array
  const count = positions.length / 3
  const sign = new Float64Array(count * 3)
  const normal = new Float64Array(count * 3)
  const ratio = new Float64Array(count * 2)
  const first = new Uint8Array(count * 2)
  const sideOf = new Uint8Array(count * 2)
  const flip = new Uint8Array(count * 2)
  const faceTris = positions.length / 6
  const half = 0.5 / total
  const p = new THREE.Vector3()
  const n = new THREE.Vector3()
  const face = new THREE.Vector3()
  const tmp = new THREE.Vector3()
  const slot = (j: number, uvAxis: 'x' | 'y' | 'z', proj: 'x' | 'y' | 'z', side: number, flipped: boolean): void => {
    tmp.copy(n)
    tmp[proj] = 0
    tmp.normalize()
    ratio[j] = 1.0 - tmp.angleTo(face) / (Math.PI / 4)
    first[j] = Math.sign(tmp[uvAxis]) === 1 ? 1 : 0
    sideOf[j] = side
    flip[j] = flipped ? 1 : 0
  }
  for (let i = 0, j = 0; i < positions.length; i += 3, j += 2) {
    p.fromArray(positions, i)
    n.copy(p)
    n.x -= Math.sign(n.x) * half
    n.y -= Math.sign(n.y) * half
    n.z -= Math.sign(n.z) * half
    n.normalize()
    sign[i] = Math.sign(p.x)
    sign[i + 1] = Math.sign(p.y)
    sign[i + 2] = Math.sign(p.z)
    normal[i] = n.x
    normal[i + 1] = n.y
    normal[i + 2] = n.z
    switch (Math.floor(i / faceTris)) {
      case 0: face.set(1, 0, 0); slot(j, 'z', 'y', 2, false); slot(j + 1, 'y', 'z', 1, true); break
      case 1: face.set(-1, 0, 0); slot(j, 'z', 'y', 2, true); slot(j + 1, 'y', 'z', 1, true); break
      case 2: face.set(0, 1, 0); slot(j, 'x', 'z', 0, true); slot(j + 1, 'z', 'x', 2, false); break
      case 3: face.set(0, -1, 0); slot(j, 'x', 'z', 0, true); slot(j + 1, 'z', 'x', 2, true); break
      case 4: face.set(0, 0, 1); slot(j, 'x', 'y', 0, true); slot(j + 1, 'y', 'x', 1, true); break
      case 5: face.set(0, 0, -1); slot(j, 'x', 'y', 0, false); slot(j + 1, 'y', 'x', 1, true); break
    }
  }
  t = { count, sign, normal, ratio, first, sideOf, flip, groups: unit.groups.map((g) => ({ ...g })) }
  unit.dispose()
  flat.dispose()
  roundTemplates.set(segments, t)
  return t
}

/** `new RoundedBoxGeometry(width, height, depth, segments, radius)`, the same numbers, finished from its template. */
export function roundedBox(width: number, height: number, depth: number, segments: number, radius: number): THREE.BufferGeometry {
  const t = roundTemplate(segments)
  radius = Math.min(width / 2, height / 2, depth / 2, radius)
  const bx = width * (1 / 2) - radius
  const by = height * (1 / 2) - radius
  const bz = depth * (1 / 2) - radius
  const pos = new Float32Array(t.count * 3)
  const nor = new Float32Array(t.count * 3)
  const uv = new Float32Array(t.count * 2)
  const S = t.sign
  const N = t.normal
  for (let i = 0; i < pos.length; i += 3) {
    pos[i] = bx * S[i]! + N[i]! * radius
    pos[i + 1] = by * S[i + 1]! + N[i + 1]! * radius
    pos[i + 2] = bz * S[i + 2]! + N[i + 2]! * radius
    nor[i] = N[i]!
    nor[i + 1] = N[i + 1]!
    nor[i + 2] = N[i + 2]!
  }
  // getUv's arc and plane shares, for each side length.
  const totArc = (2 * Math.PI * radius) / 4
  const arcShare = [0, 0, 0]
  const planeShare = [0, 0, 0]
  const sides = [width, height, depth]
  for (let k = 0; k < 3; k++) {
    const centre = Math.max(sides[k]! - 2 * radius, 0)
    arcShare[k] = (0.5 * totArc) / (totArc + centre)
    planeShare[k] = centre / (totArc + centre)
  }
  for (let j = 0; j < uv.length; j++) {
    const k = t.sideOf[j]!
    const arc = arcShare[k]!
    const r = t.ratio[j]!
    const v = t.first[j] ? r * arc : planeShare[k]! + arc + arc * (1.0 - r)
    uv[j] = t.flip[j] ? 1.0 - v : v
  }
  const g = new THREE.BufferGeometry()
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3))
  g.setAttribute('normal', new THREE.BufferAttribute(nor, 3))
  g.setAttribute('uv', new THREE.BufferAttribute(uv, 2))
  for (const gr of t.groups) g.addGroup(gr.start, gr.count, gr.materialIndex)
  return g
}
