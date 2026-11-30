// The print. Scene set-up re-pointed from Robpayot/risograph-grain-shader (Codrops Risograph Grain Light Effect, MIT), src/demo1/js/components/scene.js:
// its material, uniforms and pointer easing are kept; its spheres, cylinders and deer are replaced by extruded type and three scans.
import { Suspense, useEffect, useMemo, useRef, type RefObject } from 'react';
import * as THREE from 'three';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { useGLTF } from '@react-three/drei';
import vertexShader from './grain.vert?raw';
import grainFrag from './grain.frag?raw';
import simplex from './simplex2d.glsl?raw';
import { letter } from './geo';

/* ---------------------------------------------------------------- the constants a variation changes */

export const PAPER = '#dfe6ff';
export const INK = 0x3d5afe;

/** The base's own numbers (scene.js guiController and setMaterial). Not ours to tune. */
const GRAIN = { uLightIntensity: 1.1, uNoiseCoef: 5.4, uNoiseMin: 0.76, uNoiseMax: 4, uNoiseScale: 0.8 };
const LIGHT_COLOR = 0x555555;
const LIGHT_2 = new THREE.Vector3(10, 3, 1);
const EASE = 0.1; // the base's pointer lerp

const VIEW = 6.5;          // world units from the top of the window to the bottom, about the base's framing
const FOV = 20;            // a long lens, so the print stays a poster
const DEPTH = 0.46;        // how thick a letter is, in cap heights
const BEVEL = 0.035;
const TRACK = 0.015;       // extra space after each letter
const GAP = 0.2;           // between things in a row, and between rows
// The base looks at its things from the right and a little above (camera at 4, 1.5, 5.5). The letter plates keep part of that stance, so the type shows its thickness.
const STANCE = { x: 0.09, y: -0.22 };
const NEAR = 0.012;        // how far a turned row is moved back toward its far end, as a fraction of its width
const REST = { x: 0.34, y: 0.2 };   // where the lamp hangs before anyone moves it, as fractions of the window
const OPENING = 1.8;       // seconds for the lamp to come down from overhead
const TURN = 0.011;        // radians a scan turns per pixel dragged
const COAST = 0.94;        // how much of its turning speed a scan keeps each frame after it is let go
const NUDGE = 0.12;        // the push Enter gives a focused scan

const BASE = import.meta.env.BASE_URL + 'riso/';
type ModelName = 'plato' | 'apple' | 'armillary';
const MODELS: Record<ModelName, { url: string; turn: [number, number, number] }> = {
  plato: { url: BASE + 'plato.glb', turn: [0, -0.5, 0] },
  apple: { url: BASE + 'apple.glb', turn: [0.18, 0.6, 0] },
  armillary: { url: BASE + 'armillary.glb', turn: [0.1, 0.5, 0] },
};

type Item = { text: string; size?: number } | { model: ModelName; h: number; w: number };
type Plate = { rows: Item[][]; phone?: Item[][]; lamp: number; center?: boolean; turn?: boolean; gap?: number };

/** What each plate prints. Heights and widths are in cap heights; `lamp` is how far the light stands off the sheet. */
export const PLATES: Record<string, Plate> = {
  name: {
    // Two lines set to one measure: the scans finish the second line as if they were its last three letters.
    rows: [
      [{ text: 'ARMAAN' }],
      [{ text: 'SETH' }, { model: 'plato', h: 1.05, w: 0.67 }, { model: 'apple', h: 0.8, w: 0.93 }, { model: 'armillary', h: 1.02, w: 0.7 }],
    ],
    phone: [
      [{ text: 'ARMAAN' }],
      [{ text: 'SETH' }, { model: 'apple', h: 0.92, w: 1.06 }],
      [{ model: 'plato', h: 4.3, w: 3.5 }, { model: 'armillary', h: 4.3, w: 3.5 }],
    ],
    lamp: 1.1,
    gap: 0.17, // chosen so that SETH and the three scans come out as wide as ARMAAN
  },
  plato: { rows: [[{ model: 'plato', h: 1, w: 0.72 }]], lamp: 0.85, center: true, turn: true },
  champion: { rows: [[{ text: 'CHAMPION' }]], lamp: 1.1, center: true },
  armillary: { rows: [[{ model: 'armillary', h: 1, w: 0.9 }]], lamp: 0.9, center: true, turn: true },
  apple: { rows: [[{ model: 'apple', h: 1, w: 1.14 }]], lamp: 0.9, center: true, turn: true },
};
PLATES.close = PLATES.name;

/* ---------------------------------------------------------------- the material, as the base builds it */

// The base inlines glsl-noise through glslify; here the same source is put where the pragma stood.
const fragmentShader = grainFrag.replace(/#pragma glslify:[^\n]*\n/, simplex.replace(/#pragma glslify:[^\n]*\n?/, '') + '\n#define snoise2 snoise\n');
// The base wrote its colours as raw values (three r137, before colour management): keep them raw.
const raw = (hex: number) => new THREE.Color().setHex(hex, THREE.LinearSRGBColorSpace);

function makeMaterial() {
  const uniforms = {
    uLightPos: { value: [new THREE.Vector3(0, 3, 1), LIGHT_2.clone()] },
    uLightColor: { value: [raw(LIGHT_COLOR), raw(LIGHT_COLOR)] },
    uLightIntensity: { value: GRAIN.uLightIntensity },
    uNoiseCoef: { value: GRAIN.uNoiseCoef },
    uNoiseMin: { value: GRAIN.uNoiseMin },
    uNoiseMax: { value: GRAIN.uNoiseMax },
    uNoiseScale: { value: GRAIN.uNoiseScale },
    uColor: { value: raw(INK) },
  };
  return new THREE.ShaderMaterial({ vertexShader, fragmentShader, uniforms });
}

/* ---------------------------------------------------------------- layout: rows of letters and scans, in cap heights */

type Placed = { key: string; row: number; x: number; y: number; s: number } & ({ ch: string } | { model: ModelName; h: number });

function layout(rows: Item[][], center?: boolean, gap = GAP): { placed: Placed[]; w: number; h: number } {
  const placed: Placed[] = [];
  const widths: number[] = [];
  let top = 0;
  rows.forEach((row, r) => {
    const rowH = Math.max(...row.map((it) => ('text' in it ? it.size ?? 1 : it.h)));
    const base = -(top + rowH);
    let pen = 0;
    row.forEach((it, i) => {
      if ('text' in it) {
        const s = it.size ?? 1;
        [...it.text].forEach((ch, j) => {
          const g = letter(ch, DEPTH, BEVEL);
          if (!g) return;
          placed.push({ key: `${r}.${i}.${j}`, row: r, ch, x: pen, y: base, s });
          pen += (g.advance + TRACK) * s;
        });
        pen -= TRACK * s;
      } else {
        placed.push({ key: `${r}.${i}`, row: r, model: it.model, h: it.h, x: pen + it.w / 2, y: base, s: 1 });
        pen += it.w;
      }
      pen += gap * ('text' in it ? it.size ?? 1 : 1);
    });
    widths.push(pen - gap * ('text' in row[row.length - 1] ? (row[row.length - 1] as { size?: number }).size ?? 1 : 1));
    top += rowH + GAP;
  });
  const w = Math.max(...widths), h = top - GAP;
  for (const p of placed) {
    p.x += (center ? (w - widths[p.row]) / 2 : 0) - w / 2;
    p.y += h / 2;
  }
  return { placed, w, h };
}

/** A scan, one unit tall, its feet on the baseline, wearing the one ink. */
function Scan({ name, material }: { name: ModelName; material: THREE.ShaderMaterial }) {
  const { scene } = useGLTF(MODELS[name].url, false, true) as unknown as { scene: THREE.Group };
  const invalidate = useThree((s) => s.invalidate);
  const object = useMemo(() => {
    const root = scene.clone(true);
    root.traverse((o) => {
      const m = o as THREE.Mesh;
      if (!m.isMesh) return;
      // The armillary file carries one loose quad (a pane of its display case): leave it out.
      if (m.geometry.attributes.position.count < 8) { m.visible = false; return; }
      if (!m.geometry.attributes.normal) m.geometry.computeVertexNormals();
      m.material = material;
    });
    const turned = new THREE.Group();
    turned.add(root);
    turned.rotation.set(...MODELS[name].turn);
    turned.updateMatrixWorld(true);
    const box = new THREE.Box3();
    turned.traverse((o) => { const m = o as THREE.Mesh; if (m.isMesh && m.visible) box.expandByObject(m); });
    const c = box.getCenter(new THREE.Vector3()), k = 1 / (box.max.y - box.min.y);
    const g = new THREE.Group();
    turned.scale.setScalar(k);
    turned.position.set(-c.x * k, -box.min.y * k, -c.z * k);
    g.add(turned);
    return g;
  }, [scene, name, material]);
  useEffect(() => { invalidate(); }, [object, invalidate]);
  return <primitive object={object} />;
}

function PlateGroup({ plate, material, register }: { plate: Plate; material: THREE.ShaderMaterial; register: (g: THREE.Group | null, w: number, h: number, scan: THREE.Group | null) => void }) {
  const phone = useThree((s) => s.size.width < 700);
  const { placed, w, h } = useMemo(() => layout((phone && plate.phone) || plate.rows, plate.center, plate.gap), [plate, phone]);
  const scan = useRef<THREE.Group>(null); // the first scan on the plate: the one a drag turns
  const first = placed.find((p) => 'model' in p)?.key;
  return (
    <group ref={(g) => register(g, w, h, scan.current)} visible={false}>
      {placed.map((p) => 'ch' in p ? (
        <mesh key={p.key} geometry={letter(p.ch, DEPTH, BEVEL)!.geometry} material={material} position={[p.x, p.y, 0]} scale={p.s} />
      ) : (
        <group key={p.key} position={[p.x, p.y, 0]} scale={p.h} ref={p.key === first ? scan : undefined}>
          <Suspense fallback={null}><Scan name={p.model} material={material} /></Suspense>
        </group>
      ))}
    </group>
  );
}

/* ---------------------------------------------------------------- the press: one canvas, every plate */

type Slot = { el: HTMLElement; plate: Plate; closing: boolean; group: THREE.Group | null; scan: THREE.Group | null; w: number; h: number; angle: number; speed: number; held: boolean };

function Press({ root, commits }: { root: RefObject<HTMLDivElement | null>; commits: string }) {
  const material = useMemo(makeMaterial, []);
  useEffect(() => () => material.dispose(), [material]);
  const { invalidate, size, viewport } = useThree();

  const slots = useMemo<Slot[]>(() => {
    const els = [...(root.current?.querySelectorAll<HTMLElement>('[data-plate]') ?? [])];
    return els.map((el) => {
      const id = el.dataset.plate!;
      let plate = PLATES[id];
      // One small letter per recent commit stands at the foot of the apple.
      if (id === 'apple' && commits) plate = { ...plate, rows: [...plate.rows, [{ text: commits, size: 0.15 }]] };
      return { el, plate, closing: id === 'close', group: null, scan: null, w: 1, h: 1, angle: 0, speed: 0, held: false };
    });
  }, [root, commits]);

  // The lamp: where the pointer (or a finger, or the arrow keys) last put it, in window pixels.
  const lamp = useRef({ x: 0, y: 0, tx: 0, ty: 0, z: 1, held: false, t: 0 });
  useEffect(() => {
    const L = lamp.current;
    L.tx = L.x = innerWidth * REST.x; L.ty = L.y = innerHeight * REST.y;
    const to = (x: number, y: number) => { L.tx = x; L.ty = y; L.held = true; invalidate(); };
    const move = (e: PointerEvent) => { if (e.pointerType !== 'touch') to(e.clientX, e.clientY); };
    const touch = (e: TouchEvent) => { const t = e.touches[0]; if (t) to(t.clientX, t.clientY); };
    const key = (e: KeyboardEvent) => {
      const el = document.activeElement as HTMLElement | null;
      if (!el?.dataset.plate || !e.key.startsWith('Arrow')) return;
      e.preventDefault();
      const r = el.getBoundingClientRect(), step = Math.max(28, r.width / 14);
      if (!L.held || L.tx < r.left || L.tx > r.right || L.ty < r.top || L.ty > r.bottom) { L.tx = r.left + r.width / 2; L.ty = r.top + r.height / 2; }
      to(L.tx + (e.key === 'ArrowRight' ? step : e.key === 'ArrowLeft' ? -step : 0), L.ty + (e.key === 'ArrowDown' ? step : e.key === 'ArrowUp' ? -step : 0));
    };
    const wake = () => invalidate();
    window.addEventListener('pointermove', move, { passive: true });
    window.addEventListener('touchstart', touch, { passive: true });
    window.addEventListener('touchmove', touch, { passive: true });
    window.addEventListener('keydown', key);
    window.addEventListener('scroll', wake, { passive: true });
    const ro = new ResizeObserver(wake);
    if (root.current) ro.observe(root.current);
    return () => {
      window.removeEventListener('pointermove', move); window.removeEventListener('touchstart', touch); window.removeEventListener('touchmove', touch);
      window.removeEventListener('keydown', key); window.removeEventListener('scroll', wake); ro.disconnect();
    };
  }, [invalidate, root]);

  // A plate that holds one scan lets you turn it: drag across it, or press Enter. It coasts to a stop.
  useEffect(() => {
    const offs = slots.filter((s) => s.plate.turn).map((s) => {
      let last = 0;
      const down = (e: PointerEvent) => { s.held = true; s.speed = 0; last = e.clientX; s.el.setPointerCapture?.(e.pointerId); };
      const move = (e: PointerEvent) => { if (!s.held) return; const d = (e.clientX - last) * TURN; last = e.clientX; s.angle += d; s.speed = d; invalidate(); };
      const up = () => { s.held = false; invalidate(); };
      const key = (e: KeyboardEvent) => { if (e.key !== 'Enter' && e.key !== ' ') return; e.preventDefault(); s.speed += NUDGE; invalidate(); };
      s.el.addEventListener('pointerdown', down); s.el.addEventListener('pointermove', move);
      s.el.addEventListener('pointerup', up); s.el.addEventListener('pointercancel', up); s.el.addEventListener('keydown', key);
      return () => {
        s.el.removeEventListener('pointerdown', down); s.el.removeEventListener('pointermove', move);
        s.el.removeEventListener('pointerup', up); s.el.removeEventListener('pointercancel', up); s.el.removeEventListener('keydown', key);
      };
    });
    return () => offs.forEach((off) => off());
  }, [slots, invalidate]);

  const overhead = useMemo(() => new THREE.Vector3(), []);
  const held = useMemo(() => new THREE.Vector3(), []);

  useFrame((_, dt) => {
    const L = lamp.current, k = VIEW / size.height;
    const X = (px: number) => (px - size.width / 2) * k, Y = (px: number) => (size.height / 2 - px) * k;
    // Each plate sits where its place on the sheet is, and is left out when that place is off screen.
    let near: Slot | null = null, nearD = Infinity, closing = 0, seen = false, coasting = false;
    for (const s of slots) {
      if (!s.group) continue;
      const r = s.el.getBoundingClientRect();
      const on = r.width > 0 && r.bottom > -40 && r.top < size.height + 40;
      s.group.visible = on;
      if (!on) continue;
      seen = true;
      const sc = Math.min((r.width * k) / s.w, (r.height * k) / s.h);
      s.group.scale.setScalar(sc);
      s.group.position.set(X(r.left + r.width / 2), Y(r.top + r.height / 2), 0);
      // Turned, the near end of a row looks larger: move the row over so it still sits square in its place.
      if (!s.plate.turn) { s.group.rotation.set(STANCE.x, STANCE.y, 0); s.group.position.x -= r.width * k * NEAR; }
      const dx = Math.max(r.left - L.x, 0, L.x - r.right), dy = Math.max(r.top - L.y, 0, L.y - r.bottom), d = Math.hypot(dx, dy);
      if (d < nearD) { nearD = d; near = s; }
      if (s.scan && s.plate.turn) {
        if (!s.held) { s.angle += s.speed; s.speed *= COAST; if (Math.abs(s.speed) > 0.0005) coasting = true; else s.speed = 0; }
        s.scan.rotation.y = s.angle;
      }
      if (s.closing) {
        // At the end the lamp is taken away and set straight overhead.
        closing = THREE.MathUtils.smoothstep((size.height * 0.98 - r.top) / (size.height * 0.34), 0, 1);
        overhead.set(X(r.left + r.width / 2), Y(r.top + r.height / 2) + 40, 0.4);
      }
    }
    if (!seen) return;
    L.x = THREE.MathUtils.lerp(L.x, L.tx, EASE);
    L.y = THREE.MathUtils.lerp(L.y, L.ty, EASE);
    if (near) L.z = THREE.MathUtils.lerp(L.z, near.plate.lamp * near.group!.scale.x, EASE);
    L.t = Math.min(1, L.t + Math.min(dt, 0.05) / OPENING);
    const open = 1 - Math.pow(1 - L.t, 3);
    held.set(X(L.x), Y(L.y), L.z);
    const pos = material.uniforms.uLightPos.value[0] as THREE.Vector3;
    pos.copy(held).lerp(overhead, closing);
    // The opening: the lamp starts overhead, so the sheet is flat ink, and comes down to where it hangs.
    if (open < 1) pos.set(pos.x, pos.y + (1 - open) * 30, THREE.MathUtils.lerp(0.3, pos.z, open));
    // The grain is in device pixels: scale it so a dot is the same size on every screen.
    material.uniforms.uNoiseScale.value = GRAIN.uNoiseScale * viewport.dpr;
    if (coasting || L.t < 1 || Math.abs(L.x - L.tx) + Math.abs(L.y - L.ty) > 0.3) invalidate();
  });

  return (
    <>
      <color attach="background" args={[PAPER]} />
      {slots.map((s, i) => (
        <PlateGroup key={i} plate={s.plate} material={material} register={(g, w, h, scan) => { s.group = g; s.w = w; s.h = h; s.scan = scan; }} />
      ))}
    </>
  );
}

export default function Scene({ root, commits }: { root: RefObject<HTMLDivElement | null>; commits: string }) {
  const dist = VIEW / (2 * Math.tan(THREE.MathUtils.degToRad(FOV / 2)));
  return (
    <Canvas frameloop="demand" dpr={[1, 1.6]} gl={{ antialias: true, alpha: false, powerPreference: 'high-performance' }} camera={{ fov: FOV, position: [0, 0, dist], near: 1, far: dist + 30 }}>
      <Press root={root} commits={commits} />
    </Canvas>
  );
}
