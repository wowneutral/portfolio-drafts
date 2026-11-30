// The one canvas: one thermal strip off one roll. The roll, the stock, the strip simulation (the roll that shrinks
// as it empties, the pile that folds at its perforations) and the raking light are Paperlab's own (Noor Mtir,
// Apache-2.0), used through its props. This file only prints his record on the paper and binds the page scroll.
import { useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { still } from '@/lib/utils';
import { PaperLighting, PaperMesh, type PaperConfigInput } from './paperlab/paperlab.js';

export const MONO = '"IBM Plex Mono", ui-monospace, monospace';
export const INK = '#17130f';

/** The strip: Paperlab's receipt-unroll paper (thermal stock, deckled tail) on its toilet-roll strip physics. */
/** `lines` is how many printed lines the strip holds at this size: (2048 - padding) / (8.2 x 2 x 1.32). */
export const ROLL = { width: 1, height: 7.2, chars: 25, lines: 93 };
/** How much paper the whole page pays out, in Paperlab's scroll units (about one unit of paper each on a fresh roll). */
const PAYOUT = 9.5;

/** Paperlab's toilet-roll strip tuning, kept as its author scored it. Only `scroll` is ours: the page. */
const STRIP = { type: 'strip', tightness: 0.65, core: 0.12, tail: 0.9, perforation: 0.6, crease: 0.9, stiffness: 0.4, drag: 0.85, gravity: 1, floor: 0.85, inertia: 0.5 };

function config(text: string, scroll: number): PaperConfigInput {
  return {
    sheet: { width: ROLL.width, height: ROLL.height },
    stock: 'thermal',
    content: { type: 'text', text, font: MONO, size: 8.2, weight: 500, color: INK, padding: 0.035, lineHeight: 1.32, align: 'left' } as PaperConfigInput['content'],
    surface: { deckle: { edges: ['bottom'], roughness: 0.6 } },
    ...(still
      ? { behavior: { type: 'unroll', progress: 0.55, tightness: 0.55, sway: 0.3 } }
      : { physics: { ...STRIP, scroll } }),
    // The strip reads from a three-quarter view: the toilet-roll preset's own 25 degrees.
    scene: { turn: 25 },
  };
}

function Strip({ text }: { text: string }) {
  const [scroll, setScroll] = useState(0);
  const last = useRef(0);
  useFrame(() => {
    if (still) return;
    const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const v = Math.round((window.scrollY / max) * PAYOUT * 100) / 100;
    if (v !== last.current) { last.current = v; setScroll(v); }
  });
  return <PaperMesh {...config(text, scroll)} position={[0, 0.2, 0]} reducedMotion={still} />;
}

export default function Stage({ text, awake, phone }: { text: string; awake: boolean; phone: boolean }) {
  return (
    <Canvas
      shadows="percentage"
      camera={{ position: [0, 0.3, phone ? 3.1 : 3.3], fov: 40 }}
      dpr={[1, 1.6]}
      frameloop={awake ? 'always' : 'never'}
      gl={{ antialias: true, alpha: true }}
      style={{ touchAction: 'pan-y' }}
    >
      <PaperLighting preset="raking" floor={-0.65} scale={8} reducedMotion={still} />
      <Strip text={text} />
    </Canvas>
  );
}
