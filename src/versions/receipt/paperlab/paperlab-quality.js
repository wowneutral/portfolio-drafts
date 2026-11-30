// Paperlab by Noor Mtir (github.com/NourMtir0722/Paperlab), Apache-2.0. Bundled build, copied unmodified; see NOTICE and LICENSE beside this file.
import { t as DAMAGE_CHANNELS } from "./paperlab-damageContract.js";
// packages/paperlab/src/fx/field.ts
/**
* The damage field: what has happened to this sheet, as four numbers per
* texel, over the sheet's own UV.
*
* One primitive rather than one subsystem per effect. Fire is heat diffusing
* into char and char eating presence; water is saturation diffusing along the
* fibre; a tear is presence zeroed along a path. They share a grid, a step
* and a set of paint operations, which is the whole reason the second effect
* costs a chunk and a preset instead of a new system.
*
*   R  char        scorch colour, the brown halo, shrinkage and curl, smoke density
*   G  saturation  wet darkening, roughness, translucency, added mass, sag
*   B  heat        the glowing ignition line
*   A  presence    alpha erosion — burn-away, tear-away, punched holes
*
* **It runs on the CPU because of who reads it.** Three of the four layers an
* effect has to land on consume the field on the CPU: the physics coupling
* needs stiffness and mass per vertex, the emitters spawn ash where presence
* reaches zero and drips from the lowest wet vertex, and the sound is driven
* by the length of the burn front every frame. A GPU field would have fed all
* three through a `readPixels` per frame — a pipeline stall that tile-based
* phone GPUs pay the most for. Only the shading reads the field on the GPU,
* and it gets an 8-bit texture uploaded from here. Testability without a
* renderer comes free with that, and it is how every property below is known.
*
* It stays on the main thread. A worker would need `SharedArrayBuffer` to
* avoid copying the field every frame, and that needs COOP/COEP headers that
* GitHub Pages cannot send. The main thread is affordable only because the
* field costs nothing when nothing is happening to it — see `step`.
*
* **It is not tiered.** Every device runs the same grid at the same timestep
* and produces the same fire. With explicit diffusion, halving the cell size
* quadruples both the cells and the steps stability needs, so the same fire
* costs N⁴: a 128 grid is sixteen times a 64 one. The first version tiered
* grid size and substeps as though they were independent, and the measured
* result was a fire whose speed depended on the device. Presentation is what
* tiers now — see `fx/quality.ts`.
*/
/**
* Channel offsets into a texel — the contract's, not this file's. The sheet
* defines what the four bytes mean because the sheet is what draws them;
* the field is one thing that writes them.
*/
const CHAR = DAMAGE_CHANNELS.char;
const SATURATION = DAMAGE_CHANNELS.saturation;
const HEAT = DAMAGE_CHANNELS.heat;
const PRESENCE = DAMAGE_CHANNELS.presence;
/**
* The grid, in texels along each edge. One number for every device.
*
* 64 until a real phone says otherwise — the P1 gate is where this gets
* settled for good, by rendering a burn at 64 and 96 and looking. What the
* field carries are soft quantities with soft edges; the RAGGED edge a burn
* reads as comes from the anisotropy and the grain, which survive a coarse
* grid, and from per-fragment detail in the shader, which does not need one.
*/
const FIELD_SIZE = 64;
/**
* The simulation's own clock, independent of the frame rate.
*
* The first version ran a fixed number of substeps per FRAME, so a slow frame
* meant a longer substep, the stability clamp scaled the diffusion down to
* compensate, and the same simulated second burned half as far at 30 fps as
* at 144. Measured on the high tier: 0.202, 0.290 and 0.439 UV of burn radius
* at 30, 60 and 144 fps. A fire that burns slower when the phone is busy is a
* fire that behaves differently on every device and every run.
*
* `ClothSim` already solved this with the same accumulator and the same
* number, and the field now matches it. The rates are chosen so that the
* stability bound is never reached at 1/120 — the clamp in `stencil` is a
* safety net for extreme options, not something defaults lean on, and a test
* says so.
*/
const FIXED_DT = 1 / 120;
/**
* How far behind the accumulator may fall before it drops time.
*
* Eight steps covers any frame down to 15 fps exactly. Below that the fire
* slows rather than the page spiralling — each late frame asking for more
* steps, which make the next frame later still.
*/
const MAX_STEPS_PER_FRAME = 8;
/**
* Below this, a cell is at rest: it no longer keeps the field awake.
*
* Cooling and drying are exponential and never arrive at zero on their own,
* so without a threshold a fire that went out ten minutes ago would keep
* every cell it touched awake forever.
*
* It decides whether a cell is AWAKE, and never rewrites a value. The first
* version snapped values below it to zero, and that is a leak with a worse
* shape than it sounds: the leading edge of anything spreading is exactly the
* set of cells receiving less than this per step, so every step zeroed the
* front before it could advance, and a wet patch drained from its rim —
* three-quarters of it gone in three seconds, with drying switched off. When
* every cell is below this the field sleeps with the residue frozen in place:
* nothing lost, and invisible at 8 bits.
*/
const REST = .001;
/**
* How hot paper has to get before it starts to char, as a fraction of a
* texel's own tinder value.
*
* Below the heat a flame deposits and above what diffusion alone leaves
* behind — which is the gap the whole fire lives in. Too high and a match
* cannot light the sheet; too low and the preheated region ahead of the
* front ignites all at once and the burn is a disc rather than a front.
*/
const IGNITION = .35;
/**
* The largest the stencil's coefficients may sum to in one step.
*
* The positive nine-point stencil below is monotone — no overshoot, so the
* 0..1 clamp never eats mass — while this stays under a half. 0.4 leaves
* margin. Defaults sit well below it; see `FIXED_DT`.
*/
const STABLE = .4;
/**
* **Fire's four rates were all six times too fast, and they were wrong
* together.**
*
* Measured on the scripted burn: the front spread at 39 mm/s from the centre
* and 27 mm/s from a corner, against the 3–8 mm/s
* a real sheet of A4 manages. A sheet was 76% gone in 4.8 s, so
* there was no time to watch it spread and every phase was judged at the
* wrong size — "dying" was a strip of paper under huge flames, and "smoulder"
* and "cold" were the same frame.
*
* The fix is a **uniform time dilation**, not four independent retunes. This
* is a reaction–diffusion front, so its speed goes as `sqrt(D · k)` and the
* charred band behind it as `D / v`: divide every RATE by the same number and
* the front slows by that number while the burn keeps its exact shape. Divide
* them unevenly and it does not — measured, cutting `heatDiffusion` and
* `charRate` alone (leaving `cooling`) put the front below the threshold that
* sustains it and the fire went out with 1% of the sheet gone.
*
* So `heatDiffusion`, `charRate` and `cooling` are the old numbers over six,
* which leaves every ratio between them — and `combustion`, which is already
* a ratio — untouched. Measured after: **6.8 mm/s from the centre and 3.6 from
* a corner** (a corner spreads along the sheet's fibre as a line rather than
* a disc, which is slower and is the field's own doing), a hole 22 mm across
* at 4 s, and a fire that lives about 11 s.
*
* Water's rates (`wicking`, `drying`) are deliberately NOT dilated: nothing
* has ever measured a wet front against a target, and the burn is identical
* either way (saturation is 0 in a dry burn), so changing them here would be
* an unmeasured change riding along with a measured one.
*
* `consumeRate` comes back DOWN, from 20 to 6, for the same reason it went up.
* At 20 it was holding the charred band to 8.5 mm against a front moving six
* times too fast; the band is `v / consumeRate`, so once the front slowed, 20
* squeezed it to 2.9 mm. 6 puts it at 5.3 mm — mid-range of a real burn's 2–8 mm.
* Measured band against this number, at the new pace: 5 → 6.0 mm, 6 → 5.3,
* 7 → 4.7, 9 → 4.0, 20 → 2.9.
*/
const DEFAULTS = {
	fibre: 0,
	anisotropy: 3,
	heatDiffusion: 58e-5,
	wicking: .0045,
	charRate: 2.7,
	consumeRate: 6,
	combustion: 2.4,
	cooling: .18,
	wetResistance: 2.6,
	drying: .015,
	grain: .34,
	seed: 1
};
/**
* The diffusion tensor for paper with its fibre at `fibre` radians.
*
* Along the fibre things travel `anisotropy` times faster than across it, and
* the two are normalised so that their mean is `rate` — turning the grain
* changes which way things go, never how fast overall.
*
* The first version reduced this to two per-axis weights, `[cos², sin²]`,
* which is the tensor with its off-diagonal term thrown away. That can only
* describe ellipses aligned to the UV axes, so it was right at 0° and 90° —
* the two angles the tests used — and wrong everywhere else: a 30° grain made
* a 0° front with the anisotropy halved, and a 45° grain made a circle.
*/
function diffusionTensor(rate, anisotropy, fibre) {
	const along = rate * 2 * anisotropy / (1 + anisotropy);
	const across = rate * 2 / (1 + anisotropy);
	const c = Math.cos(fibre);
	const s = Math.sin(fibre);
	return {
		xx: along * c * c + across * s * s,
		yy: along * s * s + across * c * c,
		xy: (along - across) * c * s
	};
}
/**
* A positive nine-point stencil for that tensor.
*
* The textbook cross-derivative puts NEGATIVE weights on two of the diagonal
* neighbours, and a negative weight overshoots: the update dips below zero,
* the 0..1 clamp clips the dip, and the clip is not symmetric — which is
* precisely how the first version of this file lost a wet patch in two
* seconds. So the cross term is written as a second difference along ONE
* diagonal instead, the one the fibre leans toward:
*
*   Dxx u_xx + 2 Dxy u_xy + Dyy u_yy
*     = (Dxx − |Dxy|) u_xx + (Dyy − |Dxy|) u_yy + 2 |Dxy| u_dd
*
* Every weight is non-negative while |Dxy| ≤ min(Dxx, Dyy), which holds at
* any angle for anisotropy up to about 5. Beyond that |Dxy| is capped at the
* bound: the front comes out slightly rounder than asked for, which is a far
* better failure than a front that eats itself.
*/
function stencil(rate, anisotropy, fibre, dt = FIXED_DT) {
	const d = diffusionTensor(rate, anisotropy, fibre);
	const cross = Math.min(Math.abs(d.xy), d.xx, d.yy);
	const scale = dt * 63 * 63;
	let ax = (d.xx - cross) * scale;
	let ay = (d.yy - cross) * scale;
	let ad = cross * scale;
	const total = ax + ay + ad;
	const clamped = total > STABLE;
	if (clamped) {
		const k = STABLE / total;
		ax *= k;
		ay *= k;
		ad *= k;
	}
	return {
		ax,
		ay,
		ad,
		diagonal: d.xy >= 0 ? 1 : -1,
		clamped
	};
}
/** Cheap reproducible hash noise — same input, same sheet, every time. */
function hash(x, y, seed) {
	let h = Math.imul(x, 374761393) ^ Math.imul(y, 668265263) ^ Math.imul(seed, 1274126177);
	h = Math.imul(h ^ h >>> 13, 1274126177);
	return ((h ^ h >>> 16) >>> 0) / 4294967296;
}
const EMPTY = () => ({
	x0: 1,
	y0: 1,
	x1: 0,
	y1: 0
});
var DamageField = class {
	size = 64;
	/** RGBA per texel in float, row-major from v = 0. The simulation's own state. */
	data;
	/** The same, at 8 bits, for upload. Kept in step with `data` over what changed. */
	pixels;
	/**
	* How ragged the sheet DRAWS this field's edges, 0..1 — see
	* `DamageSource.detail`. Not a simulation option, because it changes
	* nothing the field computes: set it from `fxQualityFor(tier).detail`, and
	* again whenever the tier moves.
	*/
	detail = 1;
	revision = 0;
	next;
	/** Per-texel ignition threshold, fixed for the life of the sheet. */
	tinder;
	o;
	heat;
	water;
	accumulator = 0;
	/** Fixed steps run since the field was made — its own clock. See {@link time}. */
	steps = 0;
	/** Cells that might change on the next step. Everything outside is at rest. */
	active = EMPTY();
	/** Cells written since the last pack into `pixels`. */
	touched = EMPTY();
	visited = 0;
	/** Running totals, so the stats never have to walk the whole grid. */
	present;
	wetTotal = 0;
	stats = {
		front: 0,
		charred: 0,
		consumed: 0,
		wetted: 0,
		saturation: 0,
		remaining: 1
	};
	/**
	* Texels whose presence reached zero during the last `step`, in the first
	* {@link consumedCount} slots — where ash leaves from.
	*
	* WHERE, not just how many. The stats were enough for the sound, which
	* wants a level; an emitter wants a place. Fixed buffers the size of the
	* grid and written in place: a burning sheet must not allocate a list a
	* step, and a texel is consumed once, so a step can never fill it twice.
	*/
	consumedCells = /* @__PURE__ */ new Int32Array(4096);
	/** The burn front as of the last step that ran, in the first {@link frontCount} slots — where embers and smoke leave from. */
	frontCells = /* @__PURE__ */ new Int32Array(4096);
	consumedLength = 0;
	frontLength = 0;
	constructor(options = {}) {
		this.o = {
			...DEFAULTS,
			...options
		};
		const n = 4096;
		this.data = new Float32Array(n * 4);
		this.next = new Float32Array(n * 4);
		this.pixels = new Uint8Array(n * 4);
		this.tinder = new Float32Array(n);
		this.present = n;
		for (let i = 0; i < n; i++) {
			this.data[i * 4 + PRESENCE] = 1;
			this.pixels[i * 4 + PRESENCE] = 255;
			const x = i % 64;
			const y = i / 64 | 0;
			const coarse = hash(x >> 2, y >> 2, this.o.seed);
			const fine = hash(x, y, this.o.seed * 7 + 11);
			this.tinder[i] = 1 + this.o.grain * (coarse * .65 + fine * .35 - .5);
		}
		this.next.set(this.data);
		this.heat = stencil(this.o.heatDiffusion, this.o.anisotropy, this.o.fibre);
		this.water = stencil(this.o.wicking, this.o.anisotropy, this.o.fibre);
	}
	/** Bumped whenever `pixels` changes. */
	get version() {
		return this.revision;
	}
	/**
	* Simulated seconds this field has burned for — whole fixed steps, never
	* wall time.
	*
	* What anything DRAWN from the field animates on: the ember line's beads
	* flicker and crawl, flames puff, and all of it has to be the same at the
	* same moment of the same burn, or a replay flickers differently from the
	* original and a capture can never be taken twice. Stops while the field
	* sleeps, which is right — a sheet at rest has nothing hot left to move.
	*/
	get time() {
		return this.steps * FIXED_DT;
	}
	/** Nothing is happening to this sheet, and stepping it costs nothing. */
	get asleep() {
		return this.active.x0 > this.active.x1;
	}
	/**
	* Cells the last `step` visited.
	*
	* The cost of the field, stated in the one unit that means the same thing on
	* every machine. Milliseconds would make a test of it a test of whoever ran
	* it — which is how the hands harness spent weeks passing on one laptop.
	*/
	get cellsVisited() {
		return this.visited;
	}
	/** What the last `step` produced. */
	get lastStats() {
		return this.stats;
	}
	/** How many of {@link consumedCells} the last `step` wrote. Always `lastStats.consumed`. */
	get consumedCount() {
		return this.consumedLength;
	}
	/**
	* How many of {@link frontCells} are current. `lastStats.front` times the
	* texel count — and held, like it, across a frame too short to step.
	*/
	get frontCount() {
		return this.frontLength;
	}
	/** Texel index for a UV, clamped to the sheet. */
	at(u, v) {
		const x = Math.min(63, Math.max(0, Math.round(u * 63)));
		return Math.min(63, Math.max(0, Math.round(v * 63))) * 64 + x;
	}
	/** The four channels at a UV, for anything that needs to ask a question of a point. */
	sample(u, v) {
		const i = this.at(u, v) * 4;
		return [
			this.data[i],
			this.data[i + 1],
			this.data[i + 2],
			this.data[i + 3]
		];
	}
	/**
	* Add to one channel in a soft disc.
	*
	* Every paint operation is this with a different channel, which is the
	* point of having one primitive: `ignite` and `wet` are not two systems
	* that happen to look alike, they are the same write.
	*
	* `plateau` is the fraction of the radius that takes the full amount
	* before the falloff starts. Zero for anything added, so the deposit has a
	* soft peak — a flame held near paper does not deposit a stamped disc of
	* heat, and a too-perfect edge is the first thing that reads as fake.
	* Raised for anything removed, because a pure smoothstep never quite
	* reaches zero even at its centre, and "almost all the way through" is not
	* a hole.
	*/
	paint(channel, u, v, radius, amount, plateau = 0) {
		if (radius <= 0 || amount === 0) return;
		const last = 63;
		const cx = u * last;
		const cy = v * last;
		const r = radius * last;
		const box = {
			x0: Math.max(0, Math.floor(cx - r)),
			y0: Math.max(0, Math.floor(cy - r)),
			x1: Math.min(last, Math.ceil(cx + r)),
			y1: Math.min(last, Math.ceil(cy + r))
		};
		if (box.x0 > box.x1 || box.y0 > box.y1) return;
		const r2 = r * r;
		const { data, next } = this;
		for (let y = box.y0; y <= box.y1; y++) for (let x = box.x0; x <= box.x1; x++) {
			const dx = x - cx;
			const dy = y - cy;
			const d2 = dx * dx + dy * dy;
			if (d2 > r2) continue;
			const t = plateau >= 1 ? 1 : Math.min(1, (1 - Math.sqrt(d2) / r) / (1 - plateau));
			const falloff = t * t * (3 - 2 * t);
			const i = (y * 64 + x) * 4 + channel;
			const before = data[i];
			const after = Math.min(1, Math.max(0, before + amount * falloff));
			if (after === before) continue;
			data[i] = after;
			next[i] = after;
			if (channel === PRESENCE) this.present += after - before;
			if (channel === SATURATION) this.wetTotal += after - before;
		}
		grow(this.active, box);
		grow(this.touched, box);
		this.pack();
	}
	/** Hold a flame near the sheet. Heat, not char — the burning is the field's job. */
	ignite(u, v, radius = .06, amount = 1) {
		this.paint(HEAT, u, v, radius, amount);
	}
	/** Wet the sheet. Saturation wicks along the fibre from wherever it lands. */
	wet(u, v, radius = .08, amount = .9) {
		this.paint(SATURATION, u, v, radius, amount);
	}
	/**
	* Take the paper away along a path: a tear, a cut, a punched hole.
	*
	* Presence only ever decreases. A sheet does not grow back, and a paint op
	* that could raise it would make every burn reversible by accident.
	*/
	cut(u0, v0, u1, v1, width = .02) {
		const steps = Math.max(1, Math.ceil(Math.hypot(u1 - u0, v1 - v0) * 64));
		for (let s = 0; s <= steps; s++) {
			const t = s / steps;
			this.paint(PRESENCE, u0 + (u1 - u0) * t, v0 + (v1 - v0) * t, width, -1, .5);
		}
	}
	/** Punch a hole. The middle of the sheet, which a fixed-topology mesh cannot do. */
	punch(u, v, radius = .04) {
		this.paint(PRESENCE, u, v, radius, -1, .5);
	}
	/**
	* Advance the field by a frame's worth of real time.
	*
	* Fixed steps from an accumulator, so the same simulated second is the same
	* fire at any frame rate. A sheet nothing is happening to returns at once
	* and visits no cells at all — which is the condition for keeping this on
	* the main thread, and the thing the first version could not do: an
	* untouched sheet cost exactly what a burning one did.
	*/
	step(delta) {
		this.visited = 0;
		this.consumedLength = 0;
		if (delta <= 0) {
			this.stats = {
				...this.stats,
				charred: 0,
				consumed: 0,
				wetted: 0
			};
			return this.stats;
		}
		if (this.asleep) {
			this.accumulator = 0;
			this.frontLength = 0;
			this.stats = {
				...this.stats,
				front: 0,
				charred: 0,
				consumed: 0,
				wetted: 0
			};
			return this.stats;
		}
		this.accumulator = Math.min(this.accumulator + delta, FIXED_DT * MAX_STEPS_PER_FRAME);
		let charred = 0;
		let consumed = 0;
		let wetted = 0;
		let front = 0;
		let stepped = false;
		while (this.accumulator >= .008333333333333333 && !this.asleep) {
			this.accumulator -= FIXED_DT;
			this.steps++;
			stepped = true;
			const done = this.substep();
			charred += done.charred;
			consumed += done.consumed;
			wetted += done.wetted;
			front = done.front;
		}
		this.pack();
		const n = 4096;
		this.stats = {
			front: stepped ? front / n : this.stats.front,
			charred,
			consumed,
			wetted,
			saturation: this.wetTotal / n,
			remaining: this.present / n
		};
		return this.stats;
	}
	/**
	* One fixed step of diffusion and reaction, over the active region only.
	*
	* The region is the box around every cell that could change, grown by one
	* cell because diffusion reaches exactly one neighbour per step. Cells
	* outside it are at rest and read-only here — their neighbours may read
	* them, and nothing writes them.
	*
	* Written into `next` and copied back over the same region, rather than
	* swapping the two buffers. A swap needs both buffers to agree everywhere
	* the step did not write, and a region that SHRINKS breaks that: a cell the
	* last step wrote into one buffer still holds an older value in the other.
	* Copying the region back keeps them identical outside it, for the cost of
	* the region itself — which is the cost that matters, since it is zero on
	* a sheet at rest rather than a whole grid every step.
	*/
	substep() {
		const { data, next, tinder, o } = this;
		const heat = this.heat;
		const water = this.water;
		const size = 64;
		const last = 63;
		const dt = FIXED_DT;
		const region = {
			x0: Math.max(0, this.active.x0 - 1),
			y0: Math.max(0, this.active.y0 - 1),
			x1: Math.min(last, this.active.x1 + 1),
			y1: Math.min(last, this.active.y1 + 1)
		};
		const awake = EMPTY();
		let charred = 0;
		let consumed = 0;
		let wetted = 0;
		let front = 0;
		const { frontCells, consumedCells } = this;
		const hd = heat.diagonal;
		const wd = water.diagonal;
		for (let y = region.y0; y <= region.y1; y++) {
			const hasN = y < region.y1;
			const hasS = y > region.y0;
			for (let x = region.x0; x <= region.x1; x++) {
				this.visited++;
				const i = y * size + x;
				const b = i * 4;
				const presence = data[b + PRESENCE];
				if (presence <= 0) {
					this.wetTotal -= data[b + SATURATION];
					next[b + HEAT] = 0;
					next[b + SATURATION] = 0;
					next[b + CHAR] = data[b + CHAR];
					next[b + PRESENCE] = 0;
					continue;
				}
				const hasE = x < region.x1;
				const hasW = x > region.x0;
				const e = hasE ? i + 1 : i;
				const w = hasW ? i - 1 : i;
				const n = hasN ? i + size : i;
				const s = hasS ? i - size : i;
				const hd1 = hd > 0 ? hasN && hasE ? i + size + 1 : i : hasN && hasW ? i + size - 1 : i;
				const hd2 = hd > 0 ? hasS && hasW ? i - size - 1 : i : hasS && hasE ? i - size + 1 : i;
				const wd1 = wd > 0 ? hasN && hasE ? i + size + 1 : i : hasN && hasW ? i + size - 1 : i;
				const wd2 = wd > 0 ? hasS && hasW ? i - size - 1 : i : hasS && hasE ? i - size + 1 : i;
				const me = e * 4;
				const mw = w * 4;
				const mn = n * 4;
				const ms = s * 4;
				const pe = Math.min(presence, data[me + PRESENCE]);
				const pw = Math.min(presence, data[mw + PRESENCE]);
				const pn = Math.min(presence, data[mn + PRESENCE]);
				const ps = Math.min(presence, data[ms + PRESENCE]);
				const h0 = data[b + HEAT];
				const h1 = hd1 * 4;
				const h2 = hd2 * 4;
				let h = h0 + heat.ax * ((data[me + HEAT] - h0) * pe + (data[mw + HEAT] - h0) * pw) + heat.ay * ((data[mn + HEAT] - h0) * pn + (data[ms + HEAT] - h0) * ps) + heat.ad * ((data[h1 + HEAT] - h0) * Math.min(presence, data[h1 + PRESENCE]) + (data[h2 + HEAT] - h0) * Math.min(presence, data[h2 + PRESENCE]));
				h -= h * o.cooling * dt;
				const sat = data[b + SATURATION];
				const w1 = wd1 * 4;
				const w2 = wd2 * 4;
				let g = sat + water.ax * ((data[me + SATURATION] - sat) * pe + (data[mw + SATURATION] - sat) * pw) + water.ay * ((data[mn + SATURATION] - sat) * pn + (data[ms + SATURATION] - sat) * ps) + water.ad * ((data[w1 + SATURATION] - sat) * Math.min(presence, data[w1 + PRESENCE]) + (data[w2 + SATURATION] - sat) * Math.min(presence, data[w2 + PRESENCE]));
				if (g > 0 && h > 0) {
					const boiled = Math.min(g, h * o.wetResistance * dt);
					g -= boiled;
					h -= boiled / o.wetResistance;
				}
				g -= g * o.drying * dt;
				const char = data[b + CHAR];
				let c = char;
				const threshold = tinder[i] * IGNITION;
				if (h > threshold && g < .25) {
					const made = Math.min(1 - c, o.charRate * (h - threshold) * dt);
					if (made > 0) {
						c += made;
						h += made * o.combustion;
						if (char < .5 && c >= .5) charred++;
					}
				}
				let p = presence;
				if (c > .85) {
					p = Math.max(0, p - o.consumeRate * (c - .85) * dt);
					if (p <= 0) {
						consumed++;
						consumedCells[this.consumedLength++] = i;
					}
				}
				h = Math.min(1, Math.max(0, h));
				g = Math.min(1, Math.max(0, g));
				c = Math.min(1, c);
				if (g > sat + 1e-6) wetted++;
				if (p > .15 && c > .08 && c < .92 && h > .1) frontCells[front++] = i;
				next[b + CHAR] = c;
				next[b + SATURATION] = g;
				next[b + HEAT] = h;
				next[b + PRESENCE] = p;
				this.present += p - presence;
				this.wetTotal += g - sat;
				if (h > REST || g > REST || c > .85 && p > 0) {
					if (x < awake.x0) awake.x0 = x;
					if (x > awake.x1) awake.x1 = x;
					if (y < awake.y0) awake.y0 = y;
					if (y > awake.y1) awake.y1 = y;
				}
			}
		}
		for (let y = region.y0; y <= region.y1; y++) {
			const from = (y * size + region.x0) * 4;
			const to = (y * size + region.x1 + 1) * 4;
			data.set(next.subarray(from, to), from);
		}
		grow(this.touched, region);
		this.active = awake;
		this.frontLength = front;
		return {
			charred,
			consumed,
			wetted,
			front
		};
	}
	/** Quantise everything touched since the last pack, and mark it uploadable. */
	pack() {
		const t = this.touched;
		if (t.x0 > t.x1) return;
		const { data, pixels } = this;
		for (let y = t.y0; y <= t.y1; y++) {
			const from = (y * 64 + t.x0) * 4;
			const to = (y * 64 + t.x1 + 1) * 4;
			for (let k = from; k < to; k++) pixels[k] = Math.round(data[k] * 255);
		}
		this.touched = EMPTY();
		this.revision++;
	}
};
/** Grow a box to include another. */
function grow(into, box) {
	if (box.x0 > box.x1) return;
	if (into.x0 > into.x1) {
		into.x0 = box.x0;
		into.y0 = box.y0;
		into.x1 = box.x1;
		into.y1 = box.y1;
		return;
	}
	if (box.x0 < into.x0) into.x0 = box.x0;
	if (box.y0 < into.y0) into.y0 = box.y0;
	if (box.x1 > into.x1) into.x1 = box.x1;
	if (box.y1 > into.y1) into.y1 = box.y1;
}
// packages/paperlab/src/fx/emission.ts
/**
* How bright fire is, in one unit: **multiples of paper white.**
*
* There is exactly one quantitative claim to make about
* what fire must look like — an ember is 4–8× brighter than the whitest paper
* in the frame, which is what makes a bloom pass spread it and a tone curve
* roll it to white. Everything else about the look is a colour or a
* millimetre; this is the only number, and it is the one the first fire got
* wrong twice.
*
* It got it wrong twice because until this file there was **no way to say it.**
* The same claim was authored four different ways:
*
*   - `plEmberRamp` (`surface/compose.ts`) as sRGB hex through `plLinear`,
*     scaled by a `DamageLook` multiplier;
*   - `particlePresets.ember` as a raw linear triple, `[12, 4.2, 0.9]`;
*   - the fluid's render pass as a `glow` curve times a blackbody;
*   - and the bloom threshold as one absolute constant, 3.6.
*
* Four conventions, one threshold, and nothing converting between them. The
* consequence was not that a number was slightly off. It was that **being 2×
* under was invisible**: the fluid's flames — the biggest light in the frame —
* peaked at a scene luminance of 1.68 against a threshold of 3.6, so they
* never bloomed at all, and turning bloom on at the burn's peak changed 648 of
* 960,000 pixels. Nobody could have seen that without doing this file's
* arithmetic by hand, and somebody eventually did, in a review.
*
* So: emitters are authored HERE, in multiples of {@link PAPER_WHITE}, and
* `emission.test.ts` asserts that each one lands in the band the spec asks
* for. A number that drifts out of range now fails a test instead of waiting
* for an afternoon with a screenshot and a calculator.
*
* Nothing in this file imports anything. It is the unit, so it has to be
* readable from the sheet's shader constants, from a particle preset and from
* the post pass alike — and `FxPostPass` is the only file in `paperlab/fx`
* allowed to name `postprocessing`, so the threshold cannot live there and
* still be public (see `boundary.test.ts`).
*/
/**
* Rec. 709 luminance weights.
*
* Not an aesthetic choice: this is what `postprocessing`'s bloom pass
* measures a pixel's brightness with, so it is what "brighter than paper"
* has to mean for the threshold to do what it says.
*/
const LUMA = [
	.2126,
	.7152,
	.0722
];
/**
* The scene luminance of the brightest paper any built-in preset lights.
*
* **Measured, not chosen.** A clean sheet was photographed under every preset
* with bloom on and bloom off, stepping the threshold until the two pictures
* were identical: most presets are safe from 0.8–0.9, `studio` from 1.1, and
* `window` — the brightest — only from 1.6. The brightest preset has to set
* this, because a threshold that lets paper bloom under any preset brings back
* the painted-glow failure of the first fire.
*
* Re-measure it with `pnpm test:fire-look` if a preset's lighting changes.
*/
const PAPER_WHITE = 1.6;
/**
* The bloom threshold, in scene luminance before the tone curve.
*
* Paper white plus headroom for a highlight at a grazing angle that the test
* camera does not happen to see. Stated as a multiple so that the reason for
* the number survives: it is not "3.6", it is "clear of the brightest paper".
*
* **Do not lower it to make fire bloom.** That is the wrong end of the
* problem, and a visual review that found the fluid's flames under it said so:
* `window`'s paper blooms from 1.6, so lowering the threshold blooms paper,
* which is the painted glow again. Raise what the fire EMITS.
*/
const FX_BLOOM_THRESHOLD = PAPER_WHITE * 2.25;
/**
* What the spec asks a glowing part of a fire to reach, in multiples of paper
* white. The band `emission.test.ts` holds every emitter to.
*/
const FIRE_GLOW = [4, 8];
/** One sRGB channel (0..1) to linear. The transfer function, not a gamma. */
function srgbToLinear(c) {
	return c <= .04045 ? c / 12.92 : ((c + .055) / 1.055) ** 2.4;
}
/** Rec. 709 luminance of a linear colour. */
function luminance(c) {
	return c[0] * LUMA[0] + c[1] * LUMA[1] + c[2] * LUMA[2];
}
/** How many times paper white a linear colour is — the inverse of {@link emit}. */
function timesPaperWhite(c) {
	return luminance(c) / PAPER_WHITE;
}
/**
* An emissive colour, authored as a hue and a brightness.
*
* `srgb` is the colour it should LOOK — the ordinary 0..1 sRGB you would pick
* in a colour picker — and `times` is how many times paper white it should
* BE. The two are independent on purpose: hue is a judgement about fire, and
* brightness is a number the spec fixes and a test can check. Authoring them
* together in one linear triple is what let `[12, 4.2, 0.9]` sit at 3.5×
* paper white under a comment claiming it cleared 4×.
*
* The returned triple has exactly `times * PAPER_WHITE` luminance, so it can
* be handed straight to a shader.
*/
function emit(srgb, times) {
	const linear = [
		srgbToLinear(srgb[0]),
		srgbToLinear(srgb[1]),
		srgbToLinear(srgb[2])
	];
	const lum = luminance(linear);
	if (lum <= 1e-6) return [
		0,
		0,
		0
	];
	const gain = times * PAPER_WHITE / lum;
	return [
		linear[0] * gain,
		linear[1] * gain,
		linear[2] * gain
	];
}
/** `emit` from a `#rrggbb` string, for colours sampled off a reference still. */
function emitHex(hex, times) {
	const n = Number.parseInt(hex.replace("#", ""), 16);
	return emit([
		(n >> 16 & 255) / 255,
		(n >> 8 & 255) / 255,
		(n & 255) / 255
	], times);
}
/**
* The FLAME HEAT that counts as the hottest gas in a flame — the heat burning
* made (see `REACT`), which is what a flame's colour is drawn from.
*
* It has no natural ceiling, so the render pass needs a reference before
* "hot" can mean anything. Every band in `RENDER_FRAGMENT`
* is a fraction of this, which is what gives a flame a core, a body and a
* tip instead of one saturated colour.
*
* It is NOT independent of the solver's `cooling` and heat terms: this is a
* reference temperature, and they decide how much gas ever reaches it.
* `pnpm test:fire-budget` is what holds the pair honest.
*
* 0.65, measured: inside a flame (where its soot is visible) flame heat runs
* 0.17 / 0.27 / 0.40 / 0.48 at the 10th / 50th / 90th / 99th percentile.
* At 0.4 most of the flame sat past the core's threshold and was 36%
* near-white; at 0.8 all of it sat in the tip's band and was 93% orange.
* 0.65 puts the median in the body and only the top few percent in the core.
*/
const FIRE_HEAT_SCALE = .65;
/**
* The soot density that counts as a full flame.
*
* Soot is what the render pass draws a flame FROM — its outline, its opacity,
* how much light it can give — while temperature only picks the colour (see
* `RENDER_FRAGMENT`). Like the heat, the solver's soot has no natural unit,
* so this is the reference: `tip.from` is a fraction of it. At 1 the soot's
* 90th percentile (~1.4) was already past it, so every tongue was solid to
* its edge with a hard outline; 3 leaves the thin parts room to fade.
*/
const FIRE_SOOT_SCALE = 3;
/**
* How strongly light past {@link FX_BLOOM_THRESHOLD} spreads.
*
* It lives beside the threshold because the two are one setting: bloom is a
* multiplier on whatever clears the threshold, so its right value depends
* entirely on how much fire is authored above it. With a core authored to
* over-expose, 0.55 was the most the black stage could take; the flame of
* {@link FIRE_ZONES} authors none of it past the
* threshold, and 1.25 is the tune for it. `pnpm test:fire-budget` holds the
* stage black and the paper unbloomed whatever this is set to.
*/
const FX_BLOOM = 1.25;
/**
* How much darker a flame's mid-tones are than a linear ramp would make them.
*
* A gamma on the normalised temperature. 1 is the ramp as the solver hands it
* over; above 1 the body falls away from the core faster, below 1 mid
* temperatures are lifted up the emission ramp. It was 1.15 while the gradient
* of temperature WAS the look; now that the sheets and the outline carry the
* contrast, 0.9 gives fuller tongues and a little more amber and yellow.
*/
const FIRE_CONTRAST = .9;
/**
* How opaque flame gas must be before it glows at full strength, 0..1.
*
* Soot emits and absorbs together, so thin gas should glow in proportion to
* how much of the background it covers; at a low value a nearly transparent
* tip still emits fully and turns cream paper salmon, at a high value every
* dim edge fades out before it can show its deep orange.
*/
const FIRE_THIN = .55;
/**
* The tune made in `/fx-lab`, and the source of truth for how a
* flame looks: the lab starts from it and `/hands` inherits it. A gentler
* flame than the one it replaced — every zone sits under the bloom threshold,
* so its glow comes from the bloom's strength ({@link FX_BLOOM}) spreading
* the brightest gas, not from a core authored to over-expose. The values it
* replaced, measured against Flame_base.png, are in the history of this file.
*/
const FIRE_ZONES = {
	root: {
		color: "#3b6bff",
		amount: .01,
		reach: .39
	},
	core: {
		color: "#fff7d4",
		glow: 2.1,
		from: .63
	},
	body: {
		color: "#ffcf3a",
		glow: .8
	},
	tip: {
		color: "#ff9e2c",
		glow: .21,
		from: 0,
		to: .5,
		softness: .02,
		tearing: .64
	}
};
/** The defaults with `input` laid over them, zone by zone. */
function fireZones(input) {
	return {
		root: {
			...FIRE_ZONES.root,
			...input?.root
		},
		core: {
			...FIRE_ZONES.core,
			...input?.core
		},
		body: {
			...FIRE_ZONES.body,
			...input?.body
		},
		tip: {
			...FIRE_ZONES.tip,
			...input?.tip
		}
	};
}
/** A `#rrggbb` colour as linear RGB — what a shader multiplies light by. */
function hexToLinear(hex) {
	const n = Number.parseInt(hex.replace("#", ""), 16);
	return [
		srgbToLinear((n >> 16 & 255) / 255),
		srgbToLinear((n >> 8 & 255) / 255),
		srgbToLinear((n & 255) / 255)
	];
}
// packages/paperlab/src/fx/flames.ts
/** 10 and 40 mm, in world units: a default sheet is one unit (210 mm) across. */
const FLAME_HEIGHT = [10 / 210, 40 / 210];
/** Below this there is no gas to burn, whatever the edge is doing. */
const FLAME_HEAT = .22;
/** A millimetre of A4, in field cells (one cell is ~3.3 mm). */
const MM = 63 / 210;
const scratchA = {
	x: 0,
	y: 0,
	z: 0
};
/**
* Fill `out` with up to `max` flames for the field as it stands at `time`.
* Returns how many. `out` is reused and grown, never shrunk.
*
* Not one flame per stretch of rim — that was a crown. A living, uneven
* ring: a noise field around the rim, drifting in time, decides where the
* fire gathers. Where it is strong there are clusters of tall tongues with
* short ones packed beside them; where it is weak, short licks and gaps.
* Which cells carry a flame is redrawn every fraction of a second, and each
* flame has its own life that fades it in and out, so clusters break apart
* and re-form rather than standing still. All of it is a pure function of
* the field and the time: the same burn stands the same flames.
*/
function flameAnchors(field, locate, max, out, time = field.time) {
	if (max <= 0 || field.frontCount === 0) return 0;
	const size = field.size;
	const last = size - 1;
	const data = field.data;
	const rim = [];
	let cx = 0;
	let cy = 0;
	for (let y = 1; y < last; y++) for (let x = 1; x < last; x++) {
		const cell = y * size + x;
		if (data[cell * 4 + HEAT] < .22 || data[cell * 4 + PRESENCE] < .5) continue;
		if (data[(cell - 1) * 4 + PRESENCE] >= .5 && data[(cell + 1) * 4 + PRESENCE] >= .5 && data[(cell - size) * 4 + PRESENCE] >= .5 && data[(cell + size) * 4 + PRESENCE] >= .5) continue;
		rim.push(cell);
		cx += x;
		cy += y;
	}
	if (rim.length === 0) return 0;
	cx /= rim.length;
	cy /= rim.length;
	const angle = (cell) => Math.atan2((cell / size | 0) - cy, cell % size - cx);
	rim.sort((a, b) => angle(a) - angle(b) || a - b);
	const picks = [];
	for (const cell of rim) {
		const seed = hash2(cell, 1);
		const a = angle(cell);
		const cluster = clamp01(.62 * noise2(Math.cos(a) * 1.6 + time * .42, Math.sin(a) * 1.6 - time * .17) + .38 * noise2(Math.cos(a) * 4.1 - time * .73 + 7.3, Math.sin(a) * 4.1 + time * .31) - .12);
		if (hash2(cell, Math.floor(time * 1.4 + seed * 10) + 7) > .38 + .55 * cluster) continue;
		const breath = noise1(time * .9 + seed * 31);
		if (breath < .16) continue;
		const life = .3 + .7 * smoothstep(.16, .5, breath);
		picks.push({
			cell,
			seed,
			cluster,
			life,
			along: (hash2(cell, 5) - .5) * 3,
			scale: 1
		});
		if (cluster > .5) {
			const extra = cluster > .72 ? 2 : 1;
			for (let k = 0; k < extra; k++) {
				const side = hash2(cell, 11 + k);
				picks.push({
					cell,
					seed: hash2(cell, 21 + k),
					cluster,
					life: life * (.6 + .4 * side),
					along: (side < .5 ? -1 : 1) * (1.5 + 3 * hash2(cell, 31 + k)),
					scale: .4 + .45 * hash2(cell, 41 + k)
				});
			}
		}
	}
	picks.sort((p, q) => q.cluster * .7 + q.seed * .3 - (p.cluster * .7 + p.seed * .3) || p.cell - q.cell);
	const count = Math.min(max, picks.length);
	let n = 0;
	for (let i = 0; i < count; i++) {
		const pick = picks[i];
		const cell = pick.cell;
		const x = cell % size;
		const y = cell / size | 0;
		const gx = data[(cell + 1) * 4 + PRESENCE] - data[(cell - 1) * 4 + PRESENCE];
		const gy = data[(cell + size) * 4 + PRESENCE] - data[(cell - size) * 4 + PRESENCE];
		const gl = Math.hypot(gx, gy) || 1;
		const shift = pick.along * MM / last;
		const u = x / last + -gy / gl * shift;
		const v = y / last + gx / gl * shift;
		const at = locate(u, v);
		if (!at) continue;
		const rx = at.x;
		const ry = at.y;
		const rz = at.z;
		const toward = locate(u + gx / gl / last, v + gy / gl / last);
		let upper = 0;
		scratchA.x = 0;
		scratchA.y = 0;
		scratchA.z = 0;
		if (toward) {
			const l = Math.hypot(toward.x - rx, toward.y - ry, toward.z - rz) || 1;
			scratchA.x = (toward.x - rx) / l;
			scratchA.y = (toward.y - ry) / l;
			scratchA.z = (toward.z - rz) / l;
			upper = scratchA.y;
		}
		const heat = data[cell * 4 + HEAT];
		const hot = Math.sqrt(Math.min(1, (heat - FLAME_HEAT) / .35));
		const rim = .35 + .65 * (.5 + .5 * upper);
		const height = (FLAME_HEIGHT[0] + (FLAME_HEIGHT[1] - FLAME_HEIGHT[0]) * hot) * rim * (.2 + 1.3 * pick.cluster ** 1.4) * (.6 + .8 * pick.seed) * pick.life * pick.scale;
		let anchor = out[n];
		if (!anchor) {
			anchor = {
				x: 0,
				y: 0,
				z: 0,
				height: 0,
				width: 0,
				seed: 0,
				heat: 0,
				upper: 0,
				nx: 0,
				ny: 0,
				nz: 0
			};
			out[n] = anchor;
		}
		anchor.nx = scratchA.x;
		anchor.ny = scratchA.y;
		anchor.nz = scratchA.z;
		anchor.x = rx;
		anchor.y = ry;
		anchor.z = rz;
		anchor.height = Math.min(FLAME_HEIGHT[1], height);
		anchor.width = anchor.height * (.32 + .3 * hash2(cell, 3));
		anchor.seed = pick.seed;
		anchor.heat = hot;
		anchor.upper = upper;
		n++;
	}
	if (n >= 3 && variation(out, n) < .4) for (let i = 0; i < n; i++) {
		const a = out[i];
		a.height = Math.min(FLAME_HEIGHT[1], a.height * (.3 + 1.4 * hash2(Math.floor(a.seed * 1e6), 9)));
		a.width = a.height * (.32 + .3 * hash2(Math.floor(a.seed * 1e6), 3));
	}
	return n;
}
/** Coefficient of variation of the first `n` heights. */
function variation(anchors, n) {
	let sum = 0;
	for (let i = 0; i < n; i++) sum += anchors[i].height;
	const mean = sum / n;
	if (!(mean > 0)) return 0;
	let sq = 0;
	for (let i = 0; i < n; i++) sq += (anchors[i].height - mean) ** 2;
	return Math.sqrt(sq / n) / mean;
}
function clamp01(x) {
	return x < 0 ? 0 : x > 1 ? 1 : x;
}
function smoothstep(a, b, x) {
	const t = clamp01((x - a) / (b - a));
	return t * t * (3 - 2 * t);
}
/** A seeded hash of two integers, 0..1. */
function hash2(a, b) {
	let h = Math.imul(a ^ Math.imul(b, 668265261), 2654435761) >>> 0;
	h ^= h >>> 15;
	h = Math.imul(h, 2246822519) >>> 0;
	h ^= h >>> 13;
	return (h >>> 0) / 4294967296;
}
/** Value noise in two dimensions. */
function noise2(x, y) {
	const ix = Math.floor(x);
	const iy = Math.floor(y);
	let fx = x - ix;
	let fy = y - iy;
	fx = fx * fx * (3 - 2 * fx);
	fy = fy * fy * (3 - 2 * fy);
	const h = (i, j) => hash2(i * 73856093, j * 19349663 + 7);
	const a = h(ix, iy) + (h(ix + 1, iy) - h(ix, iy)) * fx;
	return a + (h(ix, iy + 1) + (h(ix + 1, iy + 1) - h(ix, iy + 1)) * fx - a) * fy;
}
/**
* How much a flame has puffed up at a moment — the same function the flame
* shader runs, so the fire light flickers WITH the flames rather than beside
* them. Value noise, 10–15 Hz, seeded per flame: neighbours never move
* in step, and nothing is a sine.
*/
function flamePuff(seed, time) {
	return .72 + .28 * noise1(time * 12.5 + seed * 37) + .12 * (noise1(time * 23 + seed * 11) - .5);
}
function hash1(n) {
	const s = Math.sin(n) * 43758.5453;
	return s - Math.floor(s);
}
function noise1(x) {
	const i = Math.floor(x);
	let f = x - i;
	f = f * f * (3 - 2 * f);
	return hash1(i) + (hash1(i + 1) - hash1(i)) * f;
}
// packages/paperlab/src/fx/quality.ts
/**
* What an effect is allowed to cost to SHOW, per device class.
*
* Presentation only, deliberately. The simulation is not tiered: every device
* runs the same damage field on the same grid at the same timestep, so every
* device gets the same fire — which is also the only way a burn can be shared
* or replayed and come out the same. See the note at the top of
* `fx/field.ts`.
*
* That is a correction. The first version of this table tiered the field's
* grid size and its substep count as two independent knobs, and they are not
* independent: with explicit diffusion, halving the cell size quadruples the
* cells AND the steps stability needs, so the same fire costs N⁴ — the 128
* grid was sixteen times the 64 one. What the table actually produced was a
* fire whose SPEED depended on the device. It is the same shape of mistake as
* the `stage/quality.ts` knob this file's first preamble warned about, made
* one file over.
*
* What remains here is what a weaker device can genuinely show less of
* without the effect meaning something different: how many particles are in
* the air, how many sounds play at once, and how finely a burnt edge is drawn.
* A knob belongs here only when something reads it.
*/
const fxQualityNames = [
	"auto",
	"low",
	"medium",
	"high"
];
const fxQualityTiers = {
	/** A desktop GPU, or a phone that has measured its way up here. */
	high: {
		particles: 2e3,
		voices: 16,
		detail: 1,
		bloomScale: 1,
		flames: 64,
		caps: {
			ember: 200,
			smoke: 200,
			ash: 120
		},
		haze: 2,
		fluid: {
			velocity: [192, 256],
			dye: [384, 512],
			iterations: 36
		}
	},
	/** The default worth aiming at: a recent phone, or an integrated laptop GPU. */
	medium: {
		particles: 900,
		voices: 10,
		detail: 1,
		bloomScale: 1,
		flames: 36,
		caps: {
			ember: 80,
			smoke: 80,
			ash: 60
		},
		haze: 0,
		fluid: {
			velocity: [144, 192],
			dye: [288, 384],
			iterations: 30
		}
	},
	/**
	* A throttled phone with the camera and the tracker already running, which
	* is the realistic case rather than the pessimistic one. The fire is the
	* same fire; the shower is thinner, fewer crackles overlap, and its edge is
	* the grid's own.
	*/
	low: {
		particles: 350,
		voices: 6,
		detail: 0,
		bloomScale: .5,
		flames: 16,
		caps: {
			ember: 30,
			smoke: 30,
			ash: 20
		},
		haze: 0,
		fluid: {
			velocity: [96, 128],
			dye: [192, 256],
			iterations: 20
		}
	}
};
/** Where `auto` starts before anything has been measured. */
const FX_INITIAL_TIER = "medium";
const FX_TIER_ORDER = [
	"low",
	"medium",
	"high"
];
function fxQualityFor(name) {
	return fxQualityTiers[name === "auto" ? FX_INITIAL_TIER : name];
}
export { PRESENCE as A, srgbToLinear as C, FIELD_SIZE as D, DamageField as E, FIXED_DT as O, luminance as S, CHAR as T, PAPER_WHITE as _, fxQualityTiers as a, fireZones as b, flamePuff as c, FIRE_HEAT_SCALE as d, FIRE_SOOT_SCALE as f, FX_BLOOM_THRESHOLD as g, FX_BLOOM as h, fxQualityNames as i, SATURATION as j, HEAT as k, FIRE_CONTRAST as l, FIRE_ZONES as m, FX_TIER_ORDER as n, FLAME_HEIGHT as o, FIRE_THIN as p, fxQualityFor as r, flameAnchors as s, FX_INITIAL_TIER as t, FIRE_GLOW as u, emit as v, timesPaperWhite as w, hexToLinear as x, emitHex as y };
