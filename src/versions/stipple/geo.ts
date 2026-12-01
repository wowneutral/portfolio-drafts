// Glyph outlines to bevelled solids. The path reader is taken from the Skeptical letters draft (letters/geo.ts);
// outlines come from Archivo 900 via test/glyphs.mjs. One unit is one cap height, the pen sits on the baseline.
import * as THREE from 'three';
import GLYPHS from './glyphs.json';

export const CAP = 688; // Archivo's cap height at 1000 units per em
const K = 1 / CAP;

type P2 = { x: number; y: number };

function subpaths(d: string, dx: number, quality: number): P2[][] {
  const out: THREE.Path[] = [];
  let cur: THREE.Path | null = null;
  const X = (v: number) => (v - dx) * K, Y = (v: number) => -v * K;
  const re = /([MLQCZ])([^MLQCZ]*)/g;
  let m: RegExpExecArray | null;
  const close = () => { if (cur) { out.push(cur); cur = null; } };
  while ((m = re.exec(d))) {
    const n = (m[2].match(/-?\d*\.?\d+/g) ?? []).map(Number);
    if (m[1] === 'M') { close(); cur = new THREE.Path(); cur.moveTo(X(n[0]), Y(n[1])); }
    else if (m[1] === 'L' && cur) cur.lineTo(X(n[0]), Y(n[1]));
    else if (m[1] === 'Q' && cur) cur.quadraticCurveTo(X(n[0]), Y(n[1]), X(n[2]), Y(n[3]));
    else if (m[1] === 'C' && cur) cur.bezierCurveTo(X(n[0]), Y(n[1]), X(n[2]), Y(n[3]), X(n[4]), Y(n[5]));
    else if (m[1] === 'Z') close();
  }
  close();
  return out.map((path) => {
    const raw = path.getPoints(quality);
    // Drop repeated points: they make zero-length edges that upset the bevel.
    const pts = raw.filter((p, i) => i === 0 || p.distanceTo(raw[i - 1]) > 1e-5).map((p) => ({ x: p.x, y: p.y }));
    const a = pts[0], b = pts[pts.length - 1];
    if (pts.length > 2 && Math.hypot(a.x - b.x, a.y - b.y) < 1e-5) pts.pop();
    return pts;
  }).filter((p) => p.length > 2);
}

const area = (p: P2[]) => { let a = 0; for (let i = 0; i < p.length; i++) { const q = p[(i + 1) % p.length]; a += p[i].x * q.y - q.x * p[i].y; } return a / 2; };
const inside = (pt: P2, poly: P2[]) => {
  let c = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const a = poly[i], b = poly[j];
    if ((a.y > pt.y) !== (b.y > pt.y) && pt.x < ((b.x - a.x) * (pt.y - a.y)) / (b.y - a.y) + a.x) c = !c;
  }
  return c;
};

const cache = new Map<string, { geometry: THREE.ExtrudeGeometry; advance: number } | null>();

/** One capital as a solid, one unit tall, `depth` thick, centred on z. Null for a character the font file was not asked for. */
export function letter(ch: string, depth: number, bevel: number): { geometry: THREE.ExtrudeGeometry; advance: number } | null {
  const key = ch + depth + bevel;
  if (cache.has(key)) return cache.get(key)!;
  const g = GLYPHS.glyphs.find((x) => x.ch === ch);
  if (!g) { cache.set(key, null); return null; }
  const subs = subpaths(g.d, g.x, 7).map((pts) => ({ pts, a: Math.abs(area(pts)) })).sort((a, b) => b.a - a.a);
  const solids: { pts: P2[]; holes: P2[][] }[] = [];
  for (const o of subs) {
    const host = solids.find((S) => inside(o.pts[0], S.pts) && !S.holes.some((h) => inside(o.pts[0], h)));
    if (host) host.holes.push(o.pts); else solids.push({ pts: o.pts, holes: [] });
  }
  const v2 = (p: P2[]) => p.map((q) => new THREE.Vector2(q.x, q.y));
  const shapes = solids.map((S) => { const sh = new THREE.Shape(v2(S.pts)); sh.holes = S.holes.map((h) => new THREE.Path(v2(h))); return sh; });
  const geometry = new THREE.ExtrudeGeometry(shapes, { depth: depth - bevel * 2, bevelEnabled: true, bevelThickness: bevel, bevelSize: bevel, bevelOffset: -bevel, bevelSegments: 3, curveSegments: 1 });
  geometry.translate(0, 0, -depth / 2 + bevel);
  geometry.computeVertexNormals();
  const made = { geometry, advance: g.advance * K };
  cache.set(key, made);
  return made;
}
