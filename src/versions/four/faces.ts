// Copied from draft 80 (src/versions/badge), built on React Bits Lanyard (MIT + Commons Clause).
// The printing on the four badges, drawn onto the Lanyard card faces (canvas textures).
// Draft 117 reprints them in Big Shoulders Display and Instrument Sans. Every word comes from content.ts.
import { PERSON } from '@/content';
import type { Painter } from './Lanyard';
import type { Print } from './Badge';

const INK = '#121212';
const CARD = '#f4f2ec';
const SOFT = '#4d4b46';
export const DISPLAY = '"Big Shoulders Display Variable", "Big Shoulders Display", sans-serif';
export const BODY = '"Instrument Sans Variable", "Instrument Sans", sans-serif';
const M = 104; // side margin, in texture px (face is 1280 x 1800)

function fit(ctx: CanvasRenderingContext2D, text: string, max: number, size: number, weight = '800', family = DISPLAY) {
  let s = size;
  ctx.font = `${weight} ${s}px ${family}`;
  while (ctx.measureText(text).width > max && s > 20) {
    s -= 4;
    ctx.font = `${weight} ${s}px ${family}`;
  }
  return s;
}

function wrap(ctx: CanvasRenderingContext2D, text: string, x: number, y: number, max: number, lh: number) {
  const words = text.split(' ');
  let line = '';
  for (const w of words) {
    const test = line ? line + ' ' + w : w;
    if (ctx.measureText(test).width > max && line) {
      ctx.fillText(line, x, y);
      line = w;
      y += lh;
    } else line = test;
  }
  if (line) ctx.fillText(line, x, y);
  return y + lh;
}

function base(ctx: CanvasRenderingContext2D, w: number, h: number) {
  ctx.fillStyle = CARD;
  ctx.fillRect(0, 0, w, h);
  ctx.textBaseline = 'alphabetic';
  ctx.textAlign = 'left';
}

/** Small spaced caps line under the punched slot. */
function head(ctx: CanvasRenderingContext2D, text: string, w: number) {
  ctx.fillStyle = SOFT;
  ctx.font = `600 48px ${BODY}`;
  ctx.letterSpacing = '8px';
  ctx.fillText(text.toUpperCase(), M, 268);
  ctx.letterSpacing = '0px';
  ctx.fillStyle = INK;
  ctx.fillRect(M, 300, w - M * 2, 8);
}

/** Front: the name in tall condensed capitals, the role in a black band across the foot. */
export function frontOf(print: Print): Painter {
  return (ctx, w, h) => {
    base(ctx, w, h);
    head(ctx, print.kicker, w);
    ctx.fillStyle = INK;
    const max = w - M * 2;
    const a = fit(ctx, PERSON.first.toUpperCase(), max, 420);
    ctx.fillText(PERSON.first.toUpperCase(), M - 8, 340 + a * 0.86);
    ctx.font = `800 ${a}px ${DISPLAY}`;
    ctx.fillText(PERSON.last.toUpperCase(), M - 8, 340 + a * 0.86 + a * 0.88);
    const top = h - 520;
    ctx.fillStyle = INK;
    ctx.fillRect(0, top, w, 520);
    ctx.fillStyle = CARD;
    const r = fit(ctx, print.role.toUpperCase(), max, 280);
    ctx.fillText(print.role.toUpperCase(), M - 6, top + 60 + r * 0.86);
    ctx.font = `500 56px ${BODY}`;
    wrap(ctx, print.sub, M, top + 60 + r * 0.86 + 100, max, 68);
  };
}

/** Back: the same print structure as the DOM card, set big. */
export function backOf(print: Print): Painter {
  return (ctx, w, h) => {
    base(ctx, w, h);
    head(ctx, print.back.head, w);
    const max = w - M * 2;
    const n = print.back.lines.length;
    let y = 380;
    print.back.lines.forEach((l, i) => {
      ctx.fillStyle = INK;
      if (l.big) {
        const s = fit(ctx, l.big.toUpperCase(), max, n > 1 ? 250 : 300);
        y += s * 0.86;
        ctx.fillText(l.big.toUpperCase(), M - 6, y);
        y += 40;
      }
      if (l.strong) {
        const s = fit(ctx, l.strong, max, 80, '650', BODY);
        y += s * 1.05;
        ctx.fillText(l.strong, M, y);
        y += 16;
      }
      if (l.text) {
        ctx.fillStyle = SOFT;
        ctx.font = `450 ${n > 1 ? 58 : 66}px ${BODY}`;
        y = wrap(ctx, l.text, M, y + 70, max, n > 1 ? 74 : 88) - 20;
      }
      if (i < n - 1) {
        ctx.fillStyle = INK;
        ctx.fillRect(M, y + 34, max, 5);
        y += 90;
      }
    });
    void h;
  };
}
