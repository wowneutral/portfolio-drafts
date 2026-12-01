// From draft 63 (The bust), itself remixed from pmndrs/examples "the-three-graces" (MIT): the page tells the scene where each section starts, how far Plato has turned there and how far he has walked off.

/** The one block a variation changes: room, light, camera. Lengths are world units. */
export const SCENE = {
  bg: '#eceae5', // the wall is the page
  floor: '#dedbd4', // the floor plane, a step darker than the wall so the line where they meet reads in daylight
  height: 1.9, // the scan's height: well under half the frame, never a giant face
  floorY: -1.35,
  wallZ: -2.6, // the far edge of the floor: the line between floor and wall
  fov: 30,
  camera: { pos: [0, 0.45, 9.2], look: [0, -0.25, 0] },
  bandCamera: { pos: [0, 0.2, 7.4], look: [0, -0.4, 0] },
  key: { x: -3.2, y: 6.2, z: 5.4, sway: 1.2, intensity: 2.2 }, // a high window to his left: wide, soft, one shadow
  cone: { angle: 0.5, penumbra: 1 },
  fill: 0.55, // daylight bounce from the white room
  env: 0.85, // the neutral studio map on the scan: even daylight
  shadow: 0.2, // how dark the one floor shadow is
  near: 0.09, // radians added as the pointer comes near
  press: 0.05,
  out: 4.2, // how far left he walks to be out of frame
  tag: { x: 0.15, y: 0.02, z: 1.1 }, // the tag stands on the floor in front of where he was
};

/** Below this width the room is a band across the top (plaster.css uses the same number). */
export const BAND = '(max-width: 1000px)';

export type Key = { y: number; yaw: number; x: number };
export const stage = { keys: [] as Key[], px: -1.2, py: 0, loaded: false, onLoad: null as null | (() => void), kick: 0, cover: null as HTMLElement | null };

/** Yaw is radians away from the visitor, toward the left edge (0 faces you); x is the fraction of the walk off. */
export const PLAN: Record<string, Omit<Key, 'y'>> = {
  top: { yaw: 0.62, x: 0 },
  about: { yaw: 0.9, x: 0 },
  aboutEnd: { yaw: 1.45, x: 1 },
  contact: { yaw: 1.45, x: 1 },
};

export function sample(y: number) {
  const k = stage.keys;
  if (!k.length) return { yaw: PLAN.top.yaw, x: 0 };
  if (y <= k[0].y) return k[0];
  for (let i = 0; i < k.length - 1; i++) {
    const a = k[i], b = k[i + 1];
    if (y < b.y) {
      const t = (y - a.y) / Math.max(1, b.y - a.y), s = t * t * (3 - 2 * t);
      return { yaw: a.yaw + (b.yaw - a.yaw) * s, x: a.x + (b.x - a.x) * s };
    }
  }
  return k[k.length - 1];
}
