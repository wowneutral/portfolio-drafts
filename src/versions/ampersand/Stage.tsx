// Draft 127, The ampersand. Glass scene after pmndrs/examples "router-transitions" (MIT): its canvas, spotlight, thick MeshTransmissionMaterial, one flat word, Float, ContactShadows, Lightformer, N8AO, TiltShift2 and pointer rig are kept as written. The knot, torus and bomb became one ampersand extruded from Anton's outline; the routes became bands.
import * as THREE from 'three';
import { Suspense, useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame, useThree, type ThreeEvent } from '@react-three/fiber';
import { Float, Lightformer, Text, ContactShadows, Environment, MeshTransmissionMaterial } from '@react-three/drei';
import { EffectComposer, N8AO, TiltShift2 } from '@react-three/postprocessing';
import { easing } from 'maath';
import { mergeVertices } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { SVGLoader } from 'three/examples/jsm/loaders/SVGLoader.js';
import { clamp, damp } from '@/lib/utils';
import OUTLINES from './glyphs.json';
import { CHAPTERS, type Chapter } from './plan';

const BASE = import.meta.env.BASE_URL;

// Everything a variation would restage. The light, material and effect values further down are the base's own.
export const SCENE = {
  background: '#f4c20d',
  wordColor: '#0d0d0d',
  font: BASE + 'ampersand/anton.woff',
  hdr: BASE + 'comma/monochrome_studio_02_1k.hdr',
  wordSize: 14, // the base's fontSize; smaller only when the word would not fit
  pairSize: 6, // the ending: his two names, set small
  wordZ: -10,
  tracking: 0,
  fit: 0.94, // share of the stage width the word may take: wall to wall
  fitMark: 1.2, // stage aspect at which the mark is full size
  minMark: 0.66,
  floor: -7.5, // the base's ContactShadows height
  glass: { depth: 0.26, minDepth: 1.3, maxDepth: 2.4, bevelZ: 0.7, bevel: 0.3 },
  drag: { reach: 3.2, stiffness: 90, damping: 8.5 },
};

export type Live = { inView: number };

/** The Anton ampersand, from its font outline (y down), as shapes with its two counters as holes. */
function shapesOf(d: string) {
  const data = new SVGLoader().parse(`<svg xmlns="http://www.w3.org/2000/svg"><path d="${d}"/></svg>`);
  return data.paths.flatMap((p) => SVGLoader.createShapes(p));
}

/** The glyph, extruded deep with a round bevel, `h` units tall, centred, y up. */
function glyph(h: number) {
  const shapes = shapesOf((OUTLINES as Record<string, string>)['&']);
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
  geo.scale(k, -k, -k); // the outline is y down: turned over about x, which keeps the faces outward
  geo.computeVertexNormals();
  geo.center();
  return geo;
}

const TAN = Math.tan(THREE.MathUtils.degToRad(25)); // half the base camera's field of view; 25 is the rig's distance
const NEAR = 25 / (25 - SCENE.wordZ); // the word is further away, so it reads smaller than its size
/** How large the mark is on this stage, and the word's size. On the ending, how far each name stands from the glass. */
function layout(c: Chapter, aspect: number) {
  const k = clamp(aspect / SCENE.fitMark, SCENE.minMark, 1);
  const half = (25 - SCENE.wordZ) * TAN * aspect * SCENE.fit;
  if (c.pair) {
    const gap = (0.33 * c.h * k + 0.9) / NEAR;
    const fontSize = Math.min(SCENE.pairSize, (half - gap) / Math.max(...c.pairEm!));
    return { k, fontSize, gap };
  }
  return { k, fontSize: Math.min(SCENE.wordSize, (2 * half) / c.em), gap: 0 };
}

function Glass({ c, phone }: { c: Chapter; phone: boolean }) {
  const mesh = useRef<THREE.Mesh>(null!);
  const hold = useRef<THREE.Group>(null!);
  const geo = useMemo(() => glyph(10), []);
  const { size, viewport, gl } = useThree();
  // A narrow stage gets a smaller mark, though still larger against the word than on a wide one.
  // The base's two thickness values shrink with it, so the glass bends the word as much as it does at full size.
  const { k: fit } = layout(c, size.width / size.height);
  const k = (fit * c.h) / 10;
  const s = useRef({ down: false, sx: 0, sy: 0, tx: 0, ty: 0, x: 0, y: 0, vx: 0, vy: 0, k }).current;
  const px = viewport.height / size.height;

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

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05), D = SCENE.drag;
    s.vx += (-D.stiffness * (s.x - s.tx) - D.damping * s.vx) * dt;
    s.vy += (-D.stiffness * (s.y - s.ty) - D.damping * s.vy) * dt;
    s.x += s.vx * dt; s.y += s.vy * dt;
    // The one ampersand eases to each band's size instead of being rebuilt.
    s.k = damp(s.k, k, 4, Math.min(delta, 0.1));
    mesh.current.scale.setScalar(s.k);
    hold.current.position.set(c.at[0] * fit + s.x, c.at[1] * fit + s.y, 0);
  });

  const down = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation();
    s.down = true; s.sx = e.nativeEvent.clientX - s.x / px; s.sy = e.nativeEvent.clientY + s.y / px;
    gl.domElement.style.cursor = 'grabbing';
  };
  return (
    <group ref={hold}>
      <Float floatIntensity={2}>
        <mesh
          ref={mesh} geometry={geo} receiveShadow castShadow scale={k}
          onPointerDown={down}
          onPointerOver={() => { if (!s.down) gl.domElement.style.cursor = 'grab'; }}
          onPointerOut={() => { if (!s.down) gl.domElement.style.cursor = ''; }}
        >
          <MeshTransmissionMaterial backside backsideThickness={5 * k} thickness={2 * k} samples={phone ? 4 : 6} resolution={phone ? 512 : undefined} />
        </mesh>
      </Float>
    </group>
  );
}

/** The base's Status: one huge flat word behind the glass, cut hard from one band's word to the next. */
function Word({ c }: { c: Chapter }) {
  const { size } = useThree();
  const { fontSize, gap } = layout(c, size.width / size.height);
  const t = { fontSize, letterSpacing: SCENE.tracking, font: SCENE.font, color: SCENE.wordColor };
  if (c.pair) {
    return (
      <>
        <Text {...t} anchorX="right" position={[-gap, 0, SCENE.wordZ]}>{c.pair[0]}</Text>
        <Text {...t} anchorX="left" position={[gap, 0, SCENE.wordZ]}>{c.pair[1]}</Text>
      </>
    );
  }
  return <Text {...t} position={[0, 0, SCENE.wordZ]}>{c.word}</Text>;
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

export default function Stage({ chapter, phone, running }: { chapter: number; phone: boolean; running: boolean }) {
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
        <Glass c={c} phone={phone} />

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
