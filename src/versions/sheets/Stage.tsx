// The one canvas. Every sheet, fold, curl, stock and light here is Paperlab's own (Noor Mtir, Apache-2.0),
// used through its props; this file only decides which sheet is on the ground and feeds it his words.
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import type { Group } from 'three';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { AWARDS, DEBATE, DISLIKES, LINKS, NOW, PERSON, RESEARCH, WORK } from '@/content';
import { gsap, scrollToId } from '@/lib/scroll';
import { clamp, damp, lerp, smooth, still } from '@/lib/utils';
import { getLayout, PaperLighting, PaperMesh, type PaperConfigInput, type PaperHandle } from './paperlab/paperlab.js';
import { PEEL, stage } from './stage';

const BASE = import.meta.env.BASE_URL;
const paper = RESEARCH[0];
const { keywords = [], ladders = [], epigraph = { text: '', source: '' } } = paper;

/* ───────────── The constants block: restage a variation here ───────────── */
export const SERIF = '"Newsreader Variable", Georgia, serif';
export const SANS = '"Hanken Grotesk Variable", system-ui, sans-serif';
export const INK = '#151412';
export const ACCENT = '#c8321e';

export const SCENE = {
  // Paperlab's own single-sheet camera, rig, floor and shadow footprint, as <Paper> ships them.
  camera: { position: [0, 0.35, 2.4] as [number, number, number], fov: 40 },
  lighting: 'studio',
  floor: -1.05,
  shadowScale: 8,
  dpr: [1, 1.6] as [number, number],
  /** Share of the stage a scene may fill, across and down. */
  fill: [0.9, 0.82],
  /** How far the ground leans toward the pointer, radians. */
  lean: 0.045,
  /** Where the reading line sits in the window: desktop, phone (below the band). */
  read: [0.5, 0.66],
  /** The footprint each scene is fitted to, in Paperlab's world units. */
  box: {
    name: [1.62, 1.12], debate: [1.74, 2.04], research: [1.14, 1.52], wess: [1.36, 1.04], work: [1.86, 1.36],
    today: [1.12, 1.5], github: [1.14, 1.84], now: [1.36, 1.04], record: [1.66, 1.14], off: [1.3, 1.5], contact: [1.86, 1.36],
  } as Record<string, [number, number]>,
};

/* The sheets. Sizes, stocks and behaviour values start from Paperlab's presets (hero-peel, page-flip,
   letter-fold, receipt-unroll, settled-sheet, crumpled-note, photo-print); only the printing is his. */
const NAME: PaperConfigInput = {
  sheet: { width: 1.5, height: 1 },
  stock: 'printer',
  content: {
    type: 'card', title: 'Portfolio', body: PERSON.name, note: PERSON.home, font: SERIF, size: 144, color: INK, align: 'left', padding: 0.1,
    back: { type: 'text', text: PERSON.aside, font: SERIF, size: 46, color: INK, padding: 0.12, valign: 'center' },
  },
  behavior: { type: 'peel', progress: PEEL.rest, corner: 'bottom-right', radius: PEEL.radius },
};

// The reverse of the name sheet. Paperlab shades a sheet's underside darker (it is meant to be glimpsed under a curl),
// so once the sheet has turned edge-on the reverse is shown as a lit face of its own.
const NAME_BACK: PaperConfigInput = {
  sheet: { width: 1.5, height: 1 },
  stock: 'printer',
  content: { type: 'text', text: PERSON.aside, font: SERIF, size: 68, color: INK, padding: 0.12, valign: 'center', lineHeight: 1.22 },
  behavior: { type: 'peel', progress: PEEL.rest, corner: 'bottom-left', radius: PEEL.radius },
};

const WINS: PaperConfigInput[] = DEBATE.wins.map((w) => ({
  sheet: { width: 1.5, height: 0.9 },
  stock: 'printer',
  content: { type: 'card', title: w.where, body: w.title, note: `${w.event}, ${w.when}`, font: SERIF, size: 136, color: ACCENT, align: 'left', padding: 0.1 },
  physics: 'taped',
}));

const page = (content: Record<string, unknown>): PaperConfigInput => ({
  sheet: { width: 1, height: 1.4 },
  stock: 'printer',
  content: { type: 'text', font: SERIF, color: INK, padding: 0.11, ...content } as PaperConfigInput['content'],
  behavior: { type: 'flip', progress: 0, spine: 'left', radius: 0.3 },
});
const PAGES: PaperConfigInput[] = [
  page({ type: 'card', title: paper.status, body: paper.title, note: PERSON.name, size: 58, align: 'left' }),
  page({ text: `Abstract\n\n${paper.abstract}`, size: 38 }),
  page({ text: `Keywords\n\n${keywords.join('\n')}`, size: 46 }),
  page({ text: ladders.map((l) => `${l.when}\n${l.who}\n${l.where}`).join('\n\n'), size: 34 }),
  page({ text: `${epigraph.text}\n\n${epigraph.source}`, size: 50, valign: 'center' }),
];

const WESS: PaperConfigInput = {
  sheet: { width: 1.2, height: 0.9 },
  stock: 'newsprint',
  content: { type: 'card', title: RESEARCH[1].status, body: RESEARCH[1].short, note: 'Translation and commentary', font: SERIF, size: 84, align: 'left' },
  behavior: { type: 'settle', relax: 0.6, lift: 0.5, slack: 0.45 },
  surface: { grain: 0.2 },
};

// Gloss prints: Paperlab's photo-print with his screenshots, heaped with Paperlab's own pile layout.
const PRINTS: PaperConfigInput[] = WORK.map((w) => ({
  sheet: { width: 1.5, height: 0.84 },
  stock: 'photo-gloss',
  content: { type: 'image', src: BASE + w.img, fit: 'cover', alt: w.name },
  deformers: [{ type: 'bend', options: { curvature: 0.35, angle: 0 } }],
  surface: { grain: 0 },
}));
const pile = getLayout('pile');
const heap = (n: number, options: Record<string, unknown>, sheet: { width: number; height: number }) =>
  Array.from({ length: n }, (_, i) => pile.pose(i, n, { ...pile.defaults, ...options }, 0, sheet));
const PRINT_HEAP = heap(PRINTS.length, { scatter: 0.2, turn: 16 }, { width: 1.5, height: 0.84 });

const NOWSHEET: PaperConfigInput = {
  sheet: { width: 1.2, height: 0.9 },
  stock: 'kraft',
  content: { type: 'card', title: 'Now', body: NOW.reading.title, note: NOW.club.title, font: SERIF, size: 84, align: 'left' },
  behavior: { type: 'settle', relax: 0.6, lift: 0.5, slack: 0.45, corner: 'top-right' },
};

const CERTS: PaperConfigInput[] = AWARDS.map((a) => ({
  sheet: { width: 0.72, height: 1.018 },
  stock: 'photo-gloss',
  content: { type: 'image', src: BASE + a.img, fit: 'cover', alt: `${a.site}: ${a.note}` },
  deformers: [{ type: 'bend', options: { curvature: 0.35, angle: 0 } }],
  surface: { grain: 0 },
}));

const CRUMPLED: PaperConfigInput = {
  sheet: { width: 1.1, height: 1.4 },
  stock: 'printer',
  content: { type: 'text', text: DISLIKES[1], font: SERIF, size: 74, color: INK, align: 'center', valign: 'center', padding: 0.14, lineHeight: 1.2 },
  behavior: { type: 'crumple', progress: 0.24, coarseness: 0.4, ball: 0.55 },
  surface: { grain: 0.5, aging: 0.18 },
};

// The closing pile: the stocks used on the way down, squared up, the contact card on top.
const LEAVES = (['printer', 'printer', 'newsprint', 'printer', 'photo-gloss', 'kraft', 'thermal', 'printer'] as const).map<PaperConfigInput>((stock) => ({
  sheet: { width: 1.5, height: 1 }, stock, content: { type: 'blank' },
}));
const CONTACT: PaperConfigInput = {
  sheet: { width: 1.5, height: 1 },
  stock: 'printer',
  content: { type: 'card', title: 'Contact', body: LINKS[0].value, note: LINKS[2].value, font: SERIF, size: 96, color: INK, align: 'left', padding: 0.1 },
  behavior: { type: 'settle', relax: 0.6, lift: 0.5, slack: 0.45 },
};
const STACK = [...LEAVES, CONTACT];
const STACK_HEAP = heap(STACK.length, { scatter: 0.1, turn: 9, lift: 0.014 }, { width: 1.5, height: 1 });

/* ───────────── Scenes ───────────── */

/** Push a behaviour's progress into a sheet only when it has moved. */
function useProgress(get: (dt: number) => number) {
  const ref = useRef<PaperHandle>(null);
  const last = useRef(-1);
  useFrame((_, dt) => {
    const v = get(Math.min(dt, 0.05));
    if (Math.abs(v - last.current) < 0.0004 || !ref.current) return;
    last.current = v;
    ref.current.set('progress', v);
  });
  return ref;
}

function NameScene() {
  const cur = useRef(still ? stage.peel : 0.04);
  const front = useProgress((dt) => {
    const want = Math.min(0.97, stage.peel + (stage.over ? 0.05 : 0));
    return (cur.current = still ? want : damp(cur.current, want, 7, dt));
  });
  const back = useProgress(() => cur.current);
  // Turning over: the sheet swings round its upright axis; past edge-on it is the reverse that faces the light.
  const g = useRef<Group>(null);
  const f = useRef<Group>(null);
  const b = useRef<Group>(null);
  const a = useRef(stage.turned ? Math.PI : 0);
  useFrame((_, dt) => {
    const to = stage.turned ? Math.PI : 0;
    a.current = still ? to : damp(a.current, to, 5, Math.min(dt, 0.05));
    const over = a.current > Math.PI / 2;
    if (g.current) g.current.rotation.y = over ? a.current - Math.PI : a.current;
    if (f.current) f.current.visible = !over;
    if (b.current) b.current.visible = over;
  });
  return (
    <group ref={g}>
      <group ref={f}>
        <PaperMesh ref={front} {...NAME} rotation={[0, 0, -0.05]} reducedMotion={still} />
      </group>
      <group ref={b} visible={false}>
        <PaperMesh ref={back} {...NAME_BACK} rotation={[0, 0, 0.05]} reducedMotion={still} />
      </group>
    </group>
  );
}

function DebateScene() {
  return (
    <>
      <PaperMesh {...WINS[0]} position={[-0.08, 0.5, 0]} rotation={[0, 0, 0.028]} reducedMotion={still} />
      <PaperMesh {...WINS[1]} position={[0.08, -0.5, 0.02]} rotation={[0, 0, -0.022]} reducedMotion={still} />
    </>
  );
}

/** One page of the paper. Scroll curls it over from its free edge (Paperlab's flip) and lifts it off the stack. */
function Leaf({ i, config }: { i: number; config: PaperConfigInput }) {
  const g = useRef<Group>(null);
  const cur = useRef(0);
  const turns = PAGES.length - 1;
  const ref = useProgress((dt) => {
    const want = still || i === turns ? 0 : clamp(clamp((stage.p - 0.05) / 0.8) * turns - i);
    cur.current = damp(cur.current, want, 8, dt);
    const t = cur.current;
    const away = smooth(clamp((t - 0.3) / 0.7));
    if (g.current) {
      g.current.position.set(-away * 0.4, away * 2.4, -i * 0.01 + Math.min(t * 4, 1) * 0.2);
      g.current.rotation.z = away * 0.24;
    }
    return smooth(clamp(t / 0.6)) * 0.62;
  });
  return (
    <group ref={g} position={[0, 0, -i * 0.01]}>
      <PaperMesh ref={ref} {...config} rotation={[0, 0, (i % 2 ? 1 : -1) * 0.008 * i]} reducedMotion={still} />
    </group>
  );
}
function ResearchScene() {
  return <>{PAGES.map((config, i) => <Leaf key={i} i={i} config={config} />)}</>;
}

type Pose = { x: number; y: number; z: number; r: number; s: number };
/** Move a loose sheet to a pose: at once the first time or with reduced motion, otherwise with some weight. */
function settle(g: Group, to: Pose, now: boolean, delay = 0) {
  if (now) { g.position.set(to.x, to.y, to.z); g.rotation.z = to.r; g.scale.setScalar(to.s); return; }
  gsap.to(g.position, { x: to.x, y: to.y, z: to.z, duration: 0.85, delay, ease: 'power3.out', overwrite: true });
  gsap.to(g.rotation, { z: to.r, duration: 1, delay, ease: 'power3.out', overwrite: true });
  gsap.to(g.scale, { x: to.s, y: to.s, z: to.s, duration: 0.85, delay, ease: 'power3.out', overwrite: true });
}

/** The eight prints in a heap. The one whose project is being read comes forward. */
function WorkScene({ phone }: { phone: boolean }) {
  const [pick, setPick] = useState(0);
  const groups = useRef<(Group | null)[]>([]);
  const seen = useRef(0);
  const first = useRef(true);
  useFrame(() => {
    const line = window.scrollY + window.innerHeight * SCENE.read[phone ? 1 : 0];
    let i = 0;
    stage.works.forEach((w, k) => { if (line >= w.top) i = k; });
    if (i !== seen.current) { seen.current = i; setPick(i); }
  });
  useLayoutEffect(() => {
    const n = PRINTS.length;
    groups.current.forEach((g, i) => {
      if (!g) return;
      const p = PRINT_HEAP[i];
      const rank = (i - pick + n) % n;
      settle(g, i === pick
        ? { x: 0, y: -0.2, z: 0.24, r: (i % 2 ? 1 : -1) * 0.018, s: 1 }
        : { x: p.position[0] * 1.5, y: 0.3 + p.position[1] * 0.6, z: -rank * 0.016, r: p.rotation[2], s: 0.84 }, still || first.current);
    });
    first.current = false;
  }, [pick]);
  useEffect(() => () => { groups.current.forEach((g) => g && gsap.killTweensOf([g.position, g.rotation, g.scale])); }, []);
  return (
    <>
      {PRINTS.map((config, i) => (
        <group
          key={i}
          ref={(g) => { groups.current[i] = g; }}
          onClick={(e) => { e.stopPropagation(); scrollToId(`work-${WORK[i].slug}`, -window.innerHeight * (phone ? 0.5 : 0.3)); }}
        >
          <PaperMesh {...config} reducedMotion={still} />
        </group>
      ))}
    </>
  );
}

function TodayScene({ text }: { text: string }) {
  const config = useMemo<PaperConfigInput>(() => ({
    sheet: { width: 1, height: 1.4 },
    stock: 'printer',
    content: { type: 'text', text, font: SERIF, size: 40, color: INK, padding: 0.11 },
    behavior: { type: 'letter-fold', progress: 0.06, crease: 0.3 },
    // Paperlab's letter-fold creases: a letter that has been folded before.
    memory: { creases: [{ angle: 270, offset: 1.4 / 6, depth: 13 }, { angle: 90, offset: 1.4 / 6, depth: 11 }] },
  }), [text]);
  const cur = useRef(still ? 0.06 : 0.9);
  const ref = useProgress((dt) => {
    if (still) return 0.06;
    const open = smooth(clamp(stage.p / 0.22));
    const want = Math.max(lerp(0.9, 0.05, open), stage.refold.v * 0.9);
    return (cur.current = damp(cur.current, want, 6, dt));
  });
  return <PaperMesh ref={ref} {...config} rotation={[0, 0, 0.02]} reducedMotion={still} />;
}

function GithubScene({ text }: { text: string }) {
  const config = useMemo<PaperConfigInput>(() => ({
    sheet: { width: 1, height: 1.7 },
    stock: 'thermal',
    content: { type: 'text', text, font: SANS, size: 32, color: INK, padding: 0.1, lineHeight: 1.5 },
    behavior: { type: 'unroll', progress: 0.78, tightness: 0.55, sway: 0.3 },
    surface: { deckle: { edges: ['bottom'], roughness: 0.6 } },
  }), [text]);
  const cur = useRef(still ? 0.78 : 0.2);
  const ref = useProgress((dt) => (still ? 0.78 : (cur.current = damp(cur.current, lerp(0.3, 0.84, smooth(clamp(stage.p / 0.85))), 6, dt))));
  return <PaperMesh ref={ref} {...config} reducedMotion={still} />;
}

function RecordScene() {
  return (
    <>
      <PaperMesh {...CERTS[0]} position={[-0.42, 0.02, 0]} rotation={[0, 0, 0.035]} reducedMotion={still} />
      <PaperMesh {...CERTS[1]} position={[0.42, -0.02, 0.02]} rotation={[0, 0, -0.03]} reducedMotion={still} />
    </>
  );
}

function OffScene() {
  const cur = useRef(still ? 0.24 : 0.7);
  const ref = useProgress((dt) => (still ? 0.24 : (cur.current = damp(cur.current, lerp(0.7, 0.14, smooth(clamp(stage.p / 0.55))), 5, dt))));
  return <PaperMesh ref={ref} {...CRUMPLED} reducedMotion={still} />;
}

/** The closing moment: the sheets drop back onto the ground one by one and square up, the contact card last. */
function ContactScene() {
  const groups = useRef<(Group | null)[]>([]);
  useLayoutEffect(() => {
    const all = groups.current;
    all.forEach((g, i) => {
      if (!g) return;
      const p = STACK_HEAP[i];
      // The card rides clear of the pile: its settled corner dips, and it must not cut into the sheet below.
      const to = { x: p.position[0], y: p.position[1], z: p.position[2] + (i === all.length - 1 ? 0.16 : 0), r: p.rotation[2], s: 1 };
      if (!still) { g.position.set(to.x + (i % 2 ? 0.5 : -0.5), 2.6, to.z + 0.3); g.rotation.z = to.r + (i % 2 ? 0.5 : -0.5); }
      settle(g, to, still, 0.15 + i * 0.11);
    });
    return () => { all.forEach((g) => g && gsap.killTweensOf([g.position, g.rotation, g.scale])); };
  }, []);
  return (
    <>
      {STACK.map((config, i) => (
        <group key={i} ref={(g) => { groups.current[i] = g; }}>
          <PaperMesh {...config} reducedMotion={still} />
        </group>
      ))}
    </>
  );
}

function Sheets({ id, phone, letter, slip }: { id: string; phone: boolean; letter: string; slip: string }) {
  switch (id) {
    case 'debate': return <DebateScene />;
    case 'research': return <ResearchScene />;
    case 'wess': return <PaperMesh {...WESS} rotation={[0, 0, 0.03]} reducedMotion={still} />;
    case 'work': return <WorkScene phone={phone} />;
    case 'today': return <TodayScene text={letter} />;
    case 'github': return <GithubScene text={slip} />;
    case 'now': return <PaperMesh {...NOWSHEET} rotation={[0, 0, -0.03]} reducedMotion={still} />;
    case 'record': return <RecordScene />;
    case 'off': return <OffScene />;
    case 'contact': return <ContactScene />;
    default: return <NameScene />;
  }
}

/* ───────────── Staging: which scene is on the ground ───────────── */

type Shown = { id: string; k: number; dir: number };

/** One scene, fitted to the stage. It is dealt in from the side the page came from and slides off the other way. */
function Deal({ dir, out, box, children }: { dir: number; out: number; box: [number, number]; children: React.ReactNode }) {
  const g = useRef<Group>(null);
  const { viewport } = useThree();
  const scale = Math.min((viewport.width * SCENE.fill[0]) / box[0], (viewport.height * SCENE.fill[1]) / box[1]);
  const travel = viewport.height * 1.25;
  useLayoutEffect(() => {
    const o = g.current;
    if (still || !o) return;
    o.position.y = -dir * travel;
    o.rotation.z = dir * 0.1;
    const a = gsap.to(o.position, { y: 0, duration: 0.95, ease: 'power3.out' });
    const b = gsap.to(o.rotation, { z: 0, duration: 1.15, ease: 'power3.out' });
    return () => { a.kill(); b.kill(); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  useEffect(() => {
    if (!out || still || !g.current) return;
    const a = gsap.to(g.current.position, { y: out * travel, duration: 0.5, ease: 'power2.in', overwrite: true });
    return () => { a.kill(); };
  }, [out, travel]);
  return <group ref={g} scale={scale}>{children}</group>;
}

function Ground({ phone, letter, slip }: { phone: boolean; letter: string; slip: string }) {
  const [cur, setCur] = useState<Shown>({ id: stage.scene, k: 0, dir: -1 });
  const [old, setOld] = useState<Shown | null>(null);
  const curRef = useRef(cur);
  const timer = useRef(0);
  const lean = useRef<Group>(null);
  const canvas = useThree((t) => t.gl.domElement);
  const read = SCENE.read[phone ? 1 : 0];

  useFrame((_, dt) => {
    const marks = stage.marks;
    if (marks.length) {
      const line = window.scrollY + window.innerHeight * read;
      let at = 0;
      for (let i = 0; i < marks.length; i++) if (line >= marks[i].top) at = i;
      const hit = marks[at];
      stage.p = clamp((line - hit.top) / Math.max(1, hit.h));
      if (hit.id !== curRef.current.id) {
        const was = marks.findIndex((m) => m.id === curRef.current.id);
        const next = { id: hit.id, k: curRef.current.k + 1, dir: at >= was ? 1 : -1 };
        stage.scene = hit.id;
        canvas.dataset.scene = hit.id;
        window.clearTimeout(timer.current);
        setOld(still ? null : { ...curRef.current, dir: next.dir });
        curRef.current = next;
        setCur(next);
        if (!still) timer.current = window.setTimeout(() => setOld(null), 540);
      }
    }
    const g = lean.current;
    if (g && !still) {
      g.rotation.y = damp(g.rotation.y, stage.mx * SCENE.lean, 4, dt);
      g.rotation.x = damp(g.rotation.x, -stage.my * SCENE.lean * 0.7, 4, dt);
    }
  });
  useEffect(() => () => window.clearTimeout(timer.current), []);

  const boxOf = (id: string) => SCENE.box[id] ?? SCENE.box.name;
  return (
    <group ref={lean}>
      {old && (
        <Deal key={old.k} dir={old.dir} out={old.dir} box={boxOf(old.id)}>
          <Sheets id={old.id} phone={phone} letter={letter} slip={slip} />
        </Deal>
      )}
      <Deal key={cur.k} dir={cur.dir} out={0} box={boxOf(cur.id)}>
        <Sheets id={cur.id} phone={phone} letter={letter} slip={slip} />
      </Deal>
    </group>
  );
}

export default function Stage({ phone, letter, slip, awake }: { phone: boolean; letter: string; slip: string; awake: boolean }) {
  return (
    <Canvas
      shadows="percentage"
      camera={SCENE.camera}
      dpr={SCENE.dpr}
      frameloop={awake ? 'always' : 'never'}
      gl={{ antialias: true, alpha: true }}
      style={{ touchAction: 'pan-y' }}
    >
      <PaperLighting preset={SCENE.lighting} floor={SCENE.floor} scale={SCENE.shadowScale} reducedMotion={still} />
      <Ground phone={phone} letter={letter} slip={slip} />
    </Canvas>
  );
}
