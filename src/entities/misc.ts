/**
 * The non-geometry entity types: spawn points, trigger volumes and lights.
 *
 * These are what turn a pile of boxes into a level — the things a designer places to
 * give the space behaviour.
 */

import * as THREE from 'three'
import { Entity, bool, num, str, vec3, type EntityDef } from '../engine/entity'
import { START_PREFIX } from '../engine/quests'
import { round } from './brush'
import type { PointSource } from '../engine/lightpool'

const _facing = new THREE.Vector3()
/** Your middle, for a trigger: over your feet by this. */
const _mid = new THREE.Vector3()

/** Where the player starts. `rot.y` is the facing yaw in degrees. */
export class SpawnPoint extends Entity {
  readonly type = 'spawn'

  /**
   * The facing, read off the orientation rather than `rotation.y`.
   *
   * Two quarter turns in the editor make a half turn, and a half turn about Y
   * decomposes to (180, 0, 180) in XYZ Euler order — so `rotation.y` read 0 and a spawn
   * turned to face the other way still started you facing the original direction.
   */
  get yaw(): number {
    _facing.set(0, 0, -1).applyQuaternion(this.object.quaternion)
    return Math.atan2(-_facing.x, -_facing.z)
  }
}

export interface TriggerEvent {
  trigger: TriggerVolume
  /** The event name the designer set, echoed for convenience. */
  event: string
}

/**
 * How much further than its box what begins a mission reaches (START_PREFIX): to either side along its longer one, and up. It
 * stands across the way out of where you land, a metre short of the walls and four of the sixteen to the roof: a running jump
 * and a dash went over it, the mission never began and nothing in it counted (2026-12-31; Level 7's case is there to be taken).
 * Not its `size`: the box is what is drawn in build mode, and a level's decoration keeps clear of it (levels/nooks.ts).
 */
const BEGINS = { side: 2, up: 12 } as const

/**
 * An invisible box that emits an event when the player enters or leaves it.
 * Emits `<event>` on enter and `<event>:exit` on leave.
 */
export class TriggerVolume extends Entity {
  readonly type = 'trigger'
  override readonly isStatic = false
  override readonly needsUpdate = true

  readonly size = new THREE.Vector3(4, 4, 4)
  /** Event name emitted on the world bus. Defaults to the entity name. */
  event = ''
  once = false
  /**
   * A thing to do there (the user, 2026-11-12: "for interactable objectives make you come up and an E prompt comes up to
   * do an action"): set, walking in does nothing but show "[E] <this>" (main.ts), and the event is fired by pressing E
   * inside it (`use`). Empty: an ordinary trigger, fired by walking in.
   */
  interact = ''
  /**
   * Dormant until this event ('' never): neither walked into nor used before it (the way out of a level after its alarm:
   * the exfil point under the shaft, armed by `mission:exfil`). Kept armed by a checkpoint reached after it.
   */
  armOn = ''
  /**
   * Fired by this event instead of by walking in ('': walked into): a level's relay, one thing done setting off another
   * (Level 2's radar emitters shot out sounding the alarm: its objective done, `mission:exfil`). Armed and `once` as any.
   */
  on = ''
  /** So many seconds after it, by the level's own clock (Level 8: the trains brought in once the last of them is down). */
  wait = 0
  private due = -1

  private inside = false
  private spent = false
  /** Spent as if walked into, saying nothing (a checkpoint jumped to for testing: main.ts). */
  spend(): void {
    this.spent = true
  }
  private armed = true
  private unarm: (() => void) | null = null
  private unon: (() => void) | null = null
  private readonly aabb = new THREE.Box3()

  constructor(def: EntityDef) {
    super(def)
    const s = vec3(def.props, 'size', [4, 4, 4])
    this.size.set(s[0], s[1], s[2])
    this.event = str(def.props, 'event', '')
    this.once = bool(def.props, 'once', false)
    this.interact = str(def.props, 'interact', '')
    this.armOn = str(def.props, 'armOn', '').trim()
    this.on = str(def.props, 'on', '').trim()
    this.wait = Math.max(0, num(def.props, 'wait', 0))
    this.armed = !this.armOn
  }

  override onSpawn(): void {
    super.onSpawn()
    if (this.armOn) this.unarm = this.world.events.on(this.armOn, () => (this.armed = true))
    if (this.on) {
      this.unon = this.world.events.on(this.on, () => {
        if (this.spent || !this.armed) return
        if (this.once) this.spent = true
        if (this.wait > 0) this.due = this.wait
        else this.world.events.emit(this.eventName, { trigger: this, event: this.eventName } satisfies TriggerEvent)
      })
    }
  }

  override onDestroy(): void {
    this.unarm?.()
    this.unarm = null
    this.unon?.()
    this.unon = null
    super.onDestroy()
  }

  /** You are in it, it has something to do (`interact`), and it is not used up (nor dormant: armOn). */
  get usable(): boolean {
    return this.interact !== '' && this.inside && !this.spent && this.armed
  }

  /** Do its thing (E, in it): its event, once if it is a once. */
  use(): void {
    if (!this.usable) return
    this.world.events.emit(this.eventName, { trigger: this, event: this.eventName } satisfies TriggerEvent)
    if (this.once) this.spent = true
  }

  private get eventName(): string {
    return this.event || this.name || `trigger:${this.id}`
  }

  override eventsFired(): string[] {
    return [this.eventName, `${this.eventName}:exit`]
  }

  override eventsHeard(): string[] {
    return [...(this.on ? [this.on] : []), ...(this.armOn ? [this.armOn] : [])]
  }

  override onUpdate(dt: number): void {
    if (this.due > 0 && (this.due -= dt) <= 0) this.world.events.emit(this.eventName, { trigger: this, event: this.eventName } satisfies TriggerEvent)
    if (this.spent || !this.armed || this.on) return
    // Rebuilt every tick from the live position — six additions. Computed once at
    // spawn, a trigger moved in build mode kept firing at the spot it used to be.
    const p = this.object.position
    this.aabb.min.set(p.x - this.size.x / 2, p.y - this.size.y / 2, p.z - this.size.z / 2)
    this.aabb.max.set(p.x + this.size.x / 2, p.y + this.size.y / 2, p.z + this.size.z / 2)
    if (this.event.startsWith(START_PREFIX)) {
      const along = this.size.x >= this.size.z ? 'x' : 'z'
      this.aabb.min[along] -= BEGINS.side
      this.aabb.max[along] += BEGINS.side
      this.aabb.max.y += BEGINS.up
    }
    // Your feet or your middle (2026-12-03 the user: "I have to jump and at very specific timing hit E otherwise it
    // doesn't appear" — a volume whose floor sat a hand over the deck took you only in the air).
    const feet = this.world.playerPosition
    _mid.set(feet.x, feet.y + 0.9, feet.z)
    const now = this.aabb.containsPoint(feet) || this.aabb.containsPoint(_mid)
    if (now === this.inside) return
    this.inside = now
    // Something to do there: walking in only offers it (use).
    if (this.interact) return

    const payload: TriggerEvent = { trigger: this, event: this.eventName }
    if (now) {
      this.world.events.emit(this.eventName, payload)
      if (this.once) this.spent = true
    } else {
      this.world.events.emit(`${this.eventName}:exit`, payload)
    }
  }

  /** For a checkpoint (engine/checkpoints.ts): spent stays spent, and you inside it (as you are, at one) does not walk in again. */
  override saveState(): unknown {
    const armed = this.armOn !== '' && this.armed
    const due = this.due > 0 ? { due: this.due } : {}
    return this.inside || this.spent || armed || this.due > 0 ? { inside: this.inside, spent: this.spent, ...(armed ? { armed } : {}), ...due } : undefined
  }

  override loadState(state: unknown): void {
    const s = state as { inside?: unknown; spent?: unknown; armed?: unknown; due?: unknown } | null
    this.due = typeof s?.due === 'number' ? s.due : -1
    this.inside = s?.inside === true
    this.spent = s?.spent === true
    if (this.armOn) this.armed = s?.armed === true
  }

  protected override serializeProps(): Record<string, unknown> {
    const props: Record<string, unknown> = {
      size: [round(this.size.x), round(this.size.y), round(this.size.z)],
    }
    if (this.event) props.event = this.event
    if (this.once) props.once = true
    if (this.interact) props.interact = this.interact
    if (this.armOn) props.armOn = this.armOn
    if (this.on) props.on = this.on
    if (this.wait) props.wait = this.wait
    return props
  }
}

export type LightKind = 'point' | 'directional' | 'ambient'

export class LightEntity extends Entity {
  readonly type = 'light'

  kind: LightKind = 'point'
  color = 0xffffff
  intensity = 1
  distance = 0

  private light: THREE.Light | null = null
  private source: PointSource | null = null

  constructor(def: EntityDef) {
    super(def)
    this.kind = str<LightKind>(def.props, 'kind', 'point')
    this.color = num(def.props, 'color', 0xffffff)
    this.intensity = num(def.props, 'intensity', 1)
    this.distance = num(def.props, 'distance', 0)
  }

  override onSpawn(): void {
    switch (this.kind) {
      case 'ambient': {
        // Played as a sky/ground HEMISPHERE rather than a flat ambient, at the same
        // average brightness. Flat ambient lights every face identically, so a
        // platform's underside matched its top and the arena read as cardboard;
        // brighter from above and dimmer from below is the cheapest depth cue there
        // is — one dot product per pixel, no shadow maps.
        const sky = new THREE.Color(this.color).multiplyScalar(1.3)
        const ground = new THREE.Color(this.color).multiplyScalar(0.62)
        this.light = new THREE.HemisphereLight(sky, ground, this.intensity)
        break
      }
      case 'directional':
        this.light = new THREE.DirectionalLight(this.color, this.intensity)
        break
      default: {
        // A placed point light is a SOURCE: the world's pool lends real lights to the nearest ones.
        const self = this
        this.source = {
          position: this.object.position,
          get color() {
            return self.color
          },
          get intensity() {
            return self.intensity
          },
          get distance() {
            return self.distance
          },
        }
        this.world.lights.register(this.source)
        this.world.scene.add(this.object)
        return
      }
    }
    this.object.add(this.light)
    this.world.scene.add(this.object)
  }

  override onDestroy(): void {
    if (this.source) this.world.lights.unregister(this.source)
    this.world.scene.remove(this.object)
    this.light?.dispose()
  }

  protected override serializeProps(): Record<string, unknown> {
    const props: Record<string, unknown> = {
      kind: this.kind,
      color: this.color,
      intensity: round(this.intensity),
    }
    if (this.kind === 'point' && this.distance) props.distance = round(this.distance)
    return props
  }
}
