/**
 * The lights that come and go: a muzzle's flash, a blast, a beacon turning, a flame, an enemy's eye. A level's lamps are
 * the light pool's (lightpool.ts), or in its bake; these light the walls and everything between them as they happen.
 *
 * A source is anything with a place, a colour, a strength and a reach. Held (`hold`, till `drop`), it is its owner's to move,
 * dim and put out; thrown (`flash`), it burns down by itself. However many there are, LIVE_LIGHTS real lights are in the
 * scene for good and carry those that show most from where the camera stands. (One more or one fewer, or one hidden, and
 * three builds every lit shader again: a 40 ms hitch a shot on the Chromebook, when a gun's was hidden between shots.)
 */

import * as THREE from 'three'

export interface LiveSource {
  readonly position: THREE.Vector3
  readonly color: THREE.Color
  /** Candela, as three has it; 0 is out. */
  intensity: number
  /** How far its light reaches, metres. */
  distance: number
}

/** A source out (0) until its owner lights it. */
export function liveSource(color: THREE.ColorRepresentation, distance: number): LiveSource {
  return { position: new THREE.Vector3(), color: new THREE.Color(color), intensity: 0, distance }
}

/** How many of them light anything at once: every lit pixel pays for each. */
export const LIVE_LIGHTS = 4
/** A source just come among those that show fades in over this, seconds: one held a while and then seen does not snap on. */
const FADE = 0.12
/**
 * One held is ranked by the strongest it has been of late, which goes by this, seconds. By its strength at the instant, what
 * pulses (a beacon as it turns, an arc, a fire) kept trading places with its like: eight beacons in the hangar lost a light
 * still lit ten times a second, and the walls flickered.
 */
const LATELY = 1.5
/** One already showing counts for this much more, so two alike do not trade places back and forth. */
const KEEP = 1.6
/** A flash this near one of its own colour still burning is that one struck again, metres: a gun firing fast is one light. */
const SAME = 1

interface Flash extends LiveSource {
  peak: number
  left: number
  seconds: number
}

/** A held source, how far it has faded in (at once, if it is quick) and whether it is among those that show. */
interface Held {
  source: LiveSource
  quick: boolean
  level: number
  shown: boolean
  most: number
}
/** Showing less than this, it is not worth its light: an eye across a hall. */
const LEAST = 0.05

export class LiveLights {
  /** The real ones: those with an intensity over 0 are lit, and `strength` is each one's before `scale`. */
  readonly lights: THREE.PointLight[] = []
  readonly strength = new Float32Array(LIVE_LIGHTS)
  /** Every source's strength times this (the game's, when a cutscene has the lamps down and the camera with them). */
  gain = 1
  /** What three's own lights are given for a source's strength: a renderer whose walls take that strength as it is sets it to match. */
  scale = 1
  private readonly held: Held[] = []
  private readonly flashes: Flash[] = []
  private readonly spare: Flash[] = []
  private readonly best: (Held | Flash)[] = []
  private readonly scores: number[] = []
  private readonly view = new THREE.Matrix4()
  private readonly frustum = new THREE.Frustum()
  private readonly sphere = new THREE.Sphere()

  constructor(scene: THREE.Scene) {
    for (let i = 0; i < LIVE_LIGHTS; i++) {
      const light = new THREE.PointLight(0xffffff, 0, 1, 2)
      light.name = 'live-light'
      this.lights.push(light)
      scene.add(light)
    }
  }

  /** `quick`: lit the moment it shows, not faded in (a bolt, gone in a tenth of a second). */
  hold<T extends LiveSource>(source: T, quick = false): T {
    if (!this.held.some((h) => h.source === source)) this.held.push({ source, quick, level: 0, shown: false, most: 0 })
    return source
  }

  drop(source: LiveSource): void {
    const i = this.held.findIndex((h) => h.source === source)
    if (i >= 0) this.held.splice(i, 1)
  }

  /** How many are held, shown or not. */
  get heldCount(): number {
    return this.held.length
  }

  /** A burst at a place: `peak` at once, gone in `seconds` by the square of what is left. */
  flash(at: THREE.Vector3, color: THREE.Color, peak: number, reach: number, seconds: number): void {
    if (!(peak > 0) || !(seconds > 0)) return
    for (const f of this.flashes) {
      if (!f.color.equals(color) || f.position.distanceToSquared(at) > SAME * SAME) continue
      if (peak < f.intensity) return
      f.position.copy(at)
      f.peak = f.intensity = peak
      f.distance = reach
      f.left = f.seconds = seconds
      return
    }
    const f = this.spare.pop() ?? { ...liveSource(0, 0), peak: 0, left: 0, seconds: 1 }
    f.position.copy(at)
    f.color.copy(color)
    f.peak = f.intensity = peak
    f.distance = reach
    f.left = f.seconds = seconds
    this.flashes.push(f)
  }

  /** Every flash out at once: another level, a restart. */
  clear(): void {
    this.spare.push(...this.flashes.splice(0))
  }

  /** How much a source shows at a strength: how bright the light it throws is, by how large the patch it lights looks from `camera`. 0 out of the view. */
  private showing(s: LiveSource, strength: number, camera: THREE.Vector3): number {
    const i = strength * this.gain
    if (!(i > 0.01) || !(s.distance > 0)) return 0
    this.sphere.center.copy(s.position)
    this.sphere.radius = s.distance
    if (!this.frustum.intersectsSphere(this.sphere)) return 0
    return (i * Math.min(s.distance * s.distance, i * 20)) / (s.position.distanceToSquared(camera) + 4)
  }

  private take(of: Held | Flash, score: number): void {
    const { best, scores } = this
    if (score < LEAST || (best.length === LIVE_LIGHTS && score <= scores[LIVE_LIGHTS - 1]!)) return
    let j = best.length < LIVE_LIGHTS ? best.length : LIVE_LIGHTS - 1
    while (j > 0 && scores[j - 1]! < score) {
      best[j] = best[j - 1]!
      scores[j] = scores[j - 1]!
      j--
    }
    best[j] = of
    scores[j] = score
  }

  /** The strongest onto the real lights, the most showing first. Once a frame, before the world is drawn. */
  update(dt: number, camera: THREE.Camera): void {
    const { best, scores, flashes } = this
    best.length = scores.length = 0
    this.frustum.setFromProjectionMatrix(this.view.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse))
    const eye = camera.position
    const lately = Math.exp(-dt / LATELY)
    for (let i = flashes.length - 1; i >= 0; i--) {
      const f = flashes[i]!
      const k = Math.max(0, f.left / f.seconds)
      f.intensity = f.peak * k * k
      f.left -= dt
      if (k <= 0) {
        this.spare.push(f)
        flashes[i] = flashes[flashes.length - 1]!
        flashes.pop()
        continue
      }
      this.take(f, this.showing(f, f.intensity, eye))
    }
    for (let i = 0; i < this.held.length; i++) {
      const h = this.held[i]!
      // (Out is out: its place is another's at once.)
      h.most = h.source.intensity > 0 ? Math.max(h.source.intensity, h.most * lately) : 0
      this.take(h, this.showing(h.source, h.most, eye) * (h.shown ? KEEP : 1))
    }
    for (let i = 0; i < this.held.length; i++) {
      const h = this.held[i]!
      h.shown = best.includes(h)
      h.level = !h.shown ? 0 : h.quick ? 1 : Math.min(1, h.level + dt / FADE)
    }
    for (let i = 0; i < LIVE_LIGHTS; i++) {
      const light = this.lights[i]!
      const b = best[i]
      if (!b) {
        light.intensity = this.strength[i] = 0
        continue
      }
      const s = 'source' in b ? b.source : b
      const k = s.intensity * this.gain * ('source' in b ? b.level : 1)
      this.strength[i] = k
      light.intensity = k * this.scale
      light.position.copy(s.position)
      light.color.copy(s.color)
      light.distance = s.distance
    }
  }
}
