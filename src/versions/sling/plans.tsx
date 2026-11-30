// Stack layouts from liabru/matter-js examples/slingshot.js and stack.js (MIT): Composites.pyramid and Composites.stack place the blocks, as in the examples.
// Each plan says where the example's bodies stand on one band and what each block carries. All of it is his own copy from content.ts.
import Matter from 'matter-js';
import { DEBATE, DISLIKES, WORK } from '@/content';
import type { Box, Piece, Plan } from './Sling';

const { Bodies, Composites } = Matter;

// The one block of numbers a variation changes. World units: the example's pixels, on a stage `tall` units high.
export const STAGE = {
  minWide: 1000, // a desktop stage is never narrower than this many units
  phoneWide: 400, // a phone stage is exactly this wide
  under: 34, // strip under the ground line
  desk: { anchor: { x: 160, up: 125 }, rock: 40 }, // slingshot.js: the anchor stands 125 above the ground, near the left edge
  phone: { anchor: { x: 110 }, rock: 27 },
  // `edge` is the room left between a stack and the right wall: blocks need somewhere to fall.
  // On a phone the hero blocks stand upright, in the example's own proportions, with the word set up the side.
  hero: { tall: 600, edge: 70, phoneEdge: 44, phoneUp: 125, brick: { w: 120, h: 50, pad: 13 }, phoneBrick: { w: 54, h: 140, pad: 9 }, ledge: { up: 160, h: 10 } },
  towers: { tall: 540, edge: 44, phoneEdge: 12, phoneUp: 150, w: 300, phoneW: 232, gap: 30, pad: 14, max: 80, lead: 1.26 },
  wall: { tall: 540, edge: 260, phoneEdge: 40, phoneUp: 150, cols: 2, w: 140, phoneW: 100, bar: 28 },
  last: { tall: 420, edge: 0, phoneEdge: 0, phoneUp: 110, slab: { w: 72, h: 262 }, phoneSlab: { w: 54, h: 176 }, from: 330, phoneX: 185 },
};

const frame = (b: Box, k: { tall: number; edge: number; phoneEdge: number; phoneUp: number }) => {
  const s = b.phone ? b.w / STAGE.phoneWide : Math.min(b.h / k.tall, b.w / STAGE.minWide);
  const W = b.w / s, H = b.h / s, ground = H - STAGE.under;
  return {
    s, W, H, ground,
    anchor: { x: b.phone ? STAGE.phone.anchor.x : STAGE.desk.anchor.x, y: ground - (b.phone ? k.phoneUp : STAGE.desk.anchor.up) },
    r: b.phone ? STAGE.phone.rock : STAGE.desk.rock,
    right: W - (b.phone ? k.phoneEdge : k.edge),
  };
};
const words = (i: number) => DISLIKES[i].toUpperCase().split(' ');

/** First screen: slingshot.js. A pyramid on the ground and a smaller one on a ledge that rests on its top block, one word of his dislikes per block. */
export const heroPlan = (b: Box): Plan => {
  const f = frame(b, STAGE.hero);
  const k = b.phone ? STAGE.hero.phoneBrick : STAGE.hero.brick;
  const brick = (x: number, y: number) => Bodies.rectangle(x, y, k.w, k.h);
  // Read top to bottom: Plato. / Terrible, terrible frameworks / arguments that win on presentation.
  const lower = b.phone ? words(1) : [...words(1), ...words(2)];
  const cols = b.phone ? 3 : 5;
  const p1 = Composites.pyramid(f.right - cols * k.w, f.ground - Math.ceil(cols / 2) * k.h, cols, 10, 0, 0, brick);
  const upper = b.phone ? [] : words(3); // being told / to keep it short
  const top = f.ground - STAGE.hero.ledge.up;
  // The ledge juts out toward the sling, so it is the first thing a flat shot meets.
  const p2 = b.phone ? null : Composites.pyramid(f.right - cols * k.w, top - 2 * k.h, 4, 10, 0, 0, brick);
  const all = [...lower, ...upper];
  const font = b.phone
    ? Math.min(k.w * 0.7, ...all.map((w) => b.fit(w, k.h - k.pad * 2)))
    : Math.min(k.h * 0.6, ...all.map((w) => b.fit(w, k.w - k.pad * 2)));
  const pieces: Piece[] = [...p1.bodies, ...(p2 ? p2.bodies : [])].map((body, i) => ({
    id: 'w' + i, x: body.position.x, y: body.position.y, w: k.w, h: k.h, font, cls: b.phone ? 'sl-word sl-up' : 'sl-word', node: <span>{all[i]}</span>,
  }));
  return {
    ...f, pieces, restack: true,
    ledges: p2 ? [{ x: f.right - (cols - 2) * k.w, y: top + STAGE.hero.ledge.h / 2, w: 4 * k.w, h: STAGE.hero.ledge.h }] : [],
  };
};

/** Debate: the same sling, two towers that are static bodies. One championship each, every line fitted to the tower's width. */
export const towerPlan = (b: Box): Plan => {
  const f = frame(b, STAGE.towers);
  const t = { ...STAGE.towers, w: b.phone ? STAGE.towers.phoneW : STAGE.towers.w };
  const lines = DEBATE.wins.map((w) => [w.title, w.event, w.where, w.when]);
  // One size per row, the smaller of the two, so the towers match block for block.
  const fonts = [0, 1, 2, 3].map((r) => Math.min(...lines.map((l) => b.fit(l[r].toUpperCase(), t.w - t.pad * 2, t.max))));
  const hs = fonts.map((z) => Math.round(z * t.lead));
  const tall = hs.reduce((a, c) => a + c, 0);
  const pieces: Piece[] = [];
  lines.forEach((l, j) => {
    // Side by side on a desk, one on top of the other on a phone.
    const x = b.phone ? f.right - t.w / 2 : f.right - t.w / 2 - (1 - j) * (t.w + t.gap);
    let y = f.ground - (b.phone ? (2 - j) * tall : tall);
    l.forEach((text, r) => {
      pieces.push({ id: `t${j}${r}`, x, y: y + hs[r] / 2, w: t.w, h: hs[r], font: fonts[r], fixed: true, real: true, cls: 'sl-tower', node: text });
      y += hs[r];
    });
  });
  return { ...f, pieces, ledges: [], restack: false };
};

/** Work: stack.js. Eight image cards stacked two wide, with room beside the wall for it to come down. */
export const wallPlan = (b: Box): Plan => {
  const f = frame(b, STAGE.wall);
  const cols = STAGE.wall.cols, rows = WORK.length / cols;
  const w = b.phone ? STAGE.wall.phoneW : STAGE.wall.w, h = Math.round(w * 0.6) + STAGE.wall.bar;
  const stack = Composites.stack(f.right - cols * w, f.ground - rows * h, cols, rows, 0, 0, (x: number, y: number) => Bodies.rectangle(x, y, w, h));
  const font = Math.min(STAGE.wall.bar * 0.62, ...WORK.map((p) => b.fit(p.name.toUpperCase(), w - 18)));
  const pieces: Piece[] = stack.bodies.map((body, i) => ({
    id: WORK[i].slug, x: body.position.x, y: body.position.y, w, h, font, cls: 'sl-card',
    node: (
      <>
        <img src={import.meta.env.BASE_URL + WORK[i].img} alt="" draggable={false} decoding="async" />
        <span>{WORK[i].name}</span>
      </>
    ),
  }));
  return { ...f, pieces, ledges: [], restack: true };
};

/** The ending: one sling, one block left standing. It stays down once it is hit. */
export const lastPlan = (b: Box): Plan => {
  const f = frame(b, STAGE.last);
  const k = b.phone ? STAGE.last.phoneSlab : STAGE.last.slab;
  const x = b.phone ? STAGE.last.phoneX : Math.min(f.anchor.x + STAGE.last.from, f.W - k.h - 60);
  const font = Math.min(k.w * 0.8, b.fit('CONTACT', k.h - 30));
  return {
    ...f, ledges: [], restack: false,
    pieces: [{ id: 'contact', x, y: f.ground - k.h / 2, w: k.w, h: k.h, font, cls: 'sl-slab', node: <span>Contact</span> }],
  };
};
