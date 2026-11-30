// Glass scene after pmndrs/examples "router-transitions" (MIT): its canvas, spotlight, thick MeshTransmissionMaterial, one flat word, Float, ContactShadows, Lightformer, N8AO, TiltShift2 and pointer rig are kept as written. The knot, torus and bomb became punctuation extruded from font outlines; the three routes became chapters.
import * as THREE from 'three';
import { Suspense, useEffect, useLayoutEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame, useThree, type ThreeEvent } from '@react-three/fiber';
import { Float, Lightformer, Text, ContactShadows, Environment, MeshTransmissionMaterial } from '@react-three/drei';
import { EffectComposer, N8AO, TiltShift2 } from '@react-three/postprocessing';
import { easing } from 'maath';
import { mergeGeometries, mergeVertices } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { clamp, damp } from '@/lib/utils';
import OUTLINES from './glyphs.json';
import { CHAPTERS, type Chapter } from './plan';

const BASE = import.meta.env.BASE_URL;

// Everything a variation would restage. The light, material and effect values further down are the base's own.
export const SCENE = {
  background: '#e0e0e0',
  wordColor: 'black',
  font: BASE + 'comma/instrument-sans-600.woff',
  hdr: BASE + 'comma/monochrome_studio_02_1k.hdr',
  wordSize: 14, // the base's fontSize; smaller only when the word would not fit
  wordZ: -10,
  tracking: -0.025,
  fit: 0.9, // share of the stage width the word may take
  fitMark: 1.2, // stage aspect at which a single mark is full size
  fitPair: 1.5, // the same for a pair, which opens sideways
  minMark: 0.66, // on a narrow stage the glass stays large against the word: it is the picture
  minPair: 0.6,
  floor: -7.5, // the base's ContactShadows height
  glass: { depth: 0.26, minDepth: 1.3, maxDepth: 2.4, bevelZ: 0.7, bevel: 0.3 },
  drag: { reach: 3.2, stiffness: 90, damping: 8.5 },
};

export type Live = { inView: number };

/** A font outline (M, L, Q, C, Z; y down) as shapes, y up. These glyphs have no counters. */
function shapesOf(d: string) {
  const shapes: THREE.Shape[] = [];
  let s = new THREE.Shape();
  for (const m of d.matchAll(/([MLQCZ])([^MLQCZ]*)/g)) {
    const n = (m[2].match(/-?\d*\.?\d+/g) ?? []).map(Number);
    if (m[1] === 'M') { s = new THREE.Shape(); shapes.push(s); s.moveTo(n[0], -n[1]); }
    else if (m[1] === 'L') for (let i = 0; i < n.length; i += 2) s.lineTo(n[i], -n[i + 1]);
    else if (m[1] === 'Q') for (let i = 0; i < n.length; i += 4) s.quadraticCurveTo(n[i], -n[i + 1], n[i + 2], -n[i + 3]);
    else if (m[1] === 'C') for (let i = 0; i < n.length; i += 6) s.bezierCurveTo(n[i], -n[i + 1], n[i + 2], -n[i + 3], n[i + 4], -n[i + 5]);
    else s.closePath();
  }
  return shapes;
}

/** One glyph, extruded deep with a round bevel, `h` units tall, centred. */
function glyph(ch: string, h: number) {
  const shapes = shapesOf((OUTLINES as Record<string, string>)[ch]);
  const box = new THREE.Box2();
  shapes.forEach((s) => s.getPoints(6).forEach((p) => box.expandByPoint(p)));
  const k = h / (box.max.y - box.min.y);
  const G = SCENE.glass;
  const raw = new THREE.ExtrudeGeometry(shapes, {
    depth: clamp(h * G.depth, G.minDepth, G.maxDepth) / k,
    bevelEnabled: true, bevelThickness: G.bevelZ / k, bevelSize: G.bevel / k, bevelSegments: 14, curveSegments: 18,
  });
  raw.deleteAttribute('uv');
  raw.deleteAttribute('normal');
  const geo = mergeVertices(raw, 0.4); // welded, so the bevel shades as one round edge
  raw.dispose();
  geo.computeVertexNormals();
  geo.scale(k, k, k);
  geo.center();
  return geo;
}

/** The chapter's glass: one glyph, or two in one mesh with a morph target that moves them apart. */
function build(c: Chapter) {
  const parts = c.marks.map((ch) => glyph(ch, c.h));
  if (parts.length === 1) return parts[0];
  const gap = c.gap ?? 3, open = c.open ?? 3;
  parts[0].translate(-gap, 0, 0);
  parts[1].translate(gap, 0, 0);
  const geo = mergeGeometries(parts)!;
  const apart = geo.attributes.position.clone();
  const left = parts[0].attributes.position.count;
  for (let i = 0; i < apart.count; i++) apart.setX(i, apart.getX(i) + (i < left ? -open : open));
  geo.morphAttributes.position = [apart];
  parts.forEach((p) => p.dispose());
  return geo;
}

const TAN = Math.tan(THREE.MathUtils.degToRad(25)); // half the base camera's field of view; 25 is the rig's distance
/** How large the mark is on this stage, the word's size, and where both sit. The full stop is set after its word, as in a sentence. */
function layout(c: Chapter, aspect: number) {
  const pair = c.marks.length > 1;
  const k = clamp(aspect / (pair ? SCENE.fitPair : SCENE.fitMark), pair ? SCENE.minPair : SCENE.minMark, 1);
  const em = c.em + SCENE.tracking * (c.word.length - 1);
  let fontSize = Math.min(SCENE.wordSize, (2 * (25 - SCENE.wordZ) * TAN * aspect * SCENE.fit) / em);
  if (!c.rests) return { k, fontSize, wordX: 0, markX: c.at[0] * k };
  const near = 25 / (25 - SCENE.wordZ); // the word is further away, so it reads smaller than its size
  const half = 25 * TAN * aspect * SCENE.fit, r = (c.h / 2 + SCENE.glass.bevel) * k, gap = 0.7 * k;
  const room = 2 * half - gap - 2 * r;
  if (fontSize * em * near > room) fontSize = room / (em * near);
  const w = fontSize * em * near;
  const shift = Math.max(0, w / 2 + gap + 2 * r - half);
  return { k, fontSize, wordX: -shift / near, markX: w / 2 + gap + r - shift };
}

function Glass({ c, live, phone }: { c: Chapter; live: Live; phone: boolean }) {
  const mesh = useRef<THREE.Mesh>(null!);
  const hold = useRef<THREE.Group>(null!);
  const geo = useMemo(() => build(c), [c]);
  const { size, viewport, gl } = useThree();
  // A narrow stage gets a smaller mark, though still larger against the word than on a wide one. Pairs need more room.
  // The base's two thickness values shrink with it, so the glass bends the word as much as it does at full size.
  const { k, markX: atX } = layout(c, size.width / size.height);
  const s = useRef({ down: false, sx: 0, sy: 0, tx: 0, ty: 0, x: 0, y: 0, vx: 0, vy: 0, open: 0, sink: 0, sunk: false }).current;
  const px = viewport.height / size.height;

  useLayoutEffect(() => { mesh.current.updateMorphTargets(); }, [geo]);
  useEffect(() => () => geo.dispose(), [geo]);
  useEffect(() => {
    const move = (e: PointerEvent) => {
      if (!s.down) return;
      const dx = (e.clientX - s.sx) * px, dy = -(e.clientY - s.sy) * px;
      const len = Math.hypot(dx, dy) || 1, R = SCENE.drag.reach;
      const f = (R * (1 - Math.exp(-len / R))) / len; // gives a short way, then holds
      s.tx = dx * f; s.ty = dy * f;
    };
    const up = () => { if (s.down) { s.down = false; s.tx = s.ty = 0; gl.domElement.style.cursor = 'grab'; } };
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', up);
    window.addEventListener('pointercancel', up);
    return () => { window.removeEventListener('pointermove', move); window.removeEventListener('pointerup', up); window.removeEventListener('pointercancel', up); gl.domElement.style.cursor = ''; };
  }, [s, px, gl]);

  const restY = SCENE.floor + (c.h / 2 + SCENE.glass.bevel) * k + 0.03;
  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05), D = SCENE.drag;
    s.vx += (-D.stiffness * (s.x - s.tx) - D.damping * s.vx) * dt;
    s.vy += (-D.stiffness * (s.y - s.ty) - D.damping * s.vy) * dt;
    s.x += s.vx * dt; s.y += s.vy * dt;
    let y = c.at[1] * k;
    if (c.rests) {
      // The full stop hovers, then sinks slowly and stays down: the only time the glass touches the ground.
      if (live.inView > 0.7) s.sunk = true;
      s.sink = damp(s.sink, s.sunk ? 1 : 0, 0.9, Math.min(delta, 0.1));
      const e = s.sink * s.sink * (3 - 2 * s.sink);
      y = THREE.MathUtils.lerp(y + Math.sin(state.clock.elapsedTime * 0.8) * 0.3 * (1 - e), restY, e);
    }
    hold.current.position.set(atX + s.x, Math.max(y + s.y, c.rests ? restY : -Infinity), 0);
    if (c.open && mesh.current.morphTargetInfluences) {
      s.open = damp(s.open, live.inView > 0.45 ? 1 : 0, 2.2, Math.min(delta, 0.2));
      mesh.current.morphTargetInfluences[0] = s.open;
    }
  });

  const down = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation();
    s.down = true; s.sx = e.nativeEvent.clientX - s.x / px; s.sy = e.nativeEvent.clientY + s.y / px;
    gl.domElement.style.cursor = 'grabbing';
  };
  const body = (
    <mesh
      ref={mesh} geometry={geo} receiveShadow castShadow scale={k}
      onPointerDown={down}
      onPointerOver={() => { if (!s.down) gl.domElement.style.cursor = 'grab'; }}
      onPointerOut={() => { if (!s.down) gl.domElement.style.cursor = ''; }}
    >
      <MeshTransmissionMaterial backside backsideThickness={5 * k} thickness={2 * k} samples={phone ? 4 : 6} resolution={phone ? 512 : undefined} />
    </mesh>
  );
  return <group ref={hold}>{c.rests ? body : <Float floatIntensity={2}>{body}</Float>}</group>;
}

/** The base's Status: one huge flat word behind the glass, cut hard from one chapter's word to the next. */
function Word({ c }: { c: Chapter }) {
  const { size } = useThree();
  const { fontSize, wordX } = layout(c, size.width / size.height);
  return (
    <Text fontSize={fontSize} letterSpacing={SCENE.tracking} font={SCENE.font} color={SCENE.wordColor} position={[wordX, 0, SCENE.wordZ]}>
      {c.word}
    </Text>
  );
}

function Rig() {
  useFrame((state, delta) => {
    easing.damp3(
      state.camera.position,
      [Math.sin(-state.pointer.x) * 5, state.pointer.y * 3.5, 15 + Math.cos(state.pointer.x) * 10],
      0.2,
      delta,
    );
    state.camera.lookAt(0, 0, 0);
  });
  return null;
}

export default function Stage({ chapter, live, phone, running }: { chapter: number; live: Live; phone: boolean; running: boolean }) {
  const c = CHAPTERS[chapter];
  return (
    <Canvas
      shadows={{ type: THREE.PCFShadowMap }}
      camera={{ position: [0, 0, 20], fov: 50 }}
      dpr={[1, 1.6]}
      frameloop={running ? 'always' : 'never'}
      resize={{ scroll: false, debounce: 0 }}
      style={{ touchAction: 'pan-y' }}
    >
      <color attach="background" args={[SCENE.background]} />
      <spotLight position={[20, 20, 10]} intensity={Math.PI} decay={0} penumbra={1} castShadow angle={0.2} />

      <Suspense fallback={null}>
        <Word c={c} />
        <Glass key={c.id} c={c} live={live} phone={phone} />

        <ContactShadows scale={100} position={[0, SCENE.floor, 0]} blur={1} far={100} opacity={0.85} />

        <Environment files={SCENE.hdr}>
          <Lightformer intensity={8} position={[10, 5, 0]} scale={[10, 50, 1]} onUpdate={(self) => self.lookAt(0, 0, 0)} />
        </Environment>

        <EffectComposer>
          <N8AO aoRadius={1} intensity={2} />
          <TiltShift2 blur={0.2} />
        </EffectComposer>
      </Suspense>

      <Rig />
    </Canvas>
  );
}
