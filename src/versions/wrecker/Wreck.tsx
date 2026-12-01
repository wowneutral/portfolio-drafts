// Physics set-up ported from liabru/matter-js examples/wreckingBall.js (MIT). Bodies are drawn as DOM, synced to transforms each frame, after danielpetho/fancy components/physics/gravity.tsx (MIT).
// Kept as the example has them: the ball's density and air friction, the plain constraint from a fixed point (its length is the distance it is made at), the mouse constraint stiffness, the 40 unit blocks laid by Composites.stack with no gaps.
// Ours: the ball is a rectangle of the same weight printed with his name; the blocks carry letters; the wall is only rebuilt when the visitor asks.
import { useEffect, useRef, useState, type KeyboardEvent as RKeyboardEvent, type PointerEvent as RPointerEvent, type ReactNode } from 'react';
import Matter from 'matter-js';
import { still } from '@/lib/utils';

const { Engine, Bodies, Body, Composite, Constraint, Sleeping } = Matter;

// wreckingBall.js, untouched. Units are the example's pixels.
export const WRECK = {
  ball: { density: 0.04, frictionAir: 0.005 },
  block: 40,
  mouse: { stiffness: 0.2 },
};
const REBUILD = { each: 620, gap: 55 };

export type Piece = { id: string; x: number; y: number; ch: string };
export type Pose = { dx: number; dy: number; a: number };
export type Plan = {
  s: number; W: number; H: number; ground: number;
  right: number; // the wall's right edge, world units
  anchor: { x: number; y: number };
  ball: { w: number; h: number };
  start: { x: number; y: number }; // where the ball is held before it is let go
  pieces: Piece[];
};
export type Box = { w: number; h: number; phone: boolean };

// The live wall, read by the ending so the letters lie there where they fell.
export const wall: { read: null | (() => Pose[]) } = { read: null };

const tf = (x: number, y: number, a = 0) => `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0) rotate(${a.toFixed(4)}rad)`;

type Live = {
  engine: Matter.Engine; bodies: Matter.Body[]; ball: Matter.Body;
  hold: boolean; drag: { c: Matter.Constraint; id: number } | null;
  phase: 'run' | 'rebuild'; t0: number; from: { i: number; k: number; x: number; y: number; a: number }[];
  pull: () => void; rebuild: () => void;
};

export function Wreck({ plan, mode, className = '', name, label, poses, onLet, children }: {
  plan: (b: Box) => Plan;
  mode: 'live' | 'free' | 'rest'; // live: the hero; free: a pendulum that touches nothing; rest: hanging still, nothing simulates
  className?: string;
  name: ReactNode;
  label?: string;
  poses?: Pose[] | null;
  onLet?: (gone: boolean) => void;
  children?: ReactNode;
}) {
  const box = useRef<HTMLDivElement>(null);
  const els = useRef<(HTMLDivElement | null)[]>([]);
  const ballEl = useRef<HTMLButtonElement | HTMLDivElement | null>(null);
  const lineEl = useRef<HTMLDivElement>(null);
  const live = useRef<Live | null>(null);
  const letCb = useRef(onLet);
  letCb.current = onLet;
  const [P, setP] = useState<Plan | null>(null);
  const run = mode !== 'rest' && !still;

  useEffect(() => {
    let alive = true, rt = 0, lw = 0, lh = 0;
    const make = () => {
      const el = box.current;
      if (!el || !alive) return;
      lw = el.clientWidth; lh = el.clientHeight;
      setP(plan({ w: lw, h: lh, phone: window.innerWidth < 760 }));
    };
    make();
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

  useEffect(() => {
    const root = box.current;
    if (!P || !run || !root) return;
    const { s } = P;
    const engine = Engine.create({ enableSleeping: true });
    const world = engine.world;
    const T = 200;
    const fixed = { isStatic: true, collisionFilter: { category: 4 } };
    const rect = root.getBoundingClientRect();
    // The heading beside the wall is solid to the letters, so nothing lands on the name or the hint.
    const solids = [...(root.parentElement ?? root).querySelectorAll<HTMLElement>('[data-solid]')]
      .map((n) => n.getBoundingClientRect())
      .filter((b) => b.bottom > rect.top + 4 && b.top < rect.bottom - 4 && b.width > 0)
      .map((b) => Bodies.rectangle((b.left - rect.left + b.width / 2) / s, (b.top - rect.top + b.height / 2) / s, b.width / s + 12, b.height / s + 12, fixed));
    const bodies = P.pieces.map((p) => Bodies.rectangle(p.x, p.y, WRECK.block, WRECK.block));
    // The ball meets only the letters: it swings past the walls, the floor and the heading.
    const ball = Bodies.rectangle(P.start.x, P.start.y, P.ball.w, P.ball.h, { ...WRECK.ball, collisionFilter: { category: 2, mask: mode === 'free' ? 0 : 1 } });
    const line = Constraint.create({ pointA: { ...P.anchor }, bodyB: ball });
    Composite.add(world, [
      Bodies.rectangle(P.W / 2, P.ground + 25, P.W + T * 2, 50, fixed),
      Bodies.rectangle(-T / 2, 0, T, P.H * 6, fixed),
      Bodies.rectangle(P.W + T / 2, 0, T, P.H * 6, fixed),
      ...solids, ...bodies, ball, line,
    ]);

    const L: Live = {
      engine, bodies, ball, hold: true, drag: null, phase: 'run', t0: 0, from: [],
      pull: () => {
        Body.setPosition(ball, { ...P.start });
        Body.setVelocity(ball, { x: 0, y: 0 });
        Body.setAngularVelocity(ball, 0);
        Body.setAngle(ball, 0);
        L.hold = true;
        letCb.current?.(false);
      },
      rebuild: () => {
        if (L.phase === 'rebuild') return;
        L.pull();
        L.from = [];
        let k = 0;
        P.pieces.map((p, i) => ({ p, i })).sort((A, B) => B.p.y - A.p.y || A.p.x - B.p.x).forEach(({ i }) => {
          const b = bodies[i], p = P.pieces[i];
          if (Math.hypot(b.position.x - p.x, b.position.y - p.y) < 1 && Math.abs(b.angle) < 0.02) return;
          let a = b.angle % (Math.PI * 2);
          if (a > Math.PI) a -= Math.PI * 2;
          if (a < -Math.PI) a += Math.PI * 2;
          L.from.push({ i, k: k++, x: b.position.x, y: b.position.y, a });
        });
        if (L.from.length) { L.phase = 'rebuild'; L.t0 = performance.now(); }
      },
    };
    live.current = L;
    wall.read = mode === 'live' ? () => bodies.map((b) => ({ dx: b.position.x - P.right, dy: b.position.y - P.ground, a: b.angle })) : wall.read;

    const stepRebuild = (now: number) => {
      let done = true;
      L.from.forEach((f) => {
        const p = P.pieces[f.i], b = bodies[f.i];
        const t = Math.min(1, Math.max(0, (now - L.t0 - f.k * REBUILD.gap) / REBUILD.each));
        if (t < 1) done = false;
        const e = 1 - Math.pow(1 - t, 4);
        Body.setPosition(b, { x: f.x + (p.x - f.x) * e, y: f.y + (p.y - f.y) * e });
        Body.setAngle(b, f.a * (1 - e));
      });
      if (!done) return;
      L.from.forEach((f) => { const b = bodies[f.i]; Body.setVelocity(b, { x: 0, y: 0 }); Body.setAngularVelocity(b, 0); Sleeping.set(b, false); });
      L.phase = 'run';
    };

    const sync = () => {
      P.pieces.forEach((p, i) => {
        const el = els.current[i], b = bodies[i];
        if (el) el.style.transform = tf((b.position.x - WRECK.block / 2) * s, (b.position.y - WRECK.block / 2) * s, b.angle);
      });
      const bp = ball.position;
      if (ballEl.current) ballEl.current.style.transform = tf((bp.x - P.ball.w / 2) * s, (bp.y - P.ball.h / 2) * s, ball.angle);
      if (lineEl.current) {
        const dx = bp.x - P.anchor.x, dy = bp.y - P.anchor.y;
        lineEl.current.style.transform = `translate3d(${P.anchor.x * s}px, ${P.anchor.y * s}px, 0) rotate(${Math.atan2(dy, dx).toFixed(4)}rad) scaleX(${(Math.hypot(dx, dy) * s).toFixed(2)})`;
      }
    };

    let raf = 0, last = performance.now(), acc = 0, visible = false;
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
          if (L.hold) {
            Body.setPosition(ball, { ...P.start });
            Body.setVelocity(ball, { x: 0, y: 0 });
            Body.setAngle(ball, 0);
            Sleeping.set(ball, false);
          }
          Engine.update(engine, 1000 / 60);
          acc -= 1000 / 60;
          n++;
        }
        if (n === 4) acc = 0;
      }
      sync();
    };
    raf = requestAnimationFrame(tick);
    // Off screen the engine pauses. A free pendulum is let go the first time it is seen.
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible && mode === 'free' && L.hold) L.hold = false;
    }, { threshold: 0.2 });
    io.observe(root);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      if (mode === 'live') wall.read = null;
      Composite.clear(world, false);
      Engine.clear(engine);
      live.current = null;
    };
  }, [P, run, mode]);

  // Pointer: the example's mouse constraint, on the ball or on a letter. Touch only grabs what it lands on, so the page still scrolls.
  const local = (e: { clientX: number; clientY: number }) => {
    const b = box.current!.getBoundingClientRect();
    return { x: (e.clientX - b.left) / P!.s, y: (e.clientY - b.top) / P!.s };
  };
  const down = (e: RPointerEvent<HTMLDivElement>) => {
    const L = live.current;
    if (!L || !P || mode !== 'live' || L.drag || L.phase !== 'run' || (e.pointerType === 'mouse' && e.button !== 0)) return;
    const t = e.target as HTMLElement;
    if (t.closest('a, .wr-reset')) return;
    const onBall = !!t.closest('.wr-ball');
    const hit = t.closest<HTMLElement>('[data-b]');
    const body = onBall ? L.ball : hit ? L.bodies[Number(hit.dataset.b)] : null;
    if (!body) return;
    const p = local(e);
    Sleeping.set(body, false);
    if (onBall && L.hold) { L.hold = false; letCb.current?.(true); }
    const c = Constraint.create({ pointA: p, bodyB: body, pointB: { x: p.x - body.position.x, y: p.y - body.position.y }, length: 0.01, stiffness: WRECK.mouse.stiffness });
    Composite.add(L.engine.world, c);
    L.drag = { c, id: e.pointerId };
    try { e.currentTarget.setPointerCapture(e.pointerId); } catch { /* fine */ }
    if (e.pointerType === 'mouse') e.preventDefault();
    e.currentTarget.classList.add('is-held');
  };
  const move = (e: RPointerEvent<HTMLDivElement>) => {
    const L = live.current, d = L?.drag;
    if (!L || !P || !d || d.id !== e.pointerId) return;
    const p = local(e);
    d.c.pointA = { x: Math.min(P.W - 4, Math.max(4, p.x)), y: Math.min(P.ground - 4, Math.max(4, p.y)) };
    if (d.c.bodyB) Sleeping.set(d.c.bodyB, false);
  };
  const up = (e: RPointerEvent<HTMLDivElement>) => {
    const L = live.current, d = L?.drag;
    if (!L || !d || d.id !== e.pointerId) return;
    Composite.remove(L.engine.world, d.c);
    L.drag = null;
    e.currentTarget.classList.remove('is-held');
  };
  // Keyboard: Enter or Space lets the name go; pressed again, it is pulled back and held.
  const key = (e: RKeyboardEvent<HTMLButtonElement>) => {
    const L = live.current;
    if (!L || L.phase !== 'run' || L.drag) return;
    if (e.key === ' ' || e.key === 'Enter') {
      e.preventDefault();
      if (L.hold) { L.hold = false; letCb.current?.(true); } else L.pull();
    }
  };

  const s = P?.s ?? 1;
  const ballPos = P ? (mode === 'rest' || (still && mode === 'free') ? { x: P.anchor.x, y: P.anchor.y + Math.hypot(P.start.x - P.anchor.x, P.start.y - P.anchor.y) } : P.start) : null;
  const ballStyle = P && ballPos ? { width: P.ball.w * s, height: P.ball.h * s, transform: tf((ballPos.x - P.ball.w / 2) * s, (ballPos.y - P.ball.h / 2) * s) } : undefined;
  const lineStyle = P && ballPos ? (() => {
    const dx = ballPos.x - P.anchor.x, dy = ballPos.y - P.anchor.y;
    return { transform: `translate3d(${P.anchor.x * s}px, ${P.anchor.y * s}px, 0) rotate(${Math.atan2(dy, dx).toFixed(4)}rad) scaleX(${(Math.hypot(dx, dy) * s).toFixed(2)})` };
  })() : undefined;
  const at = (p: Piece, i: number) => {
    const q = poses?.[i];
    if (!P) return '';
    const x = q ? P.right + q.dx : p.x, y = q ? P.ground + q.dy : p.y;
    return tf((x - WRECK.block / 2) * s, (y - WRECK.block / 2) * s, q ? q.a : 0);
  };

  return (
    <div
      ref={box}
      className={`wr-scene ${className}${P ? ' is-set' : ''}${run ? '' : ' is-still'}`}
      onPointerDown={down}
      onPointerMove={move}
      onPointerUp={up}
      onPointerCancel={up}
      onLostPointerCapture={up}
    >
      {children}
      {P && (
        <>
          <div className="wr-floor" aria-hidden="true" style={{ top: P.ground * s }} />
          {P.pieces.map((p, i) => (
            <div
              key={p.id}
              ref={(n) => { els.current[i] = n; }}
              data-b={i}
              aria-hidden="true"
              className={`wr-letter${p.ch ? '' : ' is-blank'}`}
              style={{ width: WRECK.block * s, height: WRECK.block * s, fontSize: WRECK.block * 0.86 * s, transform: at(p, i) }}
            >
              {p.ch}
            </div>
          ))}
          <div className="wr-line" ref={lineEl} aria-hidden="true" style={lineStyle} />
          {mode === 'live' && run ? (
            <button
              type="button"
              ref={(n) => { ballEl.current = n; }}
              className="wr-ball"
              aria-label={label}
              onKeyDown={key}
              style={{ ...ballStyle, fontSize: P.ball.h * 0.5 * s }}
            >
              {name}
            </button>
          ) : (
            <div ref={(n) => { ballEl.current = n; }} className="wr-ball" aria-hidden="true" style={{ ...ballStyle, fontSize: P.ball.h * 0.5 * s }}>{name}</div>
          )}
          {mode === 'live' && run && (
            <button type="button" className="wr-reset" onClick={() => live.current?.rebuild()}>Reset</button>
          )}
        </>
      )}
    </div>
  );
}
