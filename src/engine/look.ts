/**
 * A wall's own look, set in the editor and kept in the level file: its material and how shiny it is.
 *
 * Both are left out of the file until someone sets them, and a wall without them is drawn exactly as before (the same
 * vertices to the bit, the same bake key). Read by the cell bake (engine/bake.ts), which writes them into each vertex:
 *
 *  - shininess: the normal's spare fourth byte. 0 is "as the surface has it"; 1..101 is the slider's 0..100.
 *  - material: the vertex's surface layer, in place of the part's own (only parts of a surface a material may replace).
 */

import type { SurfaceKey } from '../render/textures'

/** The shininess slider's ends. */
export const SHINE_MIN = 0
export const SHINE_MAX = 100

/**
 * The materials a wall can be given, by the name the level file keeps, the surface each draws as, and how shiny it is
 * while its slider is untouched.
 */
export const LOOK_MATERIALS = {
  bunker: { label: 'Bunker concrete', surface: 'bunker', shine: 8 },
  darkwall: { label: 'Dark wall', surface: 'darkwall', shine: 18 },
  steelplate: { label: 'Steel plate', surface: 'steelplate', shine: 42 },
  // Today's surfaces by name, for a wall that should be all one of them.
  metal: { label: 'Painted sheet', surface: 'metal', shine: 28 },
  panel: { label: 'Painted panel', surface: 'panel', shine: 14 },
  concrete: { label: 'Concrete', surface: 'concrete', shine: 10 },
  dark: { label: 'Dark', surface: 'dark', shine: 14 },
  // Glazed white tiles (tools/rt/tiles.py), in bunker's place: a level with them anywhere shows them wherever it has bunker.
  tiles: { label: 'White tiles', surface: 'bunker', shine: 58 },
} as const satisfies Record<string, { label: string; surface: SurfaceKey; shine: number }>

export type LookMaterial = keyof typeof LOOK_MATERIALS

export function isLookMaterial(v: unknown): v is LookMaterial {
  return typeof v === 'string' && Object.prototype.hasOwnProperty.call(LOOK_MATERIALS, v)
}

/**
 * A look's settings in a piece's props. Left out of the bake key (EntityTypeInfo.unbaked): a look is drawn from the level's
 * data when it loads, so changing one keeps the level's bake (its bounce colour a little old until the next).
 */
export const LOOK_PROPS: readonly string[] = ['material', 'shine']

/**
 * The surfaces a material replaces on a piece: its flat fields (a wall's core and plates, a floor's slabs, a block's body).
 * What frames them (the panel frames, the dark trims and joints) and what is set into it or glows on it (a lamp strip, a
 * hazard stripe, an accent trim) keeps its own surface.
 */
export const LOOK_REPLACES: ReadonlySet<SurfaceKey> = new Set<SurfaceKey>(['concrete', 'metal', 'tile', 'bunker', 'darkwall', 'steelplate'])

/** What glows, and so keeps its own shininess under any look: the light strips (padglow) and the lamps (lava). */
export const LOOK_LIGHTS: ReadonlySet<SurfaceKey> = new Set<SurfaceKey>(['padglow', 'lava'])

/** Everything else a look leaves as it is (frames, trims, grates) takes the piece's shininess, but no more than this. */
export const FRAME_SHINE_MAX = 30

/** A wall's look as the level gives it: either may be missing. */
export interface Look {
  shine: number | null
  material: LookMaterial | null
}

/** Read a look out of an entity's props. Anything out of range or unknown is as if it were not there. */
export function lookOf(props: Record<string, unknown> | undefined): Look {
  const s = props?.shine
  const m = props?.material
  return {
    shine: typeof s === 'number' && Number.isFinite(s) ? Math.round(Math.min(SHINE_MAX, Math.max(SHINE_MIN, s))) : null,
    material: isLookMaterial(m) ? m : null,
  }
}

/** How shiny a wall is drawn: its own setting, else its material's, else (null) as the surface has it. */
export function shineOf(look: Look): number | null {
  return look.shine ?? (look.material ? LOOK_MATERIALS[look.material].shine : null)
}

/** The byte a vertex carries for a shininess (0: untouched). */
export function shineByte(shine: number | null): number {
  return shine === null ? 0 : 1 + Math.round(shine)
}
