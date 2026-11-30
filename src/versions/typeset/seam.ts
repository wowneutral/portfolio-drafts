// Ported from codrops/SeamTransitions (MIT), js/index.js: the seam object every
// seam reads, and the per-frame measurement of where the hero's edge is and
// how fast the page moves. Re-pointed: it works for any band on the page (not
// only the first screen), reads the app's Lenis scroll instead of
// ScrollSmoother, and its "photograph" is a poster canvas of his own type.
import { gsap } from '@/lib/scroll';

const MARGIN = 32; // px a seam keeps clear of the text either side

export type Seam = {
  el: HTMLElement;
  hero: HTMLElement;
  img: HTMLCanvasElement;
  paper: number[];
  ink: number[];
  travel: number;
  progress: number;
  velocity: number;
  inView: boolean;
  veil: number[];
  photo: { box: () => { x: number; y: number; width: number; height: number } };
  room: { up: () => number; down: () => number };
  onChange: (fn: (s: Seam) => void) => void;
  stop: () => void;
};

const rgb = (hex: string) => gsap.utils.splitColor(hex).map((c: number) => c / 255);

/**
 * `hero` is the poster band, `texts` its type (the seam stays below the
 * lowest), `first` the first text of the page under it (the seam stays above
 * it), `img` the poster drawn to a canvas the size of the hero.
 */
export function createSeam(o: { el: HTMLElement; hero: HTMLElement; texts: () => Element[]; first: () => Element; img: HTMLCanvasElement; paper: string; ink: string }): Seam {
  const listeners: ((s: Seam) => void)[] = [];
  const seam: Seam = {
    el: o.el,
    hero: o.hero,
    img: o.img,
    paper: rgb(o.paper),
    ink: rgb(o.ink),
    travel: 0,
    progress: 0,
    velocity: 0,
    inView: false,
    // A flat poster needs no veil: [top, mid, stop, bottom] all clear.
    veil: [0, 0, 0.5, 0],
    photo: { box: () => ({ x: 0, y: 0, width: o.hero.offsetWidth, height: o.hero.offsetHeight }) },
    room: {
      up: () => {
        const top = o.hero.getBoundingClientRect().top;
        const last = Math.max(...o.texts().map((t) => t.getBoundingClientRect().bottom - top));
        return Math.max(0, o.hero.offsetHeight - last - MARGIN);
      },
      down: () => {
        const next = o.hero.getBoundingClientRect().bottom;
        return Math.max(0, o.first().getBoundingClientRect().top - next - MARGIN);
      },
    },
    onChange(fn) {
      listeners.push(fn);
    },
    stop: () => gsap.ticker.remove(tick),
  };

  // Every frame, from where the page actually is: how far the seam has come,
  // and the page's speed (it eases back to 0 as the page settles), smoothed a
  // little more so a single frame's jolt doesn't count.
  const last = { travel: NaN, velocity: 0, y: scrollY, time: gsap.ticker.time };
  const tick = (time: number) => {
    const y = scrollY;
    const speed = (y - last.y) / Math.max(time - last.time, 1 / 120);
    last.y = y;
    last.time = time;
    seam.velocity += (speed - seam.velocity) * 0.3;
    if (Math.abs(seam.velocity) < 2) seam.velocity = 0;
    seam.travel = innerHeight - o.hero.getBoundingClientRect().bottom;
    seam.progress = gsap.utils.clamp(0, 1, seam.travel / innerHeight);

    const top = o.el.getBoundingClientRect().top;
    seam.inView = top < innerHeight && top + o.el.offsetHeight > 0;
    if (!seam.inView || (seam.travel === last.travel && seam.velocity === last.velocity)) return;
    last.travel = seam.travel;
    last.velocity = seam.velocity;
    listeners.forEach((fn) => fn(seam));
  };
  gsap.ticker.add(tick);
  return seam;
}

/** The poster as the seam samples it: the band's colour, and its type where the page sets it. */
export function drawPoster(canvas: HTMLCanvasElement, hero: HTMLElement, bg: string, fg: string) {
  const w = hero.offsetWidth;
  const h = hero.offsetHeight;
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);
  ctx.fillStyle = fg;
  ctx.textBaseline = 'alphabetic';
  const top = hero.getBoundingClientRect();
  hero.querySelectorAll<HTMLElement>('[data-poster-line]').forEach((line) => {
    const s = getComputedStyle(line);
    const r = line.getBoundingClientRect();
    ctx.font = `${s.fontWeight} ${s.fontSize} ${s.fontFamily}`;
    const words = s.textTransform === 'uppercase' ? (line.textContent ?? '').toUpperCase() : line.textContent ?? '';
    const m = ctx.measureText(words);
    ctx.fillText(words, r.left - top.left, r.top - top.top + (r.height + m.actualBoundingBoxAscent) / 2);
  });
}
