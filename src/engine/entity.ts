/**
 * Entity base class.
 *
 * Every object in a level — geometry, lights, spawns, triggers, moving platforms —
 * is an Entity with a stable id, a transform, tags and a serialisable property bag.
 * Static geometry gets batched into one mesh for rendering, but the Entity remains
 * the authoritative object: batching is an optimisation, not the data model.
 */

import * as THREE from 'three'
import type { World } from './world'

const DEG = Math.PI / 180

/** The serialised form of an entity — this is what a level file contains. */
export interface EntityDef {
  type: string
  id?: string
  name?: string
  tags?: string[]
  /** World position. For brushes this is the CENTRE of the box. */
  pos?: [number, number, number]
  /** Euler XYZ in degrees. */
  rot?: [number, number, number]
  scale?: [number, number, number]
  props?: Record<string, unknown>
}

export abstract class Entity {
  /**
   * Unique within the owning World. Empty until World.add() assigns one, unless the
   * level file specified it. Ids are per-World, never global — a global counter
   * collides the moment two levels are loaded at once, or an entity is spawned at
   * runtime after a level load.
   */
  id: string
  name: string
  readonly tags = new Set<string>()
  /** Transform holder. Visual entities parent their meshes to this. */
  readonly object = new THREE.Object3D()
  enabled = true
  /** Taken out of its world (World.remove): skipped by the rest of the step it went in, even though that step's list
   * was copied before it went. */
  removed = false
  /** Made while the game runs (an enemy a spawner put out), not part of the level: never saved with it. */
  transient = false
  /** Its settings as its level gave them or the editor set them (EntityTypeInfo.settings; read with world.ts settingOf). */
  readonly settings: Record<string, number> = {}

  /** Set by World.add(). Entities may assume it exists from onSpawn() onward. */
  world!: World

  abstract readonly type: string

  /** Static entities are baked into the level mesh and BVH at load, and never move. */
  readonly isStatic: boolean = true
  /** Opt in to per-tick updates, so the update list stays as short as possible. */
  readonly needsUpdate: boolean = false
  /**
   * Updated once per drawn frame (with all the time since its last update) rather than at every simulation step.
   * For what nothing has to resolve against step by step — an enemy, a sentry — so that a slow frame, which takes
   * many steps to catch up, does not pay for it many times over and make the next frame slower still. Read every
   * step, so it may change. Only while the game drives frames (World.beginFrame); otherwise it is every step.
   */
  get tickPerFrame(): boolean {
    return false
  }
  /** Seconds owed to a per-frame entity since its last update (World's book-keeping). */
  frameOwed = 0
  /**
   * A per-frame entity that must not be kept waiting by the world's per-frame budget right now: updated every frame
   * while this is so. For what is seen moving (a door sliding), where a frame or three's wait shows as a jerk. Read
   * every frame; keep it cheap.
   */
  get frameUrgent(): boolean {
    return false
  }

  constructor(def: EntityDef) {
    this.id = def.id ?? ''
    this.name = def.name ?? ''
    for (const t of def.tags ?? []) this.tags.add(t)
    if (def.pos) this.object.position.fromArray(def.pos)
    if (def.rot) {
      this.object.rotation.set(
        (def.rot[0] ?? 0) * DEG,
        (def.rot[1] ?? 0) * DEG,
        (def.rot[2] ?? 0) * DEG,
      )
    }
    if (def.scale) this.object.scale.fromArray(def.scale)
    this.object.updateMatrix()
    this.object.matrixAutoUpdate = !this.isStatic
  }

  /**
   * The names this fires on the world's bus, and the names it listens for: what an editor offers when a name is to be
   * picked (a door's "opens on", a spawner's "all dead, fires"), so it is chosen from what the level has, not typed.
   */
  eventsFired(): string[] {
    return []
  }
  eventsHeard(): string[] {
    return []
  }

  onSpawn(): void {}
  onUpdate(_dt: number): void {}
  onDestroy(): void {}

  /**
   * What of it play has changed that a checkpoint must bring back (engine/checkpoints.ts): plain data, or undefined
   * for nothing (as it starts, or nothing of it changes). Not its level data — that is `serialize`; this is where play
   * has got it to: a door open, a pickup taken, a fight over. Opt in by overriding both.
   */
  saveState(): unknown {
    return undefined
  }
  /** Put back what `saveState` gave, on the entity as the level starts it (loaded afresh, then respawned). The state is
   * the checkpoint's: read it, do not keep or change it. */
  loadState(_state: unknown): void {}

  /**
   * Put itself back, where it is, as the level starts it — true if it can (a door shut as authored, a crate whole
   * again). A restart (World.reloadChanged) keeps an entity that can instead of spawning it again: one spawned again is
   * added to the props' batches again, and every batch it is in is merged and lit afresh. Opt in where it is whole.
   */
  restart(): boolean {
    return false
  }

  /** Subclass-specific fields. Merged into `props` on serialise. */
  protected serializeProps(): Record<string, unknown> {
    return {}
  }

  serialize(): EntityDef {
    const def: EntityDef = { type: this.type, id: this.id }
    if (this.name) def.name = this.name
    if (this.tags.size) def.tags = [...this.tags]

    const p = this.object.position
    if (p.x !== 0 || p.y !== 0 || p.z !== 0) def.pos = [r(p.x), r(p.y), r(p.z)]

    const e = this.object.rotation
    if (e.x !== 0 || e.y !== 0 || e.z !== 0) {
      def.rot = [r(e.x / DEG), r(e.y / DEG), r(e.z / DEG)]
    }

    const s = this.object.scale
    if (s.x !== 1 || s.y !== 1 || s.z !== 1) def.scale = [r(s.x), r(s.y), r(s.z)]

    const props = { ...this.serializeProps(), ...this.settings }
    if (Object.keys(props).length) def.props = props
    return def
  }
}

/** Round to 4dp so serialise → load → serialise is byte-stable. */
function r(n: number): number {
  return Math.round(n * 1e4) / 1e4
}

/** Typed helpers for reading the untyped property bag out of a level file. */
export function num(props: Record<string, unknown> | undefined, key: string, fallback: number): number {
  const v = props?.[key]
  return typeof v === 'number' && Number.isFinite(v) ? v : fallback
}

export function str<T extends string>(
  props: Record<string, unknown> | undefined,
  key: string,
  fallback: T,
): T {
  const v = props?.[key]
  return typeof v === 'string' ? (v as T) : fallback
}

export function bool(props: Record<string, unknown> | undefined, key: string, fallback: boolean): boolean {
  const v = props?.[key]
  return typeof v === 'boolean' ? v : fallback
}

export function vec3(
  props: Record<string, unknown> | undefined,
  key: string,
  fallback: [number, number, number],
): [number, number, number] {
  const v = props?.[key]
  if (Array.isArray(v) && v.length === 3 && v.every((n) => typeof n === 'number')) {
    return [v[0] as number, v[1] as number, v[2] as number]
  }
  return fallback
}

export function vec3List(
  props: Record<string, unknown> | undefined,
  key: string,
): [number, number, number][] {
  const v = props?.[key]
  if (!Array.isArray(v)) return []
  const out: [number, number, number][] = []
  for (const item of v) {
    if (Array.isArray(item) && item.length === 3 && item.every((n) => typeof n === 'number')) {
      out.push([item[0] as number, item[1] as number, item[2] as number])
    }
  }
  return out
}
