// Physics set-up ported from liabru/matter-js examples/slingshot.js (MIT). Bodies are drawn as DOM, synced to transforms each frame, after danielpetho/fancy components/physics/gravity.tsx (MIT).
// Kept as the example has them: rock density, the elastic (length, damping, stiffness), the mouse constraint stiffness, the release rule, the speed limit and the reload.
// Ours: the world is the example's own 600 unit tall stage scaled to the band; every body is a block of type, a glyph or an image card; the stacks rebuild after a quiet spell.
import { useEffect, useRef, useState, type KeyboardEvent as RKeyboardEvent, type PointerEvent as RPointerEvent, type ReactNode } from 'react';
import Matter from 'matter-js';
import { still } from '@/lib/utils';

const { Engine, Bodies, Body, Composite, Constraint, Events, Sleeping } = Matter;

// slingshot.js, untouched. Units are the example's pixels.
export const SLING = {
  rock: { density: 0.004 },
  rockSides: [8, 7], // the first rock is an octagon, every reload a heptagon
  elastic: { length: 0.01, damping: 0.01, stiffness: 0.05 },
  mouse: { stiffness: 0.2 },
  releaseAt: 20,
  maxSpeed: 45,
  groundDepth: 50,
};
// Ours: how the scene tidies itself.
const TIDY = { quiet: 4000, each: 560, gap: 70, pool: 5, pull: { x: -92, y: 46 }, step: 12, reach: 170 };

export type Piece = {
  id: string;
  x: number; y: number; w: number; h: number; // centre and size, world units
  font?: number; // world units
  fixed?: boolean; // static: it does not fall
  real?: boolean; // real page text (never tumbles), so it is read out
  cls?: string;
  node: ReactNode;
};
export type Plan = {
  s: number; W: number; H: number; // scale and world size
  ground: number; // y of the ground line
  anchor: { x: number; y: number };
  r: number; // rock radius
  ledges: { x: number; y: number; w: number; h: number }[];
  pieces: Piece[];
  restack: boolean;
};
export type Box = { w: number; h: number; phone: boolean; fit: (text: string, width: number, max?: number) => number };

type Live = {
  engine: Matter.Engine;
  bodies: Matter.Body[];
  rock: Matter.Body;
  slot: number;
  spent: { body: Matter.Body; slot: number }[];
  hold: boolean;
  aim: { x: number; y: number } | null;
  drag: { c: Matter.Constraint; id: number; rel: { px: number; py: number; bx: number; by: number } | null; rock: boolean } | null;
  phase: 'run' | 'rebuild';
  t0: number;
  from: { i: number; k: number; x: number; y: number; a: number }[];
  lastStir: number;
  flat: boolean;
  rebuild: (all?: boolean) => void;
};

const tf = (x: number, y: number, a = 0) => `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0) rotate(${a.toFixed(4)}rad)`;

export function Sling({ plan, className = '', sr, label, onFlat, children }: {
  plan: (b: Box) => Plan;
  className?: string;
  sr?: string; // what the tumbling blocks say, for readers who cannot see them
  label: string; // what firing does here, for the aim button
  onFlat?: (flat: boolean) => void;
  children?: ReactNode;
}) {
  const box = useRef<HTMLDivElement>(null);
  const probe = useRef<HTMLSpanElement>(null);
  const els = useRef<(HTMLDivElement | null)[]>([]);
  const qs = useRef<(HTMLSpanElement | null)[]>([]);
  const aimEl = useRef<HTMLButtonElement>(null);
  const lineEl = useRef<HTMLDivElement>(null);
  const live = useRef<Live | null>(null);
  const flatCb = useRef(onFlat);
  flatCb.current = onFlat;
  const [P, setP] = useState<Plan | null>(null);

  // Lay the stage out for this band, again when the band changes size.
  useEffect(() => {
    let alive = true, rt = 0, lw = 0, lh = 0;
    const fit = (text: string, width: number, max = Infinity) => {
      const p = probe.current;
      if (!p) return Math.min(max, width / (text.length * 0.5));
      p.textContent = text;
      const em = p.getBoundingClientRect().width / 100;
      return Math.min(max, width / Math.max(em, 0.1));
    };
    const make = () => {
      const el = box.current;
      if (!el || !alive) return;
      lw = el.clientWidth; lh = el.clientHeight;
      setP(plan({ w: lw, h: lh, phone: lw < 760, fit }));
    };
    const fonts = document.fonts ? document.fonts.load('100px "Sling Anton"').catch(() => null) : Promise.resolve(null);
    fonts.then(make);
    const onResize = () => {
      clearTimeout(rt);
      rt = window.setTimeout(() => {
        const el = box.current;
        if (el && (Math.abs(el.clientWidth - lw) > 24 || Math.abs(el.clientHeight - lh) > 90)) make();
      }, 300);
    };
    window.addEventListener('resize', onResize);
    return () => { alive = false; clearTimeout(rt); window.removeEventListener('resize', onResize); };
  }, [plan]);

  // The engine. Nothing simulates under reduced motion: the start layout is the composition.
  useEffect(() => {
    const root = box.current;
    if (!P || still || !root) return;
    const { s, anchor, r } = P;
    const engine = Engine.create({ enableSleeping: true });
    const world = engine.world;
    const T = 200;
    const fixed = { isStatic: true };
    const rect = root.getBoundingClientRect();
    // Type that sits on the band (the heading block beside the scene) is solid too: a thrown mark bounces off it and never lands on it.
    const solids = [...(root.parentElement ?? root).querySelectorAll<HTMLElement>('[data-solid]')]
      .map((n) => n.getBoundingClientRect())
      .filter((b) => b.bottom > rect.top + 4 && b.top < rect.bottom - 4 && b.width > 0)
      .map((b) => Bodies.rectangle((b.left - rect.left + b.width / 2) / s, (b.top - rect.top + b.height / 2) / s, b.width / s + 16, b.height / s + 16, fixed));
    const bodies = P.pieces.map((p) => Bodies.rectangle(p.x, p.y, p.w, p.h, { isStatic: !!p.fixed }));
    // Rocks pass through each other and through the near left wall, so the mark can be pulled back past the edge of the band.
    const newRock = (sides: number) => Bodies.polygon(anchor.x, anchor.y, sides, r, { ...SLING.rock, collisionFilter: { group: -1, category: 2, mask: 1 } });
    const first = newRock(SLING.rockSides[0]);
    const elastic = Constraint.create({ pointA: anchor, bodyB: first, ...SLING.elastic });
    Composite.add(world, [
      Bodies.rectangle(P.W / 2, P.ground + SLING.groundDepth / 2, P.W + T * 2, SLING.groundDepth, fixed),
      Bodies.rectangle(-T / 2, 0, T, P.H * 6, { isStatic: true, collisionFilter: { category: 4, mask: 1 } }),
      Bodies.rectangle(-TIDY.reach * 1.5 - T / 2, 0, T, P.H * 6, fixed),
      Bodies.rectangle(P.W + T / 2, 0, T, P.H * 6, fixed),
      Bodies.rectangle(P.W / 2, -P.H * 2 - T / 2, P.W + T * 2, T, fixed),
      ...P.ledges.map((l) => Bodies.rectangle(l.x, l.y, l.w, l.h, fixed)),
      ...solids, ...bodies, first, elastic,
    ]);

    const now0 = performance.now();
    const L: Live = {
      engine, bodies, rock: first, slot: 0, spent: [], hold: false, aim: null, drag: null,
      phase: 'run', t0: 0, from: [], lastStir: now0, flat: false, rebuild: () => {},
    };
    live.current = L;
    const show = (slot: number, on: boolean) => { const q = qs.current[slot]; if (q) q.style.opacity = on ? '1' : '0'; };
    qs.current.forEach((_, i) => show(i, i === 0));

    // The example's release rule: once the rock is past the anchor and nobody holds it, cap its speed, let it go and load another.
    Events.on(engine, 'afterUpdate', () => {
      const rock = L.rock;
      if (L.hold || !(rock.position.x > anchor.x + SLING.releaseAt || rock.position.y < anchor.y - SLING.releaseAt)) return;
      if (Body.getSpeed(rock) > SLING.maxSpeed) Body.setSpeed(rock, SLING.maxSpeed);
      L.spent.push({ body: rock, slot: L.slot });
      L.slot = (L.slot + 1) % TIDY.pool;
      const stale = L.spent.findIndex((q) => q.slot === L.slot);
      if (stale >= 0) { Composite.remove(world, L.spent[stale].body); L.spent.splice(stale, 1); }
      L.rock = newRock(SLING.rockSides[1]);
      Composite.add(world, L.rock);
      elastic.bodyB = L.rock;
      show(L.slot, true);
    });

    const off = (i: number) => {
      const p = P.pieces[i], b = bodies[i];
      let a = b.angle % (Math.PI * 2);
      if (a > Math.PI) a -= Math.PI * 2;
      if (a < -Math.PI) a += Math.PI * 2;
      return { d: Math.hypot(b.position.x - p.x, b.position.y - p.y), a };
    };
    L.rebuild = (all = false) => {
      if (L.phase === 'rebuild') return;
      L.spent.forEach((q) => { Composite.remove(world, q.body); show(q.slot, false); });
      L.spent = [];
      L.from = [];
      if (P.restack || all) {
        const order = P.pieces.map((p, i) => ({ p, i })).filter(({ p }) => !p.fixed).sort((A, B) => B.p.y - A.p.y || A.p.x - B.p.x);
        let k = 0;
        order.forEach(({ i }) => {
          const o = off(i);
          if (o.d < 1.5 && Math.abs(o.a) < 0.02) return;
          L.from.push({ i, k: k++, x: bodies[i].position.x, y: bodies[i].position.y, a: o.a });
        });
      }
      if (!L.from.length) { L.lastStir = performance.now(); return; }
      L.phase = 'rebuild';
      L.t0 = performance.now();
    };
    const stepRebuild = (now: number) => {
      let done = true;
      L.from.forEach((f) => {
        const p = P.pieces[f.i], b = bodies[f.i];
        const t = Math.min(1, Math.max(0, (now - L.t0 - f.k * TIDY.gap) / TIDY.each));
        if (t < 1) done = false;
        const e = 1 - Math.pow(1 - t, 4);
        Body.setPosition(b, { x: f.x + (p.x - f.x) * e, y: f.y + (p.y - f.y) * e });
        Body.setAngle(b, f.a * (1 - e));
      });
      if (!done) return;
      L.from.forEach((f) => {
        const b = bodies[f.i];
        Body.setVelocity(b, { x: 0, y: 0 });
        Body.setAngularVelocity(b, 0);
        Sleeping.set(b, false);
      });
      L.phase = 'run';
      L.lastStir = now;
    };
    const watch = (now: number) => {
      let stirred = L.hold || !!L.drag;
      if (!stirred) for (let i = 0; i < bodies.length; i++) if (!bodies[i].isStatic && !bodies[i].isSleeping && bodies[i].speed > 0.3) { stirred = true; break; }
      if (!stirred) stirred = L.spent.some((q) => !q.body.isSleeping && q.body.speed > 0.6);
      if (stirred) { L.lastStir = now; return; }
      if (flatCb.current && bodies[0]) {
        const flat = Math.abs(Math.abs(off(0).a) - Math.PI / 2) < 0.3;
        if (flat !== L.flat) { L.flat = flat; flatCb.current(flat); }
      }
      if (now - L.lastStir > TIDY.quiet && (L.spent.length || (P.restack && bodies.some((b, i) => !b.isStatic && (off(i).d > 3 || Math.abs(off(i).a) > 0.05))))) L.rebuild();
    };

    const sync = () => {
      P.pieces.forEach((p, i) => {
        const el = els.current[i], b = bodies[i];
        if (el && !p.fixed) el.style.transform = tf((b.position.x - p.w / 2) * s, (b.position.y - p.h / 2) * s, b.angle);
      });
      const put = (body: Matter.Body, slot: number) => { const q = qs.current[slot]; if (q) q.style.transform = tf((body.position.x - r) * s, (body.position.y - r) * s, body.angle); };
      L.spent.forEach((q) => put(q.body, q.slot));
      put(L.rock, L.slot);
      const rp = L.rock.position;
      if (aimEl.current) aimEl.current.style.transform = tf((rp.x - r * 1.3) * s, (rp.y - r * 1.3) * s);
      if (lineEl.current) {
        const dx = rp.x - anchor.x, dy = rp.y - anchor.y;
        lineEl.current.style.transform = `translate3d(${anchor.x * s}px, ${anchor.y * s}px, 0) rotate(${Math.atan2(dy, dx).toFixed(4)}rad) scaleX(${(Math.hypot(dx, dy) * s).toFixed(2)})`;
      }
    };

    let raf = 0, last = now0, acc = 0, visible = true;
    const tick = (now: number) => {
      raf = requestAnimationFrame(tick);
      const dt = Math.min(80, now - last);
      last = now;
      if (!visible) return;
      if (L.phase === 'rebuild') stepRebuild(now);
      else {
        acc += dt;
        let n = 0;
        while (acc >= 1000 / 60 && n < 4) {
          if (L.aim) {
            Body.setPosition(L.rock, { x: anchor.x + L.aim.x, y: anchor.y + L.aim.y });
            Body.setVelocity(L.rock, { x: 0, y: 0 });
            Body.setAngle(L.rock, 0);
            Sleeping.set(L.rock, false);
          }
          Engine.update(engine, 1000 / 60);
          acc -= 1000 / 60;
          n++;
        }
        if (n === 4) acc = 0;
        watch(now);
      }
      sync();
    };
    raf = requestAnimationFrame(tick);
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; }, { threshold: 0 });
    io.observe(root);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      Events.off(engine, 'afterUpdate');
      Composite.clear(world, false);
      Engine.clear(engine);
      live.current = null;
    };
  }, [P]);

  // Pointer: the example's mouse constraint, started on a body. A touch anywhere in the band pulls the question mark.
  const local = (e: { clientX: number; clientY: number }) => {
    const b = box.current!.getBoundingClientRect();
    return { x: (e.clientX - b.left) / P!.s, y: (e.clientY - b.top) / P!.s };
  };
  const down = (e: RPointerEvent<HTMLDivElement>) => {
    const L = live.current;
    if (!L || !P || L.drag || L.phase !== 'run' || (e.pointerType === 'mouse' && e.button !== 0)) return;
    const t = e.target as HTMLElement;
    if (t.closest('a, .sl-reset')) return;
    const onRock = !!t.closest('.sl-aim');
    const hit = t.closest<HTMLElement>('[data-b]');
    const i = hit ? Number(hit.dataset.b) : -1;
    let body: Matter.Body | null = null;
    if (onRock) body = L.rock;
    else if (i >= 0 && !P.pieces[i].fixed) body = L.bodies[i];
    else if (e.pointerType !== 'mouse') body = L.rock;
    if (!body) return;
    const rockHeld = body === L.rock;
    const rel = rockHeld && !onRock;
    const p = local(e);
    Sleeping.set(body, false);
    L.aim = null;
    const c = Constraint.create({
      pointA: rel ? { x: body.position.x, y: body.position.y } : p,
      bodyB: body,
      pointB: rel ? { x: 0, y: 0 } : { x: p.x - body.position.x, y: p.y - body.position.y },
      length: 0.01,
      stiffness: SLING.mouse.stiffness,
    });
    Composite.add(L.engine.world, c);
    L.drag = { c, id: e.pointerId, rel: rel ? { px: p.x, py: p.y, bx: body.position.x, by: body.position.y } : null, rock: rockHeld };
    if (rockHeld) L.hold = true;
    try { e.currentTarget.setPointerCapture(e.pointerId); } catch { /* fine */ }
    if (e.pointerType === 'mouse') e.preventDefault();
    e.currentTarget.classList.add('is-held');
  };
  const move = (e: RPointerEvent<HTMLDivElement>) => {
    const L = live.current, d = L?.drag;
    if (!L || !P || !d || d.id !== e.pointerId) return;
    const p = local(e);
    const x = d.rel ? d.rel.bx + (p.x - d.rel.px) : p.x, y = d.rel ? d.rel.by + (p.y - d.rel.py) : p.y;
    d.c.pointA = { x: Math.min(P.W - 8, Math.max(-TIDY.reach * 1.5, x)), y: Math.min(P.ground - 8, Math.max(-40, y)) };
    if (d.c.bodyB) Sleeping.set(d.c.bodyB, false);
  };
  const up = (e: RPointerEvent<HTMLDivElement>) => {
    const L = live.current, d = L?.drag;
    if (!L || !d || d.id !== e.pointerId) return;
    Composite.remove(L.engine.world, d.c);
    if (d.rock) L.hold = false;
    L.drag = null;
    e.currentTarget.classList.remove('is-held');
  };
  // Keyboard: arrows pull the question mark back, Space or Enter lets go.
  const key = (e: RKeyboardEvent<HTMLButtonElement>) => {
    const L = live.current;
    if (!L || L.phase !== 'run' || L.drag) return;
    const dir: Record<string, [number, number]> = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] };
    if (dir[e.key]) {
      e.preventDefault();
      const a = L.aim ?? { ...TIDY.pull };
      const x = a.x + dir[e.key][0] * TIDY.step, y = a.y + dir[e.key][1] * TIDY.step;
      const m = Math.hypot(x, y), k = m > TIDY.reach ? TIDY.reach / m : 1;
      L.aim = { x: x * k, y: y * k };
      L.hold = true;
    } else if (e.key === ' ' || e.key === 'Enter') {
      e.preventDefault();
      const a = L.aim ?? TIDY.pull;
      Body.setPosition(L.rock, { x: P!.anchor.x + a.x, y: P!.anchor.y + a.y });
      Body.setVelocity(L.rock, { x: 0, y: 0 });
      Sleeping.set(L.rock, false);
      L.aim = null;
      L.hold = false;
    } else if (e.key === 'Escape' && L.aim) { L.aim = null; L.hold = false; }
  };
  const blur = () => { const L = live.current; if (L?.aim) { L.aim = null; L.hold = false; } };

  const s = P?.s ?? 1;
  return (
    <div
      ref={box}
      className={`sl-scene ${className}${P ? ' is-set' : ''}${still ? ' is-still' : ''}`}
      onPointerDown={down}
      onPointerMove={move}
      onPointerUp={up}
      onPointerCancel={up}
      onLostPointerCapture={up}
    >
      <span className="sl-probe" ref={probe} aria-hidden="true" />
      {children}
      {sr && <p className="sr-only-x sl-sr">{sr}</p>}
      {P && (
        <>
          <div className="sl-ground" aria-hidden="true" style={{ top: P.ground * s }} />
          <div className="sl-post" aria-hidden="true" style={{ left: P.anchor.x * s, top: P.anchor.y * s, height: (P.ground - P.anchor.y) * s }} />
          {P.ledges.map((l, i) => (
            <div key={i} className="sl-ledge" aria-hidden="true" style={{ left: (l.x - l.w / 2) * s, top: (l.y - l.h / 2) * s, width: l.w * s, height: l.h * s }} />
          ))}
          {P.pieces.map((p, i) => (
            <div
              key={p.id}
              ref={(n) => { els.current[i] = n; }}
              data-b={i}
              aria-hidden={p.real ? undefined : true}
              className={`sl-body ${p.cls ?? ''}${p.fixed ? ' is-fixed' : ''}`}
              style={{ width: p.w * s, height: p.h * s, fontSize: p.font ? p.font * s : undefined, transform: tf((p.x - p.w / 2) * s, (p.y - p.h / 2) * s) }}
            >
              {p.node}
            </div>
          ))}
          <div
            className="sl-line"
            ref={lineEl}
            aria-hidden="true"
            style={{ transform: `translate3d(${P.anchor.x * s}px, ${P.anchor.y * s}px, 0) scaleX(0)` }}
          />
          {Array.from({ length: still ? 1 : TIDY.pool }, (_, i) => (
            <span
              key={i}
              ref={(n) => { qs.current[i] = n; }}
              className="sl-q"
              aria-hidden="true"
              style={{ width: P.r * 2 * s, height: P.r * 2 * s, fontSize: P.r * 2.55 * s, opacity: i === 0 ? 1 : 0, transform: tf((P.anchor.x - P.r) * s, (P.anchor.y - P.r) * s) }}
            >
              ?
            </span>
          ))}
          {!still && (
            <>
              <button
                type="button"
                ref={aimEl}
                className="sl-aim"
                aria-label={`Question mark. ${label} Drag it back and let go, or aim with the arrow keys and press Space.`}
                onKeyDown={key}
                onBlur={blur}
                style={{ width: P.r * 2.6 * s, height: P.r * 2.6 * s, transform: tf((P.anchor.x - P.r * 1.3) * s, (P.anchor.y - P.r * 1.3) * s) }}
              />
              <button type="button" className="sl-reset" onClick={() => live.current?.rebuild(true)}>Reset</button>
            </>
          )}
        </>
      )}
    </div>
  );
}
