// From draft 63 (The bust), itself remixed from pmndrs/examples "the-three-graces" (MIT): one statue in an empty room, SoftShadows, a damped turn away from the pointer and a DOM tag pinned by projection.
// Changed for the plaster: his own photoscan of Plato stands on the floor with no pedestal, in daylight from a neutral studio map, in a white room; as About is read he walks out of the left edge of the frame and the tag stays where he stood.
import { Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { SoftShadows, useEnvironment, useGLTF } from '@react-three/drei';
import { easing } from 'maath';
import * as THREE from 'three';
import { scroll } from '@/lib/scroll';
import { BAND, SCENE, sample, stage } from './stage';

const DIR = `${import.meta.env.BASE_URL}plaster/`;
const PLATO = `${DIR}plato.glb`, LIGHT = `${DIR}studio.hdr`;
const MIN_YAW = 0.36; // never turns back to look straight at the visitor

const tmp = new THREE.Vector3(), pin = new THREE.Vector3();

function Plato({ tag }: { tag: React.RefObject<HTMLParagraphElement | null> }) {
  const gltf = useGLTF(PLATO) as unknown as { scene: THREE.Group };
  const env = useEnvironment({ files: LIGHT });
  const group = useRef<THREE.Group>(null!);
  const { size, camera } = useThree();

  // The scan as shipped, its own colour and maps; only scaled so its foot stands on the floor at the right height.
  const scan = useMemo(() => {
    const s = gltf.scene;
    s.traverse((o) => {
      const m = o as THREE.Mesh;
      if (!m.isMesh) return;
      m.castShadow = true; m.receiveShadow = true;
      const mat = m.material as THREE.MeshStandardMaterial;
      mat.envMap = env; mat.envMapIntensity = SCENE.env;
    });
    s.removeFromParent();
    s.position.set(0, 0, 0); s.scale.setScalar(1); s.updateMatrixWorld(true);
    const box = new THREE.Box3().setFromObject(s), c = box.getCenter(new THREE.Vector3());
    const k = SCENE.height / Math.max(1e-6, box.max.y - box.min.y);
    const holder = new THREE.Group();
    s.position.set(-c.x, -box.min.y, -c.z);
    holder.add(s); holder.scale.setScalar(k);
    return holder;
  }, [gltf, env]);

  useEffect(() => { stage.loaded = true; stage.onLoad?.(); }, []);

  useFrame((_, delta) => {
    const s = sample(scroll.y);
    easing.damp(stage, 'kick', 0, 1.1, delta);
    const near = THREE.MathUtils.clamp(1 - Math.hypot(stage.px, stage.py) / 1.5, 0, 1);
    const yaw = Math.max(MIN_YAW, s.yaw + near * SCENE.near + stage.kick);
    // Damped as the graces were (1.5), inverted: the pointer pushes him away, toward the left edge.
    easing.dampE(group.current.rotation, [0, -yaw, 0], 1.5, delta);
    easing.damp(group.current.position, 'x', -s.x * SCENE.out, 0.9, delta);
    // The tag is real DOM type standing on the floor where he stood: it does not walk off with him.
    const el = tag.current;
    if (el) {
      pin.set(SCENE.tag.x, SCENE.floorY + SCENE.tag.y, SCENE.tag.z).project(camera);
      const r = (el.parentElement as HTMLElement).getBoundingClientRect();
      const x = Math.min(((pin.x + 1) / 2) * size.width, size.width - el.offsetWidth - 16), y = ((1 - pin.y) / 2) * size.height;
      el.style.transform = `translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,0)`;
      // Hidden while the hall of sections covers that part of the room, so it never sits under other type.
      const c = stage.cover?.getBoundingClientRect();
      const sy = r.top + y;
      el.style.visibility = !c || sy + 60 < c.top || sy > c.bottom ? 'visible' : 'hidden';
    }
  });

  return (
    <group ref={group} position-y={SCENE.floorY}>
      <primitive object={scan} />
    </group>
  );
}

function Lights() {
  const light = useRef<THREE.SpotLight>(null!);
  useFrame((_, delta) => {
    tmp.set(SCENE.key.x + stage.px * SCENE.key.sway, SCENE.key.y + stage.py * 0.6, SCENE.key.z);
    // The key follows the pointer as in the base (0.2), slower here: daylight drifts, it does not track.
    easing.damp3(light.current.position, tmp, 0.5, delta);
    light.current.target.position.set(0, SCENE.floorY, 0);
    light.current.target.updateMatrixWorld();
  });
  return (
    <>
      <spotLight ref={light} position={[SCENE.key.x, SCENE.key.y, SCENE.key.z]} angle={SCENE.cone.angle} penumbra={SCENE.cone.penumbra} decay={0} intensity={SCENE.key.intensity} castShadow shadow-mapSize={1024} shadow-bias={-0.0004} shadow-normalBias={0.02} />
      <hemisphereLight args={['#ffffff', '#d8d4cc', SCENE.fill]} />
    </>
  );
}

export default function Scene({ tag, paused }: { tag: React.RefObject<HTMLParagraphElement | null>; paused: boolean }) {
  const [band, setBand] = useState(() => window.matchMedia(BAND).matches);
  useEffect(() => {
    const m = window.matchMedia(BAND), on = () => setBand(m.matches);
    m.addEventListener('change', on);
    return () => m.removeEventListener('change', on);
  }, []);
  const cam = band ? SCENE.bandCamera : SCENE.camera;
  return (
    <Canvas
      key={band ? 'band' : 'pane'}
      dpr={[1, 1.6]}
      frameloop={paused ? 'never' : 'always'}
      shadows={{ type: THREE.PCFShadowMap }}
      gl={{ antialias: true, powerPreference: 'high-performance' }}
      camera={{ position: cam.pos as [number, number, number], fov: SCENE.fov, near: 0.1, far: 40 }}
      onCreated={({ camera }) => camera.lookAt(cam.look[0], cam.look[1], cam.look[2])}
      style={{ touchAction: 'pan-y' }}
    >
      <color attach="background" args={[SCENE.bg]} />
      <SoftShadows size={26} samples={10} focus={0.4} />
      <Lights />
      <Suspense fallback={null}>
        <Plato tag={tag} />
      </Suspense>
      {/* The floor: a flat sheet a step darker than the wall, ending in a straight line where the wall begins. */}
      <mesh rotation-x={-Math.PI / 2} position={[0, SCENE.floorY - 0.002, SCENE.wallZ + 10]}>
        <planeGeometry args={[60, 20]} />
        <meshBasicMaterial color={SCENE.floor} toneMapped={false} />
      </mesh>
      <mesh rotation-x={-Math.PI / 2} position={[0, SCENE.floorY, SCENE.wallZ + 10]} receiveShadow>
        <planeGeometry args={[60, 20]} />
        <shadowMaterial transparent opacity={SCENE.shadow} />
      </mesh>
    </Canvas>
  );
}
useGLTF.preload(PLATO);
