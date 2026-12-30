/**
 * StaticBatches — many small props drawn as one mesh per material.
 *
 * Every breakable used to be its own meshes: a crate three, a banner four, a wall section five, each a separate draw
 * call of a few dozen triangles. A level with a dozen of them spent half its draw calls on props that make up a tiny
 * share of what is on screen, and on a Chromebook each draw call is the expensive part, not its triangles.
 *
 * Here each prop hands in its geometry (in its own space) and the object that places it; the batch merges everything
 * of one material, in world space, into one mesh. A prop that loses a piece collapses that piece's run of triangles in
 * place (`Slot.setRange`), exactly as it did in its own mesh. A prop that moves (the editor dragging it) or is
 * added, removed or rebuilt marks its material dirty, and that one batch is merged again on the next frame; each slot
 * is then told (`onRebuilt`) so it can collapse whatever it has lost again.
 *
 * A prop whose placing object is hidden is not drawn: its whole run is collapsed, and put back (with whatever it has
 * lost collapsed again) when it is shown. A shattered wall hides its object; before this, the object went invisible
 * but its triangles in the batch did not, so a broken wall stayed standing on screen while you walked through it.
 *
 * A level may say which part of it a prop is in (`StaticBatches.cells`: a room): then a material's props are one mesh a
 * part, not one for the whole level, each with its own bounds — so the parts out of the view, or in rooms that cannot be
 * seen (`mesh.userData.cell`, hidden by whoever knows: render/rt/bake/tier.ts), are not sent to the graphics chip at
 * all. As one mesh, Level 1's props were 1.2 million vertices drawn every frame from wherever you stood — thirty times
 * its rooms' own — and most of a slow chip's frame (the user, 2026-11-20: "the level only runs 48 fps at idle").
 *
 * A plain paint (a MeshStandardMaterial that only says its colour, roughness, metalness and glow, no map: a console's
 * cap, key, trim, mug) may say so (`userData.paint = true`, render/paint.ts `paintable`): then it is drawn in one shared
 * material with every other paint built the same way, its own numbers carried by each vertex. A control room was a draw
 * for every colour of cap and key on its panels — 55 in Level 5's data room — and each draw is the expensive part.
 */

import * as THREE from 'three'
import { surfaceOf } from '../render/materials'
import { getLevelMaterial, surfaceLayer } from '../render/levelmaterial'
import { toneOf } from './bake'
import { boundPoints, placeNormals, placePoints, repeat, sphereRound } from '../render/fastgeo'
import { paintOf, paintSharing, PAINT_ATTRIBUTES } from '../render/paint'

/**
 * Which part of the level a prop belongs to, by the box round it (in the world): a name (a room's), or null — in none, or
 * across more than one: drawn whatever is in sight. `version` goes up when the parts change (a level's rooms gathered
 * again): the batches are then sorted into them again.
 */
export interface BatchCells {
  of(box: THREE.Box3): string | null
  version(): number
}

/** One mesh of a material's batch: the props of one part of the level (BatchCells), or of all of it. */
export interface BatchPart {
  mesh: THREE.Mesh
  /** The merged index as built: what a collapsed run is put back from. */
  original: Uint16Array | Uint32Array
  /** The props in it, as they lie in its index, and the box round each in the world: its middle and half its size, six numbers a prop. */
  slots: readonly BatchSlot[]
  boxes: Float32Array
}
const _box = new THREE.Box3()

/** The props of one part of the level as they are merged: where each one's vertices start among the batch's, and the box round it (its low corner, its high one). */
interface BatchGroup {
  used: BatchSlot[]
  from: number[]
  bounds: number[]
  vertices: number
  indices: number
}
/** What a prop's vertices carry beside where they are and how they face: drawn in the level's own material; in a shared paint. (In any other, whatever its geometry has.) */
const SURFACED: readonly string[] = ['uv', 'aSurface']
const PAINTED: readonly string[] = ['uv', ...PAINT_ATTRIBUTES]
/**
 * What every vertex of a slot says alike of `name`: in the level's own material, which surface it is, and its piece's shade and
 * cast, as the baked level has them (engine/bake.ts), so props of every surface are one draw, like the level; in a shared
 * paint, its own paint. Null: each vertex says its own, in the slot's geometry.
 */
function said(s: BatchSlot, name: string): number[] | null {
  if (s.layer >= 0 && name === 'aSurface') {
    const e = s.placer.matrixWorld.elements
    const tone = toneOf(e[12]!, e[13]!, e[14]!)
    return [s.layer, tone & 255, (tone >>> 8) & 255, 0]
  }
  const p = s.paint
  if (p) {
    const [col, rm, glow] = PAINT_ATTRIBUTES
    if (name === col) return [p[0]!, p[1]!, p[2]!]
    if (name === rm) return [p[3]!, p[4]!]
    if (name === glow) return [p[5]!, p[6]!, p[7]!]
  }
  return name === 'uv' && !s.geometry.attributes.uv ? [0, 0] : null
}

/** Told of every run of a slot drawn or collapsed. Nothing listens unless Nikolai Graphics is on (render/rt). */
let rangeListener: ((slot: BatchSlot, start: number, count: number, visible: boolean) => void) | null = null
export function setBatchRangeListener(fn: ((slot: BatchSlot, start: number, count: number, visible: boolean) => void) | null): void {
  rangeListener = fn
}

/**
 * Told as a batch's positions, and its index, go onto the graphics chip, each while its new buffer is still bound: for who
 * draws the batch's shape once more (its depth laid first: render/rt/bake/tier.ts), from these same buffers.
 */
let sentListener: ((geometry: THREE.BufferGeometry, what: 'position' | 'index') => void) | null = null
export function setBatchSentListener(fn: ((geometry: THREE.BufferGeometry, what: 'position' | 'index') => void) | null): void {
  sentListener = fn
}

/**
 * Is a placer shown: it and what it hangs from (a rack's guns hang from its models' group, hidden while the room cannot
 * be seen, and from the rack, hidden when it is shattered).
 */
function shownOf(placer: THREE.Object3D): boolean {
  for (let o: THREE.Object3D | null = placer; o; o = o.parent) if (!o.visible) return false
  return true
}

export class BatchSlot {
  /** Where this slot's indices start in its batch's index buffer, after the last rebuild. -1 before the first. */
  start = -1
  /** Index count of the slot's own geometry. */
  readonly count: number
  /** The placing object's matrix when the batch was last built: a change means it moved. */
  readonly placedAt = new THREE.Matrix4()
  /** Whether the slot is drawn: its placer's visibility, as last applied. */
  shown = true
  /** The mesh of its batch it is in, after the last rebuild (`start` is in that mesh's index). */
  part: BatchPart | null = null

  constructor(
    readonly batch: MaterialBatch,
    /**
     * Indexed geometry in the owner's space: only read, and disposed with the slot. Props that are the very same may hand in
     * the one (entities/prefab.ts): the batch is merged from copies of it, and it is never on the graphics chip itself.
     */
    readonly geometry: THREE.BufferGeometry,
    /** What places it in the world (its matrixWorld is used). */
    readonly placer: THREE.Object3D,
    /** Called after every rebuild of its batch, to collapse again whatever the owner has hidden. */
    readonly onRebuilt: () => void,
    /** In the level material's batch: the surface's layer of it (render/levelmaterial.ts); -1 otherwise. */
    readonly layer = -1,
    /**
     * In no room's part (StaticBatches.cells is not asked) but in one of its own, with all else of the same owner given
     * here: what stands between two rooms — a door, its frame and its leaves at rest. Filed under one of its two rooms, a
     * shut door's housing was not drawn from the other (2026-11-20: the opening's blast door, seen from inside, was a leaf
     * under open sky). Every door in one part of none, as it then was, all the level's were drawn from wherever you stood:
     * 171,000 of Level 5's triangles in one draw, 3.7 ms of its 8.5 on the laptop (2026-12-26). `mesh.userData.between`
     * says it is one: drawn while a room it reaches into is in sight (render/rt/bake/tier.ts cullProps).
     */
    readonly between: object | null = null,
    /** In a shared paint's batch: the paint it was handed in with (render/paint.ts), written to each of its vertices. */
    readonly paint: Float32Array | null = null,
  ) {
    this.count = geometry.index ? geometry.index.count : 0
  }

  /** Draw a run of this slot's indices (`start`, `count` relative to the slot) or collapse it to nothing. */
  setRange(start: number, count: number, visible: boolean): void {
    this.batch.setRange(this, start, count, visible)
  }
}

class MaterialBatch {
  readonly slots: BatchSlot[] = []
  /** Its meshes: one a part of the level (BatchCells), or the one. */
  readonly parts: BatchPart[] = []
  dirty = true
  /** The cells' version it was last sorted by (BatchCells.version), -1 with none. */
  cellsVersion = -1

  constructor(
    readonly material: THREE.Material,
    private readonly scene: THREE.Scene,
  ) {}

  /** Is anything of it drawn (built, with a mesh). */
  get built(): boolean {
    return this.parts.length > 0
  }

  rebuild(cells: BatchCells | null = null): void {
    this.dirty = false
    this.cellsVersion = cells ? cells.version() : -1
    for (const p of this.parts) {
      this.scene.remove(p.mesh)
      p.mesh.geometry.dispose()
    }
    this.parts.length = 0
    // Where each slot's vertices are in the world, all in one list; and, by the box round them, which part of the level it
    // is in (one group, with no cells).
    const groups = new Map<string | object | null, BatchGroup>()
    let total = 0
    for (const s of this.slots) if (s.count > 0) total += s.geometry.attributes.position!.count
    const places = new Float32Array(total * 3)
    let from = 0
    for (const s of this.slots) {
      s.start = -1
      s.part = null
      if (s.count === 0) continue
      s.placer.updateWorldMatrix(true, false)
      s.placedAt.copy(s.placer.matrixWorld)
      const n = s.geometry.attributes.position!.count
      placePoints(s.geometry.attributes.position!.array as Float32Array, s.placer.matrixWorld, places, from, n)
      const { min, max } = boundPoints(places, from, n, _box)
      const cell = !cells ? null : s.between ?? cells.of(_box)
      let group = groups.get(cell)
      if (!group) groups.set(cell, (group = { used: [], from: [], bounds: [], vertices: 0, indices: 0 }))
      group.used.push(s)
      group.from.push(from)
      group.bounds.push(min.x, min.y, min.z, max.x, max.y, max.z)
      group.vertices += n
      group.indices += s.count
      from += n
    }
    for (const [cell, group] of groups) {
      const merged = this.merge(group, places, groups.size === 1)
      if (!merged?.index) continue
      const { used, bounds } = group
      const boxes: number[] = []
      for (let i = 0; i < bounds.length; i += 6) for (const k of [1, -1]) for (let j = 0; j < 3; j++) boxes.push((bounds[i + j + 3]! + k * bounds[i + j]!) / 2)
      // Its vertices are the graphics chip's alone once they are there, as the level's are (chunks.ts): a hundred megabytes of
      // a big level's props lay here unread. What they are merged from stays (the slots'), and the index, whose runs are
      // collapsed and put back. (So it cannot be ray-cast: the collision answers that.)
      for (const name in merged.attributes) {
        const a = merged.attributes[name] as THREE.BufferAttribute
        a.onUpload(() => {
          if (name === 'position') sentListener?.(merged, 'position')
          ;(a as unknown as { array: unknown }).array = null
        })
      }
      merged.index.onUpload(() => sentListener?.(merged, 'index'))
      const mesh = new THREE.Mesh(merged, this.material)
      mesh.raycast = () => {}
      // Already in world space; it never moves as an object.
      mesh.matrixAutoUpdate = false
      mesh.name = 'static-batch'
      // The part of the level it is in (null: none, or the whole level's): whoever knows what is in sight hides it.
      mesh.userData.cell = typeof cell === 'string' ? cell : null
      mesh.userData.between = cell !== null && typeof cell === 'object'
      this.scene.add(mesh)
      const part: BatchPart = { mesh, original: (merged.index.array as Uint16Array | Uint32Array).slice(), slots: used, boxes: new Float32Array(boxes) }
      // For who draws only those of its props that can be seen (render/rt/bake/tier.ts).
      mesh.userData.part = part
      this.parts.push(part)
      for (const s of used) s.part = part
      for (const s of used) {
        s.shown = shownOf(s.placer)
        if (s.shown) s.onRebuilt()
        else this.setRange(s, 0, s.count, false)
      }
    }
  }

  /**
   * The props of one part of the level as one mesh's geometry, each written once, straight to where it goes. (They were copied
   * prop by prop, moved, measured, and copied again into one: ten of the seconds the Chromebook took over the power plant,
   * and all of a batch's props in its memory twice.) `places`: where the batch's every vertex is; `whole`: they are all this
   * part's, and that list is its own.
   */
  private merge({ used, from, bounds, vertices, indices }: BatchGroup, places: Float32Array, whole: boolean): THREE.BufferGeometry | null {
    const first = used[0]!
    const names = first.layer >= 0 ? SURFACED : first.paint ? PAINTED : Object.keys(first.geometry.attributes).filter((n) => n !== 'position' && n !== 'normal')
    const position = whole ? places : new Float32Array(vertices * 3)
    const normal = new Float32Array(vertices * 3)
    const index = vertices > 65535 ? new Uint32Array(indices) : new Uint16Array(indices)
    // What else its vertices carry: each slot's own, or one value for all of them (`said`).
    const carried = names.map((name) => {
      const own = first.geometry.attributes[name] as THREE.BufferAttribute | undefined
      const one = said(first, name)
      const size = one ? one.length : own!.itemSize
      const Kind = (one ? Float32Array : own!.array.constructor) as Float32ArrayConstructor
      return { name, size, Kind, normalized: !one && own!.normalized, array: new Kind(vertices * size) }
    })
    const box = new THREE.Box3()
    let at = 0
    let start = 0
    for (let i = 0; i < used.length; i++) {
      const s = used[i]!
      const { attributes } = s.geometry
      const n = attributes.position!.count
      if (!whole) position.set(places.subarray(from[i]! * 3, (from[i]! + n) * 3), at * 3)
      if (attributes.normal) placeNormals(attributes.normal.array as Float32Array, s.placer.matrixWorld, normal, at, n)
      for (const c of carried) {
        const one = said(s, c.name)
        if (one) {
          repeat(c.array, at * c.size, one, n)
          continue
        }
        const own = attributes[c.name] as THREE.BufferAttribute | undefined
        if (!own || own.itemSize !== c.size || own.array.constructor !== c.Kind || own.normalized !== c.normalized) {
          console.error(`batches: a prop of ${this.material.name || this.material.type} carries no ${c.name} like the others' in its batch`)
          return null
        }
        c.array.set(own.array, at * c.size)
      }
      const idx = s.geometry.index!.array
      if (at === 0) index.set(idx, start)
      else for (let k = 0, o = start; k < s.count; k++, o++) index[o] = idx[k]! + at
      s.start = start
      start += s.count
      at += n
      box.min.set(Math.min(box.min.x, bounds[i * 6]!), Math.min(box.min.y, bounds[i * 6 + 1]!), Math.min(box.min.z, bounds[i * 6 + 2]!))
      box.max.set(Math.max(box.max.x, bounds[i * 6 + 3]!), Math.max(box.max.y, bounds[i * 6 + 4]!), Math.max(box.max.z, bounds[i * 6 + 5]!))
    }
    const merged = new THREE.BufferGeometry()
    merged.setAttribute('position', new THREE.BufferAttribute(position, 3))
    merged.setAttribute('normal', new THREE.BufferAttribute(normal, 3))
    for (const c of carried) merged.setAttribute(c.name, new THREE.BufferAttribute(c.array, c.size, c.normalized))
    merged.setIndex(new THREE.BufferAttribute(index, 1).setUsage(THREE.DynamicDrawUsage))
    merged.boundingBox = box
    merged.boundingSphere = sphereRound(position, box, bounds, used.map((s) => s.geometry.attributes.position!.count))
    return merged
  }

  /** Follow each slot's placer being hidden or shown. */
  syncShown(): void {
    const slots = this.slots
    for (let i = 0; i < slots.length; i++) this.syncOne(slots[i]!)
  }

  /** Follow one slot's placer being hidden or shown. */
  syncOne(s: BatchSlot): void {
    const shown = shownOf(s.placer)
    if (shown === s.shown) return
    s.shown = shown
    this.setRange(s, 0, s.count, s.shown)
    // Shown again whole: what the owner has lost goes again.
    if (s.shown) s.onRebuilt()
  }

  setRange(slot: BatchSlot, start: number, count: number, visible: boolean): void {
    const part = slot.part
    const index = part?.mesh.geometry.index
    if (!part || !index || slot.start < 0 || count <= 0) return
    const a = slot.start + start
    const arr = index.array as Uint16Array | Uint32Array
    if (visible) arr.set(part.original.subarray(a, a + count), a)
    // Every index of the run pointing at one vertex: zero-area triangles, which the GPU discards unshaded.
    else arr.fill(arr[a] ?? 0, a, a + count)
    index.addUpdateRange(a, count)
    index.needsUpdate = true
    if (rangeListener) rangeListener(slot, start, count, visible)
  }
}

export class StaticBatches {
  private readonly batches = new Map<THREE.Material, MaterialBatch>()
  private readonly batchList: MaterialBatch[] = []
  /**
   * The level's parts (its rooms), if it has any to sort the props by: set by the game. Null: one mesh a material, as
   * it always was.
   */
  cells: BatchCells | null = null

  constructor(private readonly scene: THREE.Scene) {}

  /**
   * Add a prop's geometry for one material. Returns the slot to collapse its pieces through and to remove it by.
   * `between`: it belongs to no one room, but to this (BatchSlot.between).
   */
  add(material: THREE.Material, geometry: THREE.BufferGeometry, placer: THREE.Object3D, onRebuilt: () => void, between: object | null = null): BatchSlot {
    // A level surface's material (render/materials.ts) is drawn in the level's one material instead, every surface in
    // one batch: one draw for the props of the whole level, where it was one a surface (nine in the facility).
    const surface = surfaceOf(material)
    // A plain paint: drawn in the one material its kind of paint shares (render/paint.ts), its numbers by vertex.
    const paint = surface ? null : paintOf(material)
    const key = surface ? getLevelMaterial() : paint ? paintSharing(material) : material
    let b = this.batches.get(key)
    if (!b) {
      this.batches.set(key, (b = new MaterialBatch(key, this.scene)))
      this.batchList.push(b)
    }
    const slot = new BatchSlot(b, geometry, placer, onRebuilt, surface ? surfaceLayer(surface) : -1, between, paint)
    b.slots.push(slot)
    b.dirty = true
    return slot
  }

  /**
   * Follow a slot's placer being hidden or shown now, not at the next update (which comes only every few frames on a
   * machine that is behind): for an owner handing its drawing to the batch or back on a given frame.
   */
  syncNow(slot: BatchSlot): void {
    slot.batch.syncOne(slot)
  }

  remove(slot: BatchSlot): void {
    const b = slot.batch
    const i = b.slots.indexOf(slot)
    if (i < 0) return
    b.slots.splice(i, 1)
    slot.geometry.dispose()
    // In play, a prop that goes (a crate blown apart) is collapsed where it is in its batch — its run of indices to
    // nothing, as a knocked-out piece is — and the batch is not merged again: that merge, and everything made from the
    // merged mesh after it (the level's props are one batch of a few hundred thousand vertices), was a third of a
    // second's freeze on the Chromebook for every crate destroyed (2026-11-04, the user: slams give lag spikes). Its
    // triangles stay in the buffers, drawn as nothing, until the batch is next built (the editor, the level again).
    if (!this.building && b.built && !b.dirty && slot.start >= 0) {
      b.setRange(slot, 0, slot.count, false)
      slot.shown = false
      return
    }
    b.dirty = true
  }

  /**
   * Once a frame: rebuild any batch that changed or whose props moved, and draw or collapse any prop that was shown or
   * hidden. The move check compares sixteen numbers per prop, so it is close to free; a rebuild happens only when
   * something really changed, and hiding a prop only rewrites its run of the index buffer.
   */
  update(watchMoves = true): void {
    // (Indexed and over a kept list: iterating a Map and its slots with for…of was garbage every frame on a slow machine.)
    const list = this.batchList
    const cells = this.cells
    const cellsVersion = cells ? cells.version() : -1
    for (let i = 0; i < list.length; i++) {
      const b = list[i]!
      // The level's parts changed (its rooms gathered again: they came in after the props): sorted into them again.
      if (b.cellsVersion !== cellsVersion) b.dirty = true
      if (!b.dirty && watchMoves) {
        for (let j = 0; j < b.slots.length; j++) {
          const s = b.slots[j]!
          // Its own matrix only (and its parents'): updateMatrixWorld(true) worked out everything under it too — a rack's
          // suit, every bone — for each prop, every check: a spike every half second.
          s.placer.updateWorldMatrix(true, false)
          if (!s.placer.matrixWorld.equals(s.placedAt)) {
            b.dirty = true
            break
          }
        }
      }
      if (b.dirty) b.rebuild(cells)
      else b.syncShown()
    }
  }

  /**
   * `update(false)` behind a loading screen: a batch rebuilt at a time, `slice` awaited after each. In one go it was a
   * level's every batch in one call — seconds of the Chromebook's processor with the screen in front of it frozen.
   */
  async updateAsync(slice: () => Promise<void>): Promise<void> {
    const list = this.batchList
    const cells = this.cells
    const cellsVersion = cells ? cells.version() : -1
    for (let i = 0; i < list.length; i++) {
      const b = list[i]!
      if (b.cellsVersion !== cellsVersion) b.dirty = true
      if (b.dirty) {
        b.rebuild(cells)
        await slice()
      } else b.syncShown()
    }
  }

  /**
   * Every batch merged again, now: for when the graphics chip has lost them (its context lost and given back), their
   * vertices being nowhere else.
   */
  invalidateRender(): void {
    for (const b of this.batchList) b.rebuild(this.cells)
  }

  /** Frames since the props' matrices were last checked for a move. */
  private sinceChecked = 0
  /** The world is being built (the editor): a prop removed is merged out at once, not collapsed in place. */
  private building = false

  /**
   * One frame: rebuild what changed, and show or hide what has been hidden or shown. Whether a prop has been MOVED is
   * checked every frame only when asked (`watchMoves`: while building, when props are dragged about); in play the
   * props are where they were put, and a check of every prop's matrix a frame was a few per cent of a slow frame — so
   * it is made twice a second.
   */
  tick(watchMoves: boolean): void {
    this.building = watchMoves
    this.sinceChecked++
    const check = watchMoves || this.sinceChecked >= 30
    if (check) this.sinceChecked = 0
    this.update(check)
  }

  /** Draw calls the batches cost, and the props in them. For tests and tools. */
  stats(): { batches: number; slots: number } {
    let batches = 0
    let slots = 0
    for (const b of this.batches.values()) {
      batches += b.parts.length
      slots += b.slots.length
    }
    return { batches, slots }
  }

  /** The props drawn in the level's material, whole, as handed in: what the ray traced BVH takes them from. */
  levelSlots(level: THREE.Material): readonly BatchSlot[] {
    return this.batches.get(level)?.slots ?? []
  }

  /**
   * Everything gone: every batch's merged mesh out of the scene and its buffers freed, and the batches themselves let
   * go (their materials with them). Called when the level is cleared (World.clear), after its props have removed their
   * slots — which, in play, only collapsed each where it was (see remove): the FOB's merged meshes, buffers, materials
   * and textures were carried into Level 1 that way and never freed (2026-11-19: the Chromebook ran out of memory as
   * Level 1 came in on top of them).
   */
  clear(): void {
    for (const b of this.batchList) {
      for (const s of b.slots) s.geometry.dispose()
      b.slots.length = 0
      b.rebuild()
    }
    this.batches.clear()
    this.batchList.length = 0
  }
}
