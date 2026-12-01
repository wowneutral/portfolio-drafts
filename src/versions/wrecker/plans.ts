// Layouts after liabru/matter-js examples/wreckingBall.js (MIT): Composites.stack lays 40 unit blocks with no gaps, five wide, standing on the floor.
// The wall spells a phrase from his dislikes, cut from content.ts.
import Matter from 'matter-js';
import { DISLIKES } from '@/content';
import { WRECK, type Box, type Piece, type Plan } from './Wreck';

const { Bodies, Composites } = Matter;

// "being told to keep it short" -> KEEP / IT / SHORT
const PHRASE = DISLIKES[3].toUpperCase().split(' ').slice(-3);
const COLS = 5;

const B = WRECK.block;
export const STAGE = {
  desk: { wide: 560, tall: 300, under: 22, edge: 56, ball: { w: 150, h: 52 }, swing: 52, into: 12 },
  phone: { wide: 330, under: 16, edge: 10, ball: { w: 104, h: 38 }, swing: 20, into: 10 },
};
const rad = (d: number) => (d * Math.PI) / 180;

const lay = (right: number, ground: number): Piece[] => {
  const rows = PHRASE.length;
  const stack = Composites.stack(right - COLS * B, ground - rows * B, COLS, rows, 0, 0, (x: number, y: number) => Bodies.rectangle(x, y, B, B));
  return stack.bodies.map((b, i) => ({ id: 'l' + i, x: b.position.x, y: b.position.y, ch: PHRASE[Math.floor(i / COLS)][i % COLS] ?? '' }));
};

/** First screen: the wall on the floor at the right, the name hung from the top edge, pulled back to the left and held. */
export const heroPlan = (b: Box): Plan => {
  const k = b.phone ? STAGE.phone : STAGE.desk;
  const s = b.phone ? b.w / STAGE.phone.wide : Math.min(b.h / STAGE.desk.tall, b.w / STAGE.desk.wide);
  const W = b.w / s, H = b.h / s, ground = H - k.under;
  const right = W - k.edge;
  const left = right - COLS * B;
  // At rest the name hangs just inside the wall's first column, so it meets the wall at the bottom of its swing, at full speed.
  const anchor = { x: left + k.into, y: 0 };
  const len = ground - B * 1.5;
  const start = { x: anchor.x - len * Math.sin(rad(k.swing)), y: anchor.y + len * Math.cos(rad(k.swing)) };
  return { s, W, H, ground, right, anchor, ball: k.ball, start, pieces: lay(right, ground) };
};

/** Record: a pendulum alone in its lane, beside the wall of honours. It touches nothing. */
export const lanePlan = (b: Box): Plan => {
  const s = b.phone ? 0.8 : 1;
  const W = b.w / s, H = b.h / s;
  const ball = b.phone ? STAGE.phone.ball : STAGE.desk.ball;
  const anchor = { x: W / 2, y: 0 };
  const len = H - ball.h - 12;
  const reach = Math.max(0, W / 2 - ball.w / 2 - 6);
  const a = Math.asin(Math.min(0.95, reach / len));
  return { s, W, H, ground: H + 100, right: W, anchor, ball, start: { x: anchor.x - len * Math.sin(a), y: len * Math.cos(a) }, pieces: [] };
};

/** The ending: the name hangs still, the letters lie on the floor. */
export const lastPlan = (b: Box): Plan => {
  const p = heroPlan(b);
  const ax = b.phone ? p.W * 0.32 : p.W * 0.3;
  const len = p.ground - B * 3.6;
  return { ...p, anchor: { x: ax, y: 0 }, start: { x: ax, y: len } };
};
