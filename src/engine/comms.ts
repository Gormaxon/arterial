/**
 * Transmissions: lines over the radio — the handler, command, anyone on the net — shown on the HUD one at a time.
 *
 * A transmission is plain data (`TransmissionDef`): an id and its lines, each said by someone. It plays when the world's
 * bus hears `comms:play:<id>`, or any of its own `on` events — so a level plays one with a trigger, a quest with its
 * events (`quest:started:<id>`, an objective done), a cutscene with a step's `event`, and none of it is game code.
 *
 * One plays at a time: one asked for while another is on waits its turn (QUEUE_MAX at most; a `cut` transmission stops
 * what is on and goes first, for the moment that cannot wait). Each plays once, unless it is `repeat`; reset() (a death,
 * the level started over) lets them play again. Each line is held for its `hold` seconds, or by its length.
 *
 * Nothing is said that no longer needs saying (`until`: events that make a transmission moot — the lesson's obstacle
 * passed, the room cleared): waiting, it is dropped; on, the line being said is finished and the rest is not; asked for
 * afterwards, it is not played (unless it is `repeat`: then it was moot that time, and is said the next it is asked for).
 * And what cannot wait its turn but should not lose what it interrupts is `urgent`
 * (hostiles in the room, mid-lesson): it goes on as soon as the line being said is over, and the transmission it broke
 * into carries on from its next line after it, if it is still wanted. No one is cut off mid-sentence but by `cut`.
 *
 * The system keeps time and says what is on; it draws nothing (the game's HUD does: onLine). It announces
 * `comms:line` ({ id, from, text, index }) as each line comes on, and `comms:done:<id>` when a transmission is over, so a
 * door can open on the end of a briefing, or the next transmission follow it, with no code.
 */

import type { EventBus } from './events'

export interface TransmissionLine {
  /** Who is speaking, as the HUD names them: HANDLER, COMMAND, OVERWATCH... */
  from: string
  text: string
  /** Seconds it stays up. Default: by its length (readLine). */
  hold?: number
  /**
   * How it is said, for whatever records it (tools/build-voice.py DELIVERY): a briefing, an order, or a call in a fight
   * (faster, harder). Nothing in the game reads it.
   */
  delivery?: 'brief' | 'order' | 'urgent'
}

export interface TransmissionDef {
  id: string
  /** Events that play it, besides `comms:play:<id>`. */
  on?: string | string[]
  lines: TransmissionLine[]
  /** Plays every time it is asked for, not only the first. */
  repeat?: boolean
  /** Its lines are ways to say the one thing: each time it plays, one of them, the next in turn (kept through a reset). */
  turn?: boolean
  /** Stops whatever is on (and empties the queue) and plays now. */
  cut?: boolean
  /** Seconds after it is asked for before its first line. Default 0. */
  delay?: number
  /** Events that make it moot: dropped if waiting, its line finished and no more if on, not played if asked for after (unless `repeat`). */
  until?: string | string[]
  /** Goes on ahead of what waits, after the line being said; what it interrupts carries on from its next line after it. */
  urgent?: boolean
  /** Only in this level (the game's `gate` says which level is on): a level's own lines keyed on events every level sends. */
  level?: string
}

/** A line as it is on now. */
export interface ActiveLine {
  id: string
  from: string
  text: string
  index: number
  /** Lines in this transmission. */
  of: number
  /** Seconds it has been up. */
  age: number
  /** Seconds it stays up. */
  hold: number
}

/** Seconds a line stays up when it does not say: long enough to read at an easy pace, never a flash. */
export function readLine(text: string): number {
  return Math.min(9, 1.6 + text.length * 0.055)
}

/** Transmissions waiting their turn, at most: past this, the oldest waiting is dropped. */
const QUEUE_MAX = 4
/** Seconds of quiet between one transmission and the next. */
const GAP = 0.6

export class CommsSystem {
  private readonly defs = new Map<string, TransmissionDef>()
  /** Which transmissions each event plays. */
  private readonly byEvent = new Map<string, string[]>()
  /** Which transmissions each event makes moot (`until`). */
  private readonly byUntil = new Map<string, string[]>()
  /** Those made moot since the last reset: not played if asked for now. */
  private readonly moot = new Set<string>()
  private readonly played = new Set<string>()
  /** Waiting their turn. `from`: the line one interrupted by an urgent transmission carries on from. */
  private readonly queue: { id: string; wait: number; from?: number }[] = []
  /** The one on. `last`: made moot while on — this line is its last. */
  private playing: { def: TransmissionDef; index: number; age: number; hold: number; last?: boolean } | null = null
  private quiet = 0
  /** How many times each `turn` transmission has been on. */
  private readonly turns = new Map<string, number>()
  private readonly lineListeners: ((line: ActiveLine | null) => void)[] = []

  constructor(private readonly events: EventBus) {
    events.tap((name) => this.hear(name))
  }

  /** Whether a transmission may play now (the game's: its level is the one on). None: every one may. */
  gate: ((def: TransmissionDef) => boolean) | null = null

  register(def: TransmissionDef): void {
    if (this.defs.has(def.id)) throw new Error(`comms: two transmissions called "${def.id}"`)
    if (def.lines.length === 0) throw new Error(`comms: transmission "${def.id}" has no lines`)
    this.defs.set(def.id, def)
    const on = def.on === undefined ? [] : Array.isArray(def.on) ? def.on : [def.on]
    for (const e of [`comms:play:${def.id}`, ...on]) {
      const list = this.byEvent.get(e)
      if (list) list.push(def.id)
      else this.byEvent.set(e, [def.id])
    }
    for (const e of def.until === undefined ? [] : Array.isArray(def.until) ? def.until : [def.until]) {
      const list = this.byUntil.get(e)
      if (list) list.push(def.id)
      else this.byUntil.set(e, [def.id])
    }
  }

  get(id: string): TransmissionDef | undefined {
    return this.defs.get(id)
  }

  /** Told each time a line comes on, and with null when the panel falls quiet. */
  onLine(fn: (line: ActiveLine | null) => void): void {
    this.lineListeners.push(fn)
  }

  /**
   * Hushed: what is asked for now is held, unheard (a checkpoint jumped to for testing: the run to it said everything
   * already). `unhush` ends it: what was made moot meanwhile (its `until` heard) taken as played and over; the rest, still
   * to say where the jump put you, played then.
   */
  hushed = false
  private readonly heldBack: string[] = []

  /** The hush over: each line asked for under it said now, unless made moot meanwhile. */
  unhush(): void {
    this.hushed = false
    const held = this.heldBack.splice(0)
    for (const id of held) {
      if (this.moot.has(id)) this.events.emit(`comms:done:${id}`, null)
      else {
        this.played.delete(id)
        this.play(id)
      }
    }
  }

  /** Play a transmission by id (as `comms:play:<id>` does). */
  play(id: string): void {
    const def = this.defs.get(id)
    if (!def) return
    if (this.gate && !this.gate(def)) return
    if (this.moot.has(id)) return
    if (!def.repeat && this.played.has(id)) return
    this.played.add(id)
    if (this.hushed) {
      this.heldBack.push(id)
      return
    }
    if (def.cut) {
      this.queue.length = 0
      if (this.playing) this.finish()
      this.quiet = 0
    }
    if (def.urgent) {
      // Ahead of what waits (behind any urgent one already there); what is on gives way at the end of its line (update).
      let at = 0
      while (at < this.queue.length && this.defs.get(this.queue[at]!.id)?.urgent) at++
      this.queue.splice(at, 0, { id, wait: def.delay ?? 0 })
      if (!this.playing) this.quiet = 0
      return
    }
    if (this.queue.length >= QUEUE_MAX) this.queue.shift()
    this.queue.push({ id, wait: def.delay ?? 0 })
  }

  /** The line on now, or null. */
  current(): ActiveLine | null {
    const p = this.playing
    if (!p) return null
    const l = p.def.lines[p.index]!
    return { id: p.def.id, from: l.from, text: l.text, index: p.index, of: p.def.turn ? 1 : p.def.lines.length, age: p.age, hold: p.hold }
  }

  /** Has it played (since the last reset)? */
  hasPlayed(id: string): boolean {
    return this.played.has(id)
  }

  /** Time on, by `dt` seconds of play (not called while paused, so the radio waits with the game). */
  update(dt: number): void {
    const p = this.playing
    if (p) {
      p.age += dt
      if (p.age < p.hold) return
      const more = !p.last && !p.def.turn && p.index + 1 < p.def.lines.length
      // An urgent one waiting: this one gives way now, at the end of its line, and carries on after it.
      const urgent = !p.def.urgent && this.queue.length > 0 && this.defs.get(this.queue[0]!.id)?.urgent === true
      if (more && urgent) {
        let at = 0
        while (at < this.queue.length && this.defs.get(this.queue[at]!.id)?.urgent) at++
        this.queue.splice(at, 0, { id: p.def.id, wait: 0, from: p.index + 1 })
        this.playing = null
        for (const fn of this.lineListeners) fn(null)
        this.quiet = 0
        return
      }
      if (more) {
        p.index++
        p.age = 0
        p.hold = this.holdOf(p.def, p.index)
        this.announce()
        return
      }
      this.finish()
      // (No pause before an urgent one, or after one cut short by what made it moot.)
      this.quiet = urgent || p.last ? 0 : GAP
      return
    }
    if (this.quiet > 0) {
      this.quiet -= dt
      return
    }
    const next = this.queue[0]
    if (!next) return
    next.wait -= dt
    if (next.wait > 0) return
    this.queue.shift()
    const def = this.defs.get(next.id)
    if (!def) return
    const from = next.from ?? (def.turn ? this.nextTurn(def) : 0)
    this.playing = { def, index: from, age: 0, hold: this.holdOf(def, from) }
    if (from === 0 || def.turn) this.events.emit('comms:started', { id: def.id })
    this.announce()
  }

  /**
   * What is on gives way to something that is not the radio (a film over the game, its own voice in it): off now,
   * mid-sentence, and once time goes on again that line said from its start and the rest after it — unless it was made moot
   * (`until`), which ends it here.
   */
  giveWay(): void {
    const p = this.playing
    if (!p) return
    if (p.last) return this.finish()
    this.playing = null
    this.queue.unshift({ id: p.def.id, wait: GAP, from: p.index })
    for (const fn of this.lineListeners) fn(null)
  }

  /** What is on and what waits for its turn: over, and the rest unheard (a checkpoint jumped to for testing). */
  silence(): void {
    const waiting = this.queue.splice(0)
    for (const q of waiting) this.events.emit(`comms:done:${q.id}`, null)
    this.finish()
  }

  /** Quiet again, nothing waiting, and every transmission free to play again: a death, the level started over. */
  reset(): void {
    const was = this.playing !== null
    this.playing = null
    this.queue.length = 0
    this.played.clear()
    this.moot.clear()
    this.heldBack.length = 0
    this.quiet = 0
    if (was) for (const fn of this.lineListeners) fn(null)
  }

  /** `comms:play:<id>` is in byEvent as each is registered, so one look covers it and the `on` events (which can be another's `comms:done:<id>`, to chain them). */
  private hear(name: string): void {
    // What this makes moot first (the same event may end one lesson's lines and start the next's).
    const over = this.byUntil.get(name)
    if (over) for (const id of over) this.drop(id)
    const ids = this.byEvent.get(name)
    if (ids) for (const id of ids) this.play(id)
  }

  /** A transmission made moot (`until`): out of the queue, the line it is on its last, and not to be played after (a `repeat` one only this time). */
  private drop(id: string): void {
    if (this.defs.get(id)?.repeat) for (let i = this.heldBack.length - 1; i >= 0; i--) this.heldBack[i] === id && this.heldBack.splice(i, 1)
    else this.moot.add(id)
    for (let i = this.queue.length - 1; i >= 0; i--) if (this.queue[i]!.id === id) this.queue.splice(i, 1)
    if (this.playing?.def.id === id) this.playing.last = true
  }

  /** Which of a `turn` transmission's lines is said this time. */
  private nextTurn(def: TransmissionDef): number {
    const n = this.turns.get(def.id) ?? 0
    this.turns.set(def.id, n + 1)
    return n % def.lines.length
  }

  private holdOf(def: TransmissionDef, index: number): number {
    const l = def.lines[index]!
    return l.hold ?? readLine(l.text)
  }

  private announce(): void {
    const line = this.current()
    if (!line) return
    this.events.emit('comms:line', { id: line.id, from: line.from, text: line.text, index: line.index })
    for (const fn of this.lineListeners) fn(line)
  }

  private finish(): void {
    const p = this.playing
    if (!p) return
    this.playing = null
    this.events.emit(`comms:done:${p.def.id}`, null)
    for (const fn of this.lineListeners) fn(null)
  }
}
