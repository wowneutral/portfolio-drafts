// From draft 63 (The bust), itself remixed from pmndrs/examples "the-three-graces" (MIT): black fog, one hard spot that follows the pointer, SoftShadows, a damped turn and a DOM tag pinned by projection.
// Changed: the bust is the Three D Scans herm of Plato on the scanned pedestal in plain stone, the dither pass is gone, the studio map adds reflections, the key swings overhead to rake the chest at Research and then low round his side for the last walls (the base swung its key round him too).
import { Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { SoftShadows, useEnvironment, useGLTF } from '@react-three/drei';
import { easing } from 'maath';
import * as THREE from 'three';
import { scroll } from '@/lib/scroll';
import { BAND, SCENE, sample, stage } from './stage';

const DIR = `${import.meta.env.BASE_URL}herm/`;
const HERM = `${DIR}plato.glb`, PEDESTAL = `${DIR}column03.glb`, LIGHT = `${DIR}studio.hdr`;
const MIN_YAW = 0.36; // never turns back to look straight at the visitor

const FRONT = new THREE.Vector3(), RAKE = new THREE.Vector3(), SIDE = new THREE.Vector3();
const tmp = new THREE.Vector3(), pin = new THREE.Vector3();

const stone = (root: THREE.Object3D, env: THREE.Texture, color?: string) => root.traverse((o) => {
  const m = o as THREE.Mesh;
  if (!m.isMesh) return;
  m.castShadow = true; m.receiveShadow = true;
  const mat = m.material as THREE.MeshStandardMaterial;
  mat.side = THREE.FrontSide;
  mat.envMap = env; mat.envMapIntensity = SCENE.env;
  if (color) mat.color.set(color);
});

function Herm({ tag }: { tag: React.RefObject<HTMLParagraphElement | null> }) {
  const herm = useGLTF(HERM) as unknown as { scene: THREE.Group };
  const pedestal = useGLTF(PEDESTAL) as unknown as { scene: THREE.Group };
  const env = useEnvironment({ files: LIGHT });
  const group = useRef<THREE.Group>(null!);
  const { size, camera } = useThree();

  // The scans are in metres with their feet at y = 0: the pedestal is scaled up, the herm stands on its top.
  const top = useMemo(() => {
    stone(herm.scene, env); stone(pedestal.scene, env, SCENE.pedestalStone);
    herm.scene.removeFromParent(); pedestal.scene.removeFromParent();
    pedestal.scene.scale.setScalar(SCENE.pedestal);
    pedestal.scene.updateMatrixWorld(true);
    const top = new THREE.Box3().setFromObject(pedestal.scene).max.y;
    herm.scene.position.y = top - 0.004;
    return top;
  }, [herm, pedestal, env]);

  useEffect(() => { stage.loaded = true; stage.onLoad?.(); }, []);

  useFrame((_, delta) => {
    const s = sample(scroll.y);
    // A press makes him flinch a little further away, then settle back.
    easing.damp(stage, 'kick', 0, 1.1, delta);
    const near = THREE.MathUtils.clamp(1 - Math.hypot(stage.px, stage.py) / 1.5, 0, 1);
    const yaw = Math.max(MIN_YAW, s.yaw + near * SCENE.near + stage.kick);
    // Damped exactly as the graces were (1.5), only inverted: the pointer pushes him away.
    easing.dampE(group.current.rotation, [0, yaw, 0], 1.5, delta);
    // The tag is real DOM type pinned to the pedestal on the turning axis, so it stays put while the stone turns under it.
    const el = tag.current;
    if (el) {
      pin.set(SCENE.tag.x * SCENE.unit, SCENE.floorY + top * SCENE.tag.y * SCENE.unit, 0.2 * SCENE.unit).project(camera);
      el.style.transform = `translate3d(${(((pin.x + 1) / 2) * size.width).toFixed(1)}px,${(((1 - pin.y) / 2) * size.height).toFixed(1)}px,0)`;
    }
  });

  return (
    <group ref={group} position-y={SCENE.floorY} scale={SCENE.unit}>
      <primitive object={pedestal.scene} />
      <primitive object={herm.scene} />
    </group>
  );
}

function Lights() {
  const light = useRef<THREE.SpotLight>(null!);
  useFrame((_, delta) => {
    const l = sample(scroll.y).light;
    FRONT.set(SCENE.key.x + stage.px * SCENE.key.sway, SCENE.key.y + stage.py, SCENE.key.z);
    RAKE.set(SCENE.rake.x, SCENE.rake.y, SCENE.rake.z); SIDE.set(SCENE.side.x, SCENE.side.y, SCENE.side.z);
    // Three positions, as in the base: front, overhead, then round to the side for the last walls.
    const m = THREE.MathUtils.clamp(l - 1, 0, 1);
    if (l <= 1) tmp.lerpVectors(FRONT, RAKE, l); else tmp.lerpVectors(RAKE, SIDE, m);
    // The key follows the pointer quickly, as in the base (0.2); the swings overhead and round are slower.
    easing.damp3(light.current.position, tmp, l > 0.05 ? 0.6 : 0.2, delta);
    light.current.target.position.set(0, -0.1, 0);
    light.current.target.updateMatrixWorld();
    const angle = l <= 1 ? THREE.MathUtils.lerp(SCENE.cone.angle, SCENE.cone.rake, l) : THREE.MathUtils.lerp(SCENE.cone.rake, SCENE.cone.side, m);
    const power = l <= 1 ? THREE.MathUtils.lerp(SCENE.key.intensity, SCENE.rake.intensity, l) : THREE.MathUtils.lerp(SCENE.rake.intensity, SCENE.side.intensity, m);
    easing.damp(light.current, 'angle', angle, 0.8, delta);
    easing.damp(light.current, 'intensity', power, 0.8, delta);
  });
  return (
    <>
      <spotLight ref={light} position={[SCENE.key.x, SCENE.key.y, SCENE.key.z]} angle={SCENE.cone.angle} penumbra={SCENE.cone.penumbra} decay={0} intensity={SCENE.key.intensity} castShadow shadow-mapSize={1024} shadow-bias={-0.0004} shadow-normalBias={0.02} />
      <pointLight position={[6, -2, 4]} intensity={SCENE.fill} decay={0} />
    </>
  );
}

export default function Scene({ tag, paused }: { tag: React.RefObject<HTMLParagraphElement | null>; paused: boolean }) {
  // The camera is chosen when the canvas mounts; crossing the band width (a tablet turned over) mounts it again.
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
      <fog attach="fog" args={[SCENE.bg, 8.5, 13.5]} />
      <SoftShadows size={18} samples={8} focus={0.6} />
      <Lights />
      <Suspense fallback={null}>
        <Herm tag={tag} />
      </Suspense>
      <mesh rotation-x={-Math.PI / 2} position={[0, SCENE.floorY, 0]} receiveShadow>
        <circleGeometry args={[6.5, 96]} />
        {/* Unlit floor is exactly the wall colour, so the room and the page are one black. */}
        <meshStandardMaterial color={SCENE.floor} emissive={SCENE.bg} roughness={1} toneMapped={false} />
      </mesh>
    </Canvas>
  );
}
useGLTF.preload(HERM);
useGLTF.preload(PEDESTAL);
