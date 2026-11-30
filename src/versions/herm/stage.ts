// From draft 63 (The bust), itself remixed from pmndrs/examples "the-three-graces" (MIT): the page tells the scene where each section starts and how far Plato has turned there.

/** The one block a variation changes: room, stone, camera and light. Lengths are metres times `unit`. */
export const SCENE = {
  bg: '#0b0b0b',
  floor: '#262625',
  unit: 2.232, // world units per metre: herm plus pedestal fill about three quarters of the frame
  pedestal: 2.3, // uniform scale of the 0.38 m pedestal scan, so its top is wider than the herm's foot
  pedestalStone: '#9d9992', // the pedestal reads as darker carved stone under the white marble (value only, no tint)
  floorY: -1.9,
  fov: 30,
  camera: { pos: [0, 0.35, 9], look: [0, 0.05, 0] },
  bandCamera: { pos: [0, 0.95, 6.6], look: [0, 0.72, 0] }, // the band on phones frames the herm and the top of the pedestal
  key: { x: -1.4, y: 6.5, z: 5, sway: 1.5, intensity: 3.6 }, // above left; follows the pointer by `sway`
  cone: { angle: 0.26, rake: 0.19, side: 0.29, penumbra: 0.75 }, // narrow enough that the pool of light dies before the edge of the room, tighter still from overhead
  rake: { x: 1.8, y: 6.0, z: 3.6, intensity: 5.4 }, // overhead and a little to his front, grazing the chest so the inscription stands in relief
  side: { x: -6.2, y: 3.6, z: 2.2, intensity: 4.4 }, // low from the left for the last walls, as the base swung its key round: the back of the marble is raked, half in shadow
  fill: 0.08,
  env: 0.1, // studio.hdr on the stone only: reflections and a little bounce, never the floor
  near: 0.09, // radians added as the pointer comes near
  press: 0.05, // radians added by a press; with `near` it stays under 8 degrees
  tag: { x: 0.07, y: 0.7 }, // where the tag is pinned: metres right of the axis, fraction of the pedestal's height
};

/** Below this width the room is a band across the top and the camera frames the herm alone (herm.css uses the same number). */
export const BAND = '(max-width: 1000px)';

export type Key = { y: number; yaw: number; light: number };
export const stage = { keys: [] as Key[], px: -1.2, py: 0, loaded: false, onLoad: null as null | (() => void), kick: 0 };

/** Yaw is radians away from the visitor (0 faces you); light 0 = the key from above left, 1 = the rake, 2 = low from the side. Keys are section ids. */
export const PLAN: Record<string, Omit<Key, 'y'>> = {
  top: { yaw: 0.42, light: 0 },
  about: { yaw: 0.62, light: 0 },
  debate: { yaw: 0.78, light: 0.1 },
  research: { yaw: 0.92, light: 1 },
  wessobrunn: { yaw: 1.3, light: 1 },
  work: { yaw: 1.78, light: 1.5 },
  today: { yaw: 2.1, light: 2 },
  github: { yaw: 2.3, light: 2 },
  now: { yaw: 2.5, light: 2 },
  record: { yaw: 2.7, light: 2 },
  off: { yaw: 2.92, light: 2 },
  contact: { yaw: Math.PI, light: 2 },
};

export function sample(y: number) {
  const k = stage.keys;
  if (!k.length) return { yaw: PLAN.top.yaw, light: 0 };
  if (y <= k[0].y) return k[0];
  for (let i = 0; i < k.length - 1; i++) {
    const a = k[i], b = k[i + 1];
    if (y < b.y) {
      const t = (y - a.y) / Math.max(1, b.y - a.y), s = t * t * (3 - 2 * t);
      return { yaw: a.yaw + (b.yaw - a.yaw) * s, light: a.light + (b.light - a.light) * s };
    }
  }
  return k[k.length - 1];
}
