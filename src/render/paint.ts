/**
 * Plain paints, drawn together. A prop's material that is only a colour, a roughness, a metalness and a glow (no map of
 * any kind) can be drawn by one material shared with every other paint built the same way, its own four numbers
 * carried by the vertices instead (engine/batches.ts writes them into the batch). What is shaded is the same sum with
 * the same numbers: three reads roughness, metalness and emissive from uniforms; here from the vertex, nothing else.
 *
 * Why: a control room's console is a material for every colour of cap, key, lamp, trim and mug — 55 draws in Level 5's
 * data room, each re-sending its program's uniforms through Chrome's graphics thread, which was the frame's real cost
 * on the owner's laptop in a fight (2026-12-21: "make it actually smooth 60 throughout heavy combat").
 *
 * A material says it is such a paint with `paintable` (userData.paint): one it never changes once made. A paint whose
 * colour or glow is changed while drawn (a lamp that blinks) must not say so: its batch keeps the numbers it was made
 * with.
 */

import * as THREE from 'three'

/** The vertex attributes a paint's batch carries: its colour (linear, as three keeps a material's), roughness and
 * metalness, and its glow (emissive times its intensity). */
export const PAINT_ATTRIBUTES = ['color', 'aPaintRM', 'aPaintGlow'] as const

/** Say a material is a plain paint, drawable with others (see above). Only if it is one: any map, and it is left as is. */
export function paintable<T extends THREE.Material>(m: T): T {
  if (plain(m)) m.userData.paint = true
  return m
}

function plain(m: THREE.Material): m is THREE.MeshStandardMaterial {
  const s = m as THREE.MeshStandardMaterial
  if (!s.isMeshStandardMaterial || (s as THREE.MeshPhysicalMaterial).isMeshPhysicalMaterial) return false
  if (s.map || s.emissiveMap || s.normalMap || s.roughnessMap || s.metalnessMap || s.aoMap || s.lightMap || s.alphaMap || s.bumpMap || s.displacementMap || s.envMap) return false
  if (s.vertexColors || s.transparent || s.opacity < 1 || s.alphaTest > 0 || s.wireframe) return false
  return true
}

/** `?paint=0`: every paint drawn in its own material, as before (to compare). */
const OFF = typeof location !== 'undefined' && new URLSearchParams(location.search).get('paint') === '0'

/** A paint's eight numbers (colour, roughness, metalness, glow), or null: not a paint that said so. */
export function paintOf(m: THREE.Material): Float32Array | null {
  if (OFF || m.userData.paint !== true || !plain(m)) return null
  const c = m.color, e = m.emissive, k = m.emissiveIntensity
  return new Float32Array([c.r, c.g, c.b, m.roughness, m.metalness, e.r * k, e.g * k, e.b * k])
}

const shared = new Map<string, THREE.MeshStandardMaterial>()

/**
 * The material a paint is drawn in: one for every paint whose shader is built the same way (the same changes to it —
 * probe-lit, misted — and the same sides and shading), white, its numbers read from the vertex.
 */
export function paintSharing(m: THREE.Material): THREE.MeshStandardMaterial {
  const s = m as THREE.MeshStandardMaterial
  const key = `${s.customProgramCacheKey()}|${s.side}|${s.flatShading}|${s.depthTest}|${s.depthWrite}|${s.colorWrite}|${s.polygonOffset}|${s.toneMapped}|${s.fog}`
  let p = shared.get(key)
  if (p) return p
  p = new THREE.MeshStandardMaterial({ name: 'paint-shared', color: 0xffffff, roughness: 1, metalness: 0, emissive: 0x000000, vertexColors: true })
  p.side = s.side
  p.flatShading = s.flatShading
  p.depthTest = s.depthTest
  p.depthWrite = s.depthWrite
  p.colorWrite = s.colorWrite
  p.polygonOffset = s.polygonOffset
  p.polygonOffsetFactor = s.polygonOffsetFactor
  p.polygonOffsetUnits = s.polygonOffsetUnits
  p.toneMapped = s.toneMapped
  p.fog = s.fog
  // Its paints' own changes to the shader first (they do not depend on which material: a shared uniform at most), then
  // the numbers from the vertex where three reads them from uniforms.
  const before = s.onBeforeCompile.bind(s)
  p.onBeforeCompile = (shader, renderer) => {
    before(shader, renderer)
    shader.vertexShader = shader.vertexShader.replace(
      'void main() {',
      'attribute vec2 aPaintRM;\nattribute vec3 aPaintGlow;\nvarying vec2 vPaintRM;\nvarying vec3 vPaintGlow;\nvoid main() {\n\tvPaintRM = aPaintRM;\n\tvPaintGlow = aPaintGlow;',
    )
    shader.fragmentShader = shader.fragmentShader
      .replace('void main() {', 'varying vec2 vPaintRM;\nvarying vec3 vPaintGlow;\nvoid main() {')
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor = vPaintRM.x;')
      .replace('#include <metalnessmap_fragment>', 'float metalnessFactor = vPaintRM.y;')
      .replace('#include <emissivemap_fragment>', 'totalEmissiveRadiance = vPaintGlow;')
  }
  const own = s.customProgramCacheKey.bind(s)
  p.customProgramCacheKey = () => own() + '|paint'
  shared.set(key, p)
  return p
}
