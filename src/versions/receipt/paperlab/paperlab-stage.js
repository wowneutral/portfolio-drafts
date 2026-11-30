// Paperlab by Noor Mtir (github.com/NourMtir0722/Paperlab), Apache-2.0. Bundled build, copied unmodified; see NOTICE and LICENSE beside this file.
import { A as usePrefersReducedMotion, Bt as number, Ht as string, Lt as ZodObject, N as resolveLighting, Rt as _enum, S as resolveConfig, Vt as object, _ as ReleaseContextOnUnmount, b as cssColorOr, d as getWalkPath, f as walkPathSchema, g as CANVAS_SHADOWS, i as diffConfig, j as LightRig, mt as lightingNames, o as PaperFieldMesh, pt as lightSchema, s as getLayout, u as createWalkPath, y as PaperLighting, yt as paperConfigSchema, zt as boolean } from "./paperlab-agent-payload.js";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Component, Suspense, lazy, useCallback, useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { jsx, jsxs } from "react/jsx-runtime";
import { useGLTF } from "@react-three/drei";
import { clone } from "three/examples/jsm/utils/SkeletonUtils.js";
// packages/paperlab/src/stage/camera.ts
/**
* Where to put the camera on a walk.
*
* `fitCamera` in field/framing.ts solves a different problem — get every
* sheet inside the frustum — and solving it here would produce the neutral
* three-quarter product shot that stage mode exists to avoid. These are
* SHOTS: a camera stationed relative to the walking figure, framing the
* space rather than the objects, with the vanishing point doing the work.
*/
const shotNames = [
	"follow",
	"lead",
	"low",
	"wide"
];
const shotSchema = object({
	shot: _enum(shotNames).default("follow"),
	/**
	* How far the camera stands off the figure ALONG the walk, world units.
	* `wide` reads it as how far back it stands; how far it steps aside is
	* derived from the paper, since that is what it has to clear.
	*/
	distance: number().min(.2).max(40).default(4.5),
	/** Multiplier on the shot's natural camera height. 1 is as designed. */
	height: number().min(0).max(6).default(1),
	/** How far up the walk the camera looks past the figure, world units. */
	lookAhead: number().min(0).max(40).default(7),
	/** Sideways step off the walk line, world units. Positive is the walker's left. */
	offset: number().min(-20).max(20).default(0)
});
/** Camera height per shot, as a multiple of the figure's own height. */
const EYE = {
	follow: .95,
	lead: .95,
	low: .12,
	wide: 1.1
};
/** Where each shot aims: a blend of the figure's height and the paper's. */
const AIM = {
	follow: {
		figure: .62,
		paper: .3
	},
	lead: {
		figure: .62,
		paper: .1
	},
	low: {
		figure: 0,
		paper: .62
	},
	wide: {
		figure: .62,
		paper: .2
	}
};
/**
* A point measured in DISTANCE along the walk rather than normalized `s`,
* extrapolating straight past either end of an open path. Without that, a
* following camera at the start of a walk would clamp onto the figure's own
* feet instead of standing back off it.
*/
/** How far `wide` stands off the walk line, as a multiple of the paper's height. */
const WIDE_STANDOFF = 1.5;
/** A tall banner runs about five times the height of the person beside it. */
const DEFAULT_PAPER_RATIO = 4.9;
function resolveScale(scale) {
	if (typeof scale === "number") return {
		figure: scale,
		paper: scale * DEFAULT_PAPER_RATIO
	};
	return scale;
}
function walkPoint(path, distance) {
	if (path.length === 0) return path.pointAt(0);
	if (path.closed) return path.pointAt(distance / path.length);
	if (distance < 0) {
		const [x, z] = path.pointAt(0);
		const [tx, tz] = path.tangentAt(0);
		return [x + tx * distance, z + tz * distance];
	}
	if (distance > path.length) {
		const over = distance - path.length;
		const [x, z] = path.pointAt(1);
		const [tx, tz] = path.tangentAt(1);
		return [x + tx * over, z + tz * over];
	}
	return path.pointAt(distance / path.length);
}
/** Normal at a distance along the walk, extrapolation included. */
function walkNormal(path, distance) {
	if (path.length === 0) return path.normalAt(0);
	if (path.closed) return path.normalAt(distance / path.length);
	return path.normalAt(Math.min(Math.max(distance, 0), path.length) / path.length);
}
/**
* Station the camera for a figure that has walked `walked` units along the
* path. Every height is expressed as a multiple of something in the frame —
* the body, or the paper — so a shot holds its composition when the stage is
* rescaled rather than needing to be re-tuned.
*
* `scale` accepts a bare number for the figure's height, in which case the
* paper is assumed to be the banner-ish proportion of it.
*/
function stageCamera(path, walked, scale, options) {
	const { figure, paper } = resolveScale(scale);
	const eye = figure * EYE[options.shot] * options.height;
	const aim = figure * AIM[options.shot].figure + paper * AIM[options.shot].paper;
	let station;
	let mark;
	if (options.shot === "lead") {
		station = walked + options.distance;
		mark = walked;
	} else if (options.shot === "wide") {
		station = walked - options.distance;
		mark = walked;
	} else {
		station = walked - options.distance;
		mark = walked + options.lookAhead;
	}
	const [sx, sz] = walkPoint(path, station);
	const [mx, mz] = walkPoint(path, mark);
	const [nx, nz] = walkNormal(path, station);
	const step = options.offset + (options.shot === "wide" ? paper * WIDE_STANDOFF : 0);
	return {
		position: [
			sx + nx * step,
			eye,
			sz + nz * step
		],
		target: [
			mx,
			aim,
			mz
		]
	};
}
// packages/paperlab/src/stage/gait.ts
/**
* The figure — a silhouette walking the path. It exists for one reason:
* SCALE. A banner is just a rectangle until there is a body beside it, and
* every reference image for this mode is carried by one small dark shape
* that never competes for attention.
*
* Which is also why the model is deliberately crude. At the size the figure
* reads on screen it is forty pixels of unlit black; fidelity buys nothing,
* and the CONTACT SHADOW does the work of selling the floor. So: procedural
* gait, capsule limbs, no rig, no asset, no download. Pure math here (it
* tests in node); the meshes live in Figure.tsx.
*/
const figureSchema = object({
	/** Standing height in world units — the scale reference the whole stage is read against. */
	height: number().min(.5).max(4).default(1.75),
	/** World units per second along the walk. A relaxed indoor pace is ~1.2. */
	speed: number().min(0).max(4).default(1.2),
	/** Stride length as a fraction of height — how far one step carries. */
	stride: number().min(.1).max(1).default(.42),
	/** Arm swing, 0..1. Drop it toward 0 for hands-in-pockets stillness. */
	swing: number().min(0).max(1).default(1),
	/** Silhouette color. Near-black by default: it should read as an absence, not an object. */
	color: string().default("#0a0a0c").describe("color"),
	/**
	* How the figure takes light.
	*
	* `silhouette` is the flat unlit shape this mode was built around: the
	* nave is lit from behind, and a shape that reads as an absence never
	* competes with the paper for attention.
	*
	* `shaded` hands the figure to the rig instead — its own materials, lit
	* by the key and the studio light, so a backlit hall gives it a rim down
	* one edge and the room fills the other. It costs nothing extra and it is
	* the reason to bring a good model: at `silhouette` any two rigs with the
	* same outline are the same picture. Ignored by the capsule figure, which
	* has no materials worth lighting.
	*/
	finish: _enum(["silhouette", "shaded"]).default("shaded"),
	/**
	* Walk or run. `'auto'` decides from `speed` and leg length, at the point
	* people actually break into a run — see `isRunning`.
	*/
	gait: _enum([
		"auto",
		"walk",
		"run"
	]).default("auto"),
	/**
	* URL of a rigged glTF/GLB to use instead of the capsules. Serializes as a
	* string, so a `.paper` carrying one stays a `.paper` — but the asset is
	* NOT part of the library and never ships in the npm tarball; the app hosts
	* it. Anything that fails to load falls back to the capsule figure rather
	* than emptying the stage.
	*/
	model: string().optional()
});
/**
* Segment lengths as fractions of standing height, roughly canonical human
* proportions. Shared by the gait, the renderer, and anything that needs to
* know how tall the hips are.
*/
const PROPORTIONS = {
	hip: .53,
	shoulder: .82,
	headRadius: .045,
	headCenter: .935,
	thigh: .245,
	shin: .235,
	upperArm: .185,
	foreArm: .165,
	torsoWidth: .19,
	hipWidth: .095,
	limbRadius: .028
};
/** Walking: ~24° thigh, ~29° arm, ~63° knee, 4°/8° pelvis/chest, ~3° sway. */
const WALK = {
	thigh: .42,
	arm: .5,
	knee: 1.1,
	elbow: .38,
	pelvis: .07,
	chest: .14,
	sway: .05,
	hipDrop: .07,
	lean: .045
};
/** Running: longer swing, a heel that folds toward the seat, elbows at ~85°. */
const RUN = {
	thigh: .7,
	arm: .95,
	knee: 1.9,
	elbow: 1.5,
	pelvis: .14,
	chest: .26,
	sway: .08,
	hipDrop: .1,
	lean: .16
};
/** Running: how far the stance leg compresses under the body at midstance. */
const RUN_COMPRESS = .035;
/** Running: how far the flight phase lifts it above standing. */
const RUN_LIFT = .03;
/** A running step covers this much more ground than the authored stride. */
const RUN_STRIDE = 1.7;
/** The speed a walk's lean reaches full, world units per second. */
const LEAN_FULL_SPEED = 1.2;
const GRAVITY = 9.81;
/**
* Froude number at which people stop walking and start running. A walk vaults
* over a straight stance leg, so it is capped by the point where the body
* would need more centripetal force than gravity can supply — `v²/gL ≈ 0.5`,
* which for a 1.75 m figure lands at about 2.1 units/second. This is why the
* transition is derived rather than a magic number, and why it moves with
* height: a child breaks into a run at a slower speed than an adult does.
*/
const FROUDE_RUN = .5;
const TAU = Math.PI * 2;
/**
* Whether these options describe a run.
*
* `'auto'` uses the Froude number, `v²/gL` against the leg length, so the
* transition sits where a real one does and moves with the figure's size
* instead of being a constant somebody picked.
*/
function isRunning(o) {
	if (o.gait !== "auto") return o.gait === "run";
	const legLength = PROPORTIONS.hip * o.height;
	if (legLength <= 0) return false;
	return o.speed * o.speed / (GRAVITY * legLength) > FROUDE_RUN;
}
/**
* Length of one full two-step cycle, in world units.
*
* A run covers more ground per step than the authored stride — that is most
* of what running IS — so the cycle stretches rather than the cadence going
* silly at speed.
*/
function cycleLength(o) {
	return o.stride * (isRunning(o) ? RUN_STRIDE : 1) * o.height * 2;
}
/**
* The gait at a given distance walked. Driven by DISTANCE, not by time, so
* the feet cannot skate: however the figure is paced — clock, scroll, or a
* scrubbed timeline — a step always covers a step's worth of ground.
*/
function figureGait(distance, o) {
	const running = isRunning(o);
	const a = running ? RUN : WALK;
	const cycle = cycleLength(o);
	const phase = cycle > 0 ? (distance / cycle % 1 + 1) % 1 : 0;
	const w = phase * TAU;
	const leftThigh = a.thigh * Math.sin(w);
	const rightThigh = a.thigh * Math.sin(w + Math.PI);
	const flex = (at) => -a.knee * Math.max(0, Math.cos(w - at)) ** 1.5;
	const leftKnee = flex(7 * Math.PI / 4);
	const rightKnee = flex(3 * Math.PI / 4);
	const leftArm = -a.arm * o.swing * Math.sin(w);
	const rightArm = -a.arm * o.swing * Math.sin(w + Math.PI);
	const bend = (forwardness) => a.elbow * o.swing * (.7 + .3 * Math.max(0, forwardness));
	const leftElbow = bend(-Math.sin(w));
	const rightElbow = bend(-Math.sin(w + Math.PI));
	const pelvis = a.pelvis * Math.sin(w);
	const chest = -a.chest * Math.sin(w);
	const sway = -a.sway * Math.cos(w);
	const hipDrop = a.hipDrop * Math.cos(w);
	const midstance = Math.abs(Math.cos(w));
	return {
		phase,
		running,
		bob: running ? o.height * (RUN_LIFT * (1 - midstance) - RUN_COMPRESS * midstance) : -.016 * o.height * (1 - midstance),
		lean: running ? a.lean : a.lean * Math.min(o.speed / LEAN_FULL_SPEED, 1),
		pelvis,
		chest,
		sway,
		hipDrop,
		leftThigh,
		rightThigh,
		leftKnee,
		rightKnee,
		leftArm,
		rightArm,
		leftElbow,
		rightElbow
	};
}
/**
* Which of a model's animation clips to play, by name.
*
* Exporters name clips every which way — `Walk`, `walk_01`,
* `Armature|Running` — so this matches loosely rather than exactly, prefers
* the gait actually being performed, and will take the other gait over
* nothing. A model with a single unnamed clip still animates.
*/
function pickClip(names, running) {
	return matchClip(names, running ? RUN_CLIP : WALK_CLIP, running ? WALK_CLIP : RUN_CLIP);
}
/**
* The clip a figure that is not going anywhere should be in.
*
* A rig frozen on frame 0 of its walk stands with one leg out, which reads
* as a person paused mid-step rather than a person standing — and reduced
* motion, which is what freezes it, is exactly when nobody gets to see the
* next frame explain it. Anything named idle or standing beats that; if the
* asset carries neither, frame 0 of the walk is still the fallback.
*/
function pickStillClip(names) {
	return matchClip(names, IDLE_CLIP, WALK_CLIP);
}
const WALK_CLIP = /walk/i;
const RUN_CLIP = /run|jog|sprint/i;
const IDLE_CLIP = /idle|stand/i;
/**
* The shortest matching name wins, which is not arbitrary: `Man_Run` and
* `Man_RunningJump` both contain "run", and the clip that IS the thing
* carries the least name around it. Taking the first match instead meant a
* pack that happened to list the jump first put the figure into it for the
* length of the walk — the sort of thing that reads as a physics bug for an
* hour before anyone thinks to print the clip name.
*/
function matchClip(names, wanted, fallback) {
	const best = (re) => names.filter((n) => re.test(n)).sort((a, b) => a.length - b.length)[0];
	return best(wanted) ?? best(fallback) ?? names[0];
}
/**
* Where to sit the playhead of a walk clip, given ground covered.
*
* This is the whole reason a rigged figure is worth having here rather than a
* mixer and a clock: **the clip is scrubbed by DISTANCE, exactly as the
* procedural gait is.** Play a walk cycle on its own timeline and the feet
* skate the moment the figure's pace disagrees with the animator's; map one
* gait cycle onto one clip instead, and a step always covers a step.
*
* It assumes the clip holds one full two-step cycle, which is the convention
* for every walk cycle anyone ships. `stride` is the knob that syncs a
* particular asset: set it to the stride the animator built, and the contact
* points line up.
*/
function clipTimeFor(distance, o, clipDuration) {
	if (!(clipDuration > 0)) return 0;
	const cycle = cycleLength(o);
	if (!(cycle > 0)) return 0;
	return (distance / cycle % 1 + 1) % 1 * clipDuration;
}
/**
* Put the figure on the walk at a given distance travelled. An open path
* clamps at its end (the figure arrives and stands); a closed one wraps
* forever, which is what a looping shot wants.
*/
function placeFigure(path, distance, o) {
	const raw = path.length > 0 ? distance / path.length : 0;
	const s = path.closed ? (raw % 1 + 1) % 1 : Math.min(Math.max(raw, 0), 1);
	const [x, z] = path.pointAt(s);
	const [tx, tz] = path.tangentAt(s);
	const travelled = path.closed ? distance : Math.min(distance, path.length);
	return {
		position: [
			x,
			0,
			z
		],
		yaw: Math.atan2(tx, tz),
		pose: figureGait(travelled, o),
		s
	};
}
// packages/paperlab/src/stage/RiggedFigure.tsx
/**
* The figure as somebody else's rig, when `figure.model` names one.
*
* The asset is never part of the library — it is a URL the app hosts, and
* nothing about it ships in the npm tarball. What the library contributes is
* the part that is actually hard: **the clip is scrubbed by distance walked,
* not played on a clock.** A mixer running on its own time skates the feet
* the instant the figure's pace disagrees with the animator's, and a
* scroll-driven walk makes them disagree constantly. See `clipTimeFor`.
*
* Two deliberate choices worth knowing before supplying a detailed model:
*
* - **`figure.finish` decides whether you see it.** At `silhouette` the whole
*   rig is one flat unlit colour, which is what this mode was built around:
*   the figure gives the banners a scale reference and never competes with
*   them. At `shaded` it keeps its own materials and takes the scene's light
*   — in a backlit hall that means a rim down one edge and the studio light
*   filling the other, which is the only setting where bringing a good model
*   buys anything.
* - **It is scaled to `figure.height`,** measured off its own bounding box,
*   so an asset authored in centimetres and one authored in metres both come
*   out the right size against the paper.
*/
/** Falls back to the capsules rather than emptying the stage. */
var ModelBoundary = class extends Component {
	state = { failed: false };
	static getDerivedStateFromError() {
		return { failed: true };
	}
	componentDidCatch(error) {
		console.warn("[paperlab] figure.model failed to load. Using the capsule figure.", error);
	}
	render() {
		return this.state.failed ? this.props.fallback : this.props.children;
	}
};
function Rigged({ url, options, distance, frozen }) {
	const gltf = useGLTF(url);
	const scene = useMemo(() => clone(gltf.scene), [gltf.scene]);
	const silhouette = options.finish === "silhouette";
	const material = useMemo(() => silhouette ? new THREE.MeshBasicMaterial({
		color: options.color,
		toneMapped: false
	}) : null, [silhouette, options.color]);
	useEffect(() => () => material?.dispose(), [material]);
	const scale = useMemo(() => {
		scene.traverse((child) => {
			const mesh = child;
			if (!mesh.isMesh) return;
			mesh.userData.plAuthored ??= mesh.material;
			mesh.material = material ?? mesh.userData.plAuthored;
			mesh.castShadow = true;
			mesh.receiveShadow = !silhouette;
		});
		scene.updateMatrixWorld(true);
		const box = new THREE.Box3().setFromObject(scene);
		const height = box.max.y - box.min.y;
		return height > 0 ? options.height / height : 1;
	}, [
		scene,
		material,
		silhouette,
		options.height
	]);
	const mixer = useMemo(() => new THREE.AnimationMixer(scene), [scene]);
	const clip = useMemo(() => {
		const names = gltf.animations.map((a) => a.name);
		const wanted = frozen ? pickStillClip(names) : pickClip(names, isRunning(options));
		return gltf.animations.find((a) => a.name === wanted) ?? gltf.animations[0];
	}, [
		gltf.animations,
		options,
		frozen
	]);
	useEffect(() => {
		if (!clip) return;
		mixer.clipAction(clip).play();
		return () => {
			mixer.stopAllAction();
			mixer.uncacheClip(clip);
		};
	}, [mixer, clip]);
	useFrame(() => {
		if (!clip) return;
		mixer.setTime(frozen ? 0 : clipTimeFor(distance.current, options, clip.duration));
	});
	return /* @__PURE__ */ jsx("primitive", {
		object: scene,
		scale
	});
}
/**
* The rig, with the capsules standing by for every way a URL can let you
* down: a 404, a file that is not a glTF, a rig with no clips.
*/
function RiggedFigure({ fallback, ...props }) {
	return /* @__PURE__ */ jsx(ModelBoundary, {
		fallback,
		children: /* @__PURE__ */ jsx(Rigged, { ...props })
	});
}
// packages/paperlab/src/stage/Figure.tsx
/** A limb segment hanging from its joint: a capsule whose top end is the pivot. */
function Segment({ length, radius, material }) {
	const shaft = Math.max(length - radius * 2, .001);
	return /* @__PURE__ */ jsx("mesh", {
		position: [
			0,
			-length / 2,
			0
		],
		material,
		castShadow: true,
		children: /* @__PURE__ */ jsx("capsuleGeometry", { args: [
			radius,
			shaft,
			4,
			10
		] })
	});
}
function Figure({ path, figure, distance, distanceRef, walkLength, frozen }) {
	const reducedMotion = usePrefersReducedMotion();
	const still = frozen ?? reducedMotion;
	const options = useMemo(() => figureSchema.parse(figure ?? {}), [figure]);
	const walk = useMemo(() => getWalkPath(walkPathSchema.parse(path ?? {})), [path]);
	const root = useRef(null);
	const walkedRef = useRef(0);
	const hips = useRef(null);
	const chest = useRef(null);
	const legL = useRef(null);
	const legR = useRef(null);
	const kneeL = useRef(null);
	const kneeR = useRef(null);
	const armL = useRef(null);
	const armR = useRef(null);
	const elbowL = useRef(null);
	const elbowR = useRef(null);
	const material = useMemo(() => new THREE.MeshBasicMaterial({
		color: options.color,
		toneMapped: false
	}), [options.color]);
	useEffect(() => () => material.dispose(), [material]);
	const h = options.height;
	const p = PROPORTIONS;
	const torso = (p.shoulder - p.hip) * h;
	useFrame((state) => {
		const walked = distanceRef !== void 0 ? distanceRef.current * (walkLength ?? walk.length) : distance ?? (still ? 0 : state.clock.elapsedTime * options.speed);
		walkedRef.current = walked;
		const { position, yaw, pose } = placeFigure(walk, walked, options);
		root.current?.position.set(position[0], position[1], position[2]);
		if (root.current) root.current.rotation.y = yaw;
		if (hips.current) {
			hips.current.position.y = p.hip * h + (still ? 0 : pose.bob);
			hips.current.rotation.y = still ? 0 : pose.pelvis;
			hips.current.rotation.z = still ? 0 : pose.hipDrop;
		}
		if (chest.current) {
			chest.current.rotation.x = pose.lean;
			chest.current.rotation.y = still ? 0 : pose.chest - pose.pelvis;
			chest.current.rotation.z = still ? 0 : pose.sway - pose.hipDrop;
		}
		if (legL.current) legL.current.rotation.x = still ? 0 : -pose.leftThigh;
		if (legR.current) legR.current.rotation.x = still ? 0 : -pose.rightThigh;
		if (kneeL.current) kneeL.current.rotation.x = still ? 0 : -pose.leftKnee;
		if (kneeR.current) kneeR.current.rotation.x = still ? 0 : -pose.rightKnee;
		if (armL.current) armL.current.rotation.x = still ? 0 : -pose.leftArm;
		if (armR.current) armR.current.rotation.x = still ? 0 : -pose.rightArm;
		if (elbowL.current) elbowL.current.rotation.x = still ? 0 : -pose.leftElbow;
		if (elbowR.current) elbowR.current.rotation.x = still ? 0 : -pose.rightElbow;
	});
	const capsules = /* @__PURE__ */ jsxs("group", {
		ref: hips,
		children: [[-1, 1].map((side) => {
			const leg = side < 0 ? legL : legR;
			const knee = side < 0 ? kneeL : kneeR;
			return /* @__PURE__ */ jsxs("group", {
				ref: leg,
				position: [
					side * p.hipWidth * h / 2,
					0,
					0
				],
				children: [/* @__PURE__ */ jsx(Segment, {
					length: p.thigh * h,
					radius: p.limbRadius * h,
					material
				}), /* @__PURE__ */ jsx("group", {
					ref: knee,
					position: [
						0,
						-p.thigh * h,
						0
					],
					children: /* @__PURE__ */ jsx(Segment, {
						length: p.shin * h,
						radius: p.limbRadius * h * .9,
						material
					})
				})]
			}, `leg${side}`);
		}), /* @__PURE__ */ jsxs("group", {
			ref: chest,
			children: [
				/* @__PURE__ */ jsx("mesh", {
					position: [
						0,
						torso / 2,
						0
					],
					material,
					castShadow: true,
					children: /* @__PURE__ */ jsx("capsuleGeometry", { args: [
						p.torsoWidth * h / 2,
						torso * .72,
						4,
						12
					] })
				}),
				/* @__PURE__ */ jsx("mesh", {
					position: [
						0,
						(p.headCenter - p.hip) * h,
						0
					],
					material,
					castShadow: true,
					children: /* @__PURE__ */ jsx("sphereGeometry", { args: [
						p.headRadius * h,
						14,
						12
					] })
				}),
				[-1, 1].map((side) => /* @__PURE__ */ jsxs("group", {
					ref: side < 0 ? armL : armR,
					position: [
						side * p.torsoWidth * h / 2,
						torso,
						0
					],
					children: [/* @__PURE__ */ jsx(Segment, {
						length: p.upperArm * h,
						radius: p.limbRadius * h * .8,
						material
					}), /* @__PURE__ */ jsx("group", {
						ref: side < 0 ? elbowL : elbowR,
						position: [
							0,
							-p.upperArm * h,
							0
						],
						children: /* @__PURE__ */ jsx(Segment, {
							length: p.foreArm * h,
							radius: p.limbRadius * h * .72,
							material
						})
					})]
				}, `arm${side}`))
			]
		})]
	});
	return /* @__PURE__ */ jsx("group", {
		ref: root,
		children: options.model ? /* @__PURE__ */ jsx(Suspense, {
			fallback: capsules,
			children: /* @__PURE__ */ jsx(RiggedFigure, {
				url: options.model,
				options,
				distance: walkedRef,
				frozen: still,
				fallback: capsules
			})
		}) : capsules
	});
}
// packages/paperlab/src/stage/Surround.tsx
/**
* The cyclorama: an inverted sphere graded from the source colour at the
* horizon to near-dark overhead.
*
* A single bright plane at the end of the walk is enough for a shot pointed
* down that walk, and nothing at all for one pointed across it — `wide`
* framed the figure against an unlit void. A room has walls in every
* direction, and grading them toward the light is what puts the haze and the
* distance on the same side of the frame as the source.
*/
/**
* Procedural, so the repo carries no binary and the grade stays editable.
*
* Three stops, not two. The grade used to run zenith → horizon and stop
* there, which put the brightest colour in the room on the floor line and
* below it — so the space had no bottom and the ground plane sat on a band
* of light instead of in a room. Below the horizon it now falls to the
* floor's own colour, and the picture gains a lower half.
*/
function makeSkyTexture(sky) {
	const canvas = document.createElement("canvas");
	canvas.width = 4;
	canvas.height = 256;
	const ctx = canvas.getContext("2d");
	const grade = ctx.createLinearGradient(0, 0, 0, canvas.height);
	const zenith = cssColorOr(sky.zenith, "#241c17");
	const horizon = cssColorOr(sky.horizon, "#fff4e2");
	const ground = cssColorOr(sky.ground, "#141210");
	grade.addColorStop(0, zenith);
	grade.addColorStop(.3, zenith);
	grade.addColorStop(.62, horizon);
	grade.addColorStop(.7, horizon);
	grade.addColorStop(1, ground);
	ctx.fillStyle = grade;
	ctx.fillRect(0, 0, canvas.width, canvas.height);
	const texture = new THREE.CanvasTexture(canvas);
	texture.colorSpace = THREE.SRGBColorSpace;
	return texture;
}
/**
* The source itself: bright at the centre, falling to nothing at the edges.
*
* A flat rectangle of light has a BORDER, and the moment a shot is not
* pointed straight down the walk that border draws a hard diagonal across
* the sky. Fading it out is what lets a finite plane read as an opening
* rather than as a panel hung in the room.
*/
function makeGlowTexture(color) {
	const size = 256;
	const canvas = document.createElement("canvas");
	canvas.width = canvas.height = size;
	const ctx = canvas.getContext("2d");
	const glow = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
	const c = new THREE.Color(color);
	for (const [stop, level] of [
		[0, 1],
		[.5, 1],
		[.62, .66],
		[.74, .34],
		[.86, .11],
		[.94, .03],
		[1, 0]
	]) {
		const scaled = `${c.r * 255 * level | 0}, ${c.g * 255 * level | 0}, ${c.b * 255 * level | 0}`;
		glow.addColorStop(stop, `rgb(${scaled})`);
	}
	ctx.fillStyle = glow;
	ctx.fillRect(0, 0, size, size);
	const texture = new THREE.CanvasTexture(canvas);
	texture.colorSpace = THREE.SRGBColorSpace;
	return texture;
}
/**
* The source's default burn, in linear light.
*
* Chosen by matching: at 3.4 the tone-mapped source lands on the same read
* as the un-mapped plane it replaces, so a stage that never mounts a
* composer looks the way it always did, and one that does gets a source
* that blooms instead of a rectangle that clips.
*/
const SOURCE_INTENSITY = 3.4;
function Source({ size, position, yaw, color, intensity = SOURCE_INTENSITY }) {
	const texture = useMemo(() => makeGlowTexture(color), [color]);
	useEffect(() => () => texture.dispose(), [texture]);
	return /* @__PURE__ */ jsxs("mesh", {
		position,
		rotation: [
			0,
			yaw,
			0
		],
		children: [/* @__PURE__ */ jsx("planeGeometry", { args: [size * 2.4, size * 1.8] }), /* @__PURE__ */ jsx("meshBasicMaterial", {
			map: texture,
			transparent: true,
			blending: THREE.AdditiveBlending,
			color: new THREE.Color(intensity, intensity, intensity),
			depthWrite: false,
			fog: false
		})]
	});
}
function Surround({ radius, sky }) {
	const { zenith, horizon, ground } = sky;
	const texture = useMemo(() => makeSkyTexture({
		zenith,
		horizon,
		ground
	}), [
		zenith,
		horizon,
		ground
	]);
	useEffect(() => () => texture.dispose(), [texture]);
	return /* @__PURE__ */ jsxs("mesh", { children: [/* @__PURE__ */ jsx("sphereGeometry", { args: [
		radius,
		32,
		24
	] }), /* @__PURE__ */ jsx("meshBasicMaterial", {
		map: texture,
		side: THREE.BackSide,
		fog: false
	})] });
}
// packages/paperlab/src/stage/Room.tsx
/**
* The architecture: a ceiling, and a floor with seams in it.
*
* Stage mode was a void with a horizon — a graded dome, a flat plane, and a
* bright rectangle at the end. Nothing in it had a knowable size, which is
* why the walking figure was carrying the entire scale burden on its own and
* why removing it left the hall reading as an abstraction rather than a room.
*
* The fix is not a bigger light or more banners. It is putting objects in
* frame whose size the viewer already knows. A concrete floor is poured in
* slabs, and a slab is about two and a half metres; a ceiling is about three
* above your head. Give a picture those two and it stops being a gradient
* and starts being somewhere — and both are flat surfaces under good light,
* which is the one thing a renderer never gets wrong.
*/
/**
* The floor, drawn as poured slabs.
*
* A repeating texture rather than geometry: the seams have to run to the
* horizon, and a mesh dense enough to carry them that far would be paying
* vertices for something a wrapped texture does for free.
*/
function makeFloorTexture(color, repeats) {
	const size = 256;
	const canvas = document.createElement("canvas");
	canvas.width = canvas.height = size;
	const ctx = canvas.getContext("2d");
	ctx.fillStyle = color;
	ctx.fillRect(0, 0, size, size);
	const base = new THREE.Color(color);
	const dark = base.clone().multiplyScalar(.55);
	const softer = base.clone().multiplyScalar(.78);
	const css = (c) => `rgb(${c.r * 255 | 0}, ${c.g * 255 | 0}, ${c.b * 255 | 0})`;
	ctx.strokeStyle = css(softer);
	ctx.lineWidth = 5;
	ctx.strokeRect(0, 0, size, size);
	ctx.strokeStyle = css(dark);
	ctx.lineWidth = 1.5;
	ctx.strokeRect(0, 0, size, size);
	const texture = new THREE.CanvasTexture(canvas);
	texture.colorSpace = THREE.SRGBColorSpace;
	texture.wrapS = texture.wrapT = THREE.RepeatWrapping;
	texture.repeat.set(repeats, repeats);
	texture.anisotropy = 8;
	return texture;
}
function Floor({ size, color, slab }) {
	const repeats = slab > 0 ? Math.max(1, Math.round(size / slab)) : 0;
	const texture = useMemo(() => repeats > 0 ? makeFloorTexture(color, repeats) : null, [color, repeats]);
	useEffect(() => () => texture?.dispose(), [texture]);
	return /* @__PURE__ */ jsxs("mesh", {
		rotation: [
			-Math.PI / 2,
			0,
			0
		],
		receiveShadow: true,
		children: [/* @__PURE__ */ jsx("planeGeometry", { args: [size, size] }), /* @__PURE__ */ jsx("meshStandardMaterial", {
			map: texture,
			color: texture ? "#ffffff" : color,
			roughness: 1
		})]
	});
}
/**
* The lid.
*
* Two things it fixes, and the second is the one worth having. It gives the
* haze somewhere to END — fog against an open sky has no far surface to
* settle on, which is why the top of frame graded to nothing. And it puts a
* horizontal plane above the walk for the source to spill onto, which is how
* every one of the reference installations reads as interior: you can see
* the light landing on the ceiling.
*/
function Ceiling({ size, height, color }) {
	return /* @__PURE__ */ jsxs("mesh", {
		position: [
			0,
			height,
			0
		],
		rotation: [
			Math.PI / 2,
			0,
			0
		],
		receiveShadow: true,
		children: [/* @__PURE__ */ jsx("planeGeometry", { args: [size, size] }), /* @__PURE__ */ jsx("meshStandardMaterial", {
			color,
			roughness: 1,
			side: THREE.FrontSide
		})]
	});
}
/**
* Columns down the walk, each with a base plate and a capital.
*
* The one piece of architecture that stands IN the room rather than bounding
* it. A ceiling and floor seams say where the space stops; a column says how
* big it is, because you already know how wide a column is and how far apart
* they get built. That is the reading the walking figure used to give, from
* an object a renderer cannot get wrong.
*
* Square piers, not turned columns. Flat surfaces under good light is the
* whole brief, a box has six of them, and at the distances this scene works
* at a fluted shaft would cost geometry to deliver a silhouette nobody can
* resolve. The base plate is the part that matters most: it is the only
* element in the scene that puts a hard horizontal edge at a KNOWN height
* off the floor, which is what makes the floor read as a floor.
*
* Three instanced meshes — shaft, base, capital — so a hundred-metre
* colonnade is three draw calls whatever its length.
*/
function Columns({ path, ceiling, spacing, width, offset, color }) {
	const placements = useMemo(() => {
		if (!(spacing > 0) || !(path.length > 0)) return [];
		const bays = Math.max(1, Math.round(path.length / spacing));
		const out = [];
		for (let i = 0; i <= bays; i++) {
			const s = i / bays;
			const [px, pz] = path.pointAt(s);
			const [nx, nz] = path.normalAt(s);
			const [tx, tz] = path.tangentAt(s);
			const yaw = Math.atan2(tx, tz);
			for (const side of [-1, 1]) out.push({
				position: [
					px + nx * side * offset,
					0,
					pz + nz * side * offset
				],
				yaw
			});
		}
		return out;
	}, [
		path,
		spacing,
		offset
	]);
	const shaft = useRef(null);
	const base = useRef(null);
	const capital = useRef(null);
	const plate = width * 1.45;
	const plateHeight = width * .24;
	useEffect(() => {
		const m = new THREE.Matrix4();
		const q = new THREE.Quaternion();
		const scale = new THREE.Vector3(1, 1, 1);
		const put = (mesh, y) => {
			if (!mesh) return;
			placements.forEach((p, i) => {
				q.setFromEuler(new THREE.Euler(0, p.yaw, 0));
				m.compose(new THREE.Vector3(p.position[0], y, p.position[2]), q, scale);
				mesh.setMatrixAt(i, m);
			});
			mesh.instanceMatrix.needsUpdate = true;
			mesh.count = placements.length;
		};
		put(shaft.current, ceiling / 2);
		put(base.current, plateHeight / 2);
		put(capital.current, ceiling - plateHeight / 2);
	}, [
		placements,
		ceiling,
		plateHeight
	]);
	if (placements.length === 0) return null;
	const n = placements.length;
	return /* @__PURE__ */ jsxs("group", { children: [
		/* @__PURE__ */ jsxs("instancedMesh", {
			ref: shaft,
			args: [
				void 0,
				void 0,
				n
			],
			castShadow: true,
			receiveShadow: true,
			children: [/* @__PURE__ */ jsx("boxGeometry", { args: [
				width,
				ceiling,
				width
			] }), /* @__PURE__ */ jsx("meshStandardMaterial", {
				color,
				roughness: .92
			})]
		}),
		/* @__PURE__ */ jsxs("instancedMesh", {
			ref: base,
			args: [
				void 0,
				void 0,
				n
			],
			castShadow: true,
			receiveShadow: true,
			children: [/* @__PURE__ */ jsx("boxGeometry", { args: [
				plate,
				plateHeight,
				plate
			] }), /* @__PURE__ */ jsx("meshStandardMaterial", {
				color,
				roughness: .92
			})]
		}),
		/* @__PURE__ */ jsxs("instancedMesh", {
			ref: capital,
			args: [
				void 0,
				void 0,
				n
			],
			castShadow: true,
			receiveShadow: true,
			children: [/* @__PURE__ */ jsx("boxGeometry", { args: [
				plate,
				plateHeight,
				plate
			] }), /* @__PURE__ */ jsx("meshStandardMaterial", {
				color,
				roughness: .92
			})]
		})
	] });
}
/**
* The end wall, with a hole in it for the source.
*
* A bright rectangle in a void reads as light but not as light *from*
* anywhere. Put a wall around it and the same rectangle is a doorway: the
* walk now resolves toward an opening in a surface, the surface meets the
* floor and the ceiling, and the room finally has the corner it never had.
*
* Built as one shape with one hole rather than four quads around a gap,
* because four quads have three seams that have to be kept in register with
* the source every time either of them is tuned, and a hole cannot drift.
*/
/** How far the wall stands off the source plane, in world units. */
const NUDGE = .08;
function Doorway({ position, yaw, size, opening, color, extent }) {
	const geometry = useMemo(() => {
		const w = size * 2.4 * opening;
		const h = size * 1.8 * opening;
		const shape = new THREE.Shape();
		shape.moveTo(-extent, -extent);
		shape.lineTo(extent, -extent);
		shape.lineTo(extent, extent);
		shape.lineTo(-extent, extent);
		shape.closePath();
		const hole = new THREE.Path();
		hole.moveTo(-w / 2, -h / 2);
		hole.lineTo(w / 2, -h / 2);
		hole.lineTo(w / 2, h / 2);
		hole.lineTo(-w / 2, h / 2);
		hole.closePath();
		shape.holes.push(hole);
		return new THREE.ShapeGeometry(shape);
	}, [
		size,
		opening,
		extent
	]);
	useEffect(() => () => geometry.dispose(), [geometry]);
	const stood = useMemo(() => [
		position[0] + Math.sin(yaw) * NUDGE,
		position[1],
		position[2] + Math.cos(yaw) * NUDGE
	], [position, yaw]);
	return /* @__PURE__ */ jsx("mesh", {
		geometry,
		position: stood,
		rotation: [
			0,
			yaw,
			0
		],
		receiveShadow: true,
		children: /* @__PURE__ */ jsx("meshStandardMaterial", {
			color,
			roughness: 1,
			side: THREE.DoubleSide
		})
	});
}
// packages/paperlab/src/stage/Suspension.tsx
/**
* What holds the paper up.
*
* Every paper installation shows its hardware — monofilament from a ceiling
* grid, steel wire, bulldog clips, a rod — and in the scattered-sheet pieces
* the threads are half the composition. Stage mode's banners hung from
* nothing at all, which is a larger realism gap than any shader in the
* backlog and closes for a few thin lines of geometry: a hung thing that
* shows what suspends it stops reading as a rectangle that happens to float.
*
* Both parts are ONE draw call each. The threads are a single `LineSegments`
* buffer rather than N line meshes, and the clips are an `InstancedMesh`,
* because a field of forty banners is drawn in one call and it would be
* absurd for the string holding them up to cost eighty more.
*/
const euler = (pose) => new THREE.Euler(pose.rotation[0], pose.rotation[1], pose.rotation[2]);
/**
* How long a sheet's rod is. A little wider than the paper, because a dowel
* cut flush with the sheet reads as part of the sheet.
*/
function rodLength(sheet, pose) {
	return sheet.width * pose.scale * 1.22;
}
/** Where a pose's top edge is, in world space. Exported to be tested. */
function topOfSheet(pose, paperHeight) {
	const half = paperHeight * pose.scale / 2;
	const up = new THREE.Vector3(0, half, 0).applyEuler(new THREE.Euler(pose.rotation[0], pose.rotation[1], pose.rotation[2]));
	return new THREE.Vector3(...pose.position).add(up);
}
function Suspension({ layout, layoutOptions, count, sheet, paperHeight, ceiling, color, type, hardware }) {
	const poses = useMemo(() => {
		const entry = getLayout(layout);
		if (!entry) return [];
		const options = entry.optionsSchema.parse(layoutOptions);
		return Array.from({ length: count }, (_, i) => entry.pose(i, count, options, 0, sheet));
	}, [
		layout,
		layoutOptions,
		count,
		sheet
	]);
	const geometry = useMemo(() => {
		const points = [];
		const end = new THREE.Vector3();
		for (const pose of poses) {
			const top = topOfSheet(pose, paperHeight);
			if (top.y >= ceiling) continue;
			if (type === "rod") {
				const half = rodLength(sheet, pose) / 2;
				for (const side of [-1, 1]) {
					end.set(side * half, 0, 0).applyEuler(euler(pose)).add(top);
					points.push(end.x, ceiling, end.z, end.x, end.y, end.z);
				}
			} else points.push(top.x, ceiling, top.z, top.x, top.y, top.z);
		}
		const g = new THREE.BufferGeometry();
		g.setAttribute("position", new THREE.Float32BufferAttribute(points, 3));
		return g;
	}, [
		poses,
		paperHeight,
		ceiling,
		type,
		sheet
	]);
	useEffect(() => () => geometry.dispose(), [geometry]);
	const clipRef = useRef(null);
	const rodRef = useRef(null);
	const rodGeometry = useMemo(() => {
		const r = sheet.width * .018;
		const g = new THREE.CylinderGeometry(r, r, sheet.width * 1.22, 8);
		g.rotateZ(Math.PI / 2);
		return g;
	}, [sheet.width]);
	useEffect(() => () => rodGeometry.dispose(), [rodGeometry]);
	useEffect(() => {
		const m = new THREE.Matrix4();
		const q = new THREE.Quaternion();
		const at = new THREE.Vector3();
		const size = new THREE.Vector3();
		const place = (mesh, lift) => {
			if (!mesh) return;
			poses.forEach((pose, i) => {
				const top = topOfSheet(pose, paperHeight);
				q.setFromEuler(euler(pose));
				at.set(top.x, top.y + lift, top.z);
				size.setScalar(pose.scale);
				m.compose(at, q, size);
				mesh.setMatrixAt(i, m);
			});
			mesh.instanceMatrix.needsUpdate = true;
			mesh.count = poses.length;
		};
		place(clipRef.current, 0);
		place(rodRef.current, sheet.height * .004);
	}, [
		poses,
		paperHeight,
		sheet.height
	]);
	if (poses.length === 0) return null;
	return /* @__PURE__ */ jsxs("group", { children: [
		/* @__PURE__ */ jsx("lineSegments", {
			geometry,
			children: /* @__PURE__ */ jsx("lineBasicMaterial", {
				color,
				transparent: true,
				opacity: .42
			})
		}),
		type === "rod" && /* @__PURE__ */ jsxs("instancedMesh", {
			ref: rodRef,
			args: [
				void 0,
				void 0,
				Math.max(poses.length, 1)
			],
			castShadow: true,
			children: [/* @__PURE__ */ jsx("primitive", {
				object: rodGeometry,
				attach: "geometry"
			}), /* @__PURE__ */ jsx("meshStandardMaterial", {
				color,
				roughness: .7,
				metalness: .15
			})]
		}),
		hardware !== "none" && /* @__PURE__ */ jsxs("instancedMesh", {
			ref: clipRef,
			args: [
				void 0,
				void 0,
				Math.max(poses.length, 1)
			],
			castShadow: true,
			children: [hardware === "peg" ? /* @__PURE__ */ jsx("boxGeometry", { args: [
				sheet.width * .055,
				sheet.height * .038,
				sheet.width * .05
			] }) : /* @__PURE__ */ jsx("boxGeometry", { args: [
				sheet.width * .13,
				sheet.height * .016,
				sheet.width * .05
			] }), /* @__PURE__ */ jsx("meshStandardMaterial", {
				color,
				roughness: hardware === "peg" ? .85 : .45,
				metalness: hardware === "peg" ? 0 : .6
			})]
		})
	] });
}
// packages/paperlab/src/stage/GradeLazy.tsx
/**
* The print pass, loaded only if it is actually going to run.
*
* `@react-three/postprocessing` and `postprocessing` are declared OPTIONAL
* peers, and that declaration was a lie for two releases: `./Grade` imports
* them at module scope, `PaperStage` imported `./Grade` at module scope, and
* so `import 'paperlab/stage'` threw `ERR_MODULE_NOT_FOUND` in any consumer
* who took the package at its word and installed neither. The subpath split
* kept the specifier out of the MAIN entry; nothing kept it out of stage's.
*
* A dynamic import is what makes the word "optional" true, because it is the
* only thing that moves resolution from load time to the moment the effect is
* wanted. Two consequences worth stating, since both are the point:
*
* - **A missing peer must not throw.** `React.lazy` turns a rejected import
*   into a render error, which is a worse failure than the one being fixed —
*   a consumer who never asked for a graded stage would get a crash instead of
*   a scene. So the rejection resolves to a component that renders nothing,
*   and the stage draws ungraded. That IS the optional contract: the tone
*   curve, bloom and grain are what you lose by not installing them.
* - **It is warned about once, not silently dropped.** A stage that quietly
*   renders flat is a bug report; a stage that says why is a two-line install.
*
* CI cannot see any of this — the workspace always has both peers installed,
* so `publint` and `arethetypeswrong` never exercise the path. `consumer
* install` in `tools/` is what guards it, and it guards `paperlab/fx` by the
* same test for the same reason.
*/
const Grade = lazy(() => import("./paperlab-Grade.js").then((m) => ({ default: m.Grade })).catch((error) => {
	warnOnce(error);
	return { default: (() => null) };
}));
let warned = false;
/**
* Says why, not just what. The catch above takes EVERY rejection — a chunk
* that failed to load over the network, or `./Grade` throwing as it evaluates,
* as well as the missing peers — and a message telling someone to install two
* packages they already have, with the real error thrown away, is worse than
* no message. So the cause rides along.
*/
function warnOnce(cause) {
	if (warned) return;
	warned = true;
	console.warn("[paperlab/stage] Rendering without the print pass, so tone curve, bloom, vignette and grain are off.\nThey need two optional peers:\n  npm i @react-three/postprocessing postprocessing\nSet `grade` to all zeros to turn the pass off deliberately and silence this.", ...cause === void 0 ? [] : [cause]);
}
/**
* `fallback={null}` is correct rather than lazy: the scene behind it is
* already drawn, and a grade is a pass over a finished frame. There is
* nothing to stand in for while it loads — one ungraded frame, then a graded
* one.
*/
function GradePass(props) {
	const { bloom, depth, vignette, grain } = props.grade;
	if (!(bloom > 0 || depth > 0 || vignette > 0 || grain > 0)) return null;
	return /* @__PURE__ */ jsx(Suspense, {
		fallback: null,
		children: /* @__PURE__ */ jsx(Grade, { ...props })
	});
}
// packages/paperlab/src/stage/schema.ts
/**
* A stage serializes like everything else here: one object that fully
* describes the walk, who walks it, where the camera stands, and how the
* space is lit. Same rule as the paper schema — a feature that can't
* serialize into this waits.
*/
const stageSourceSchema = object({
	/** The bright void the walk resolves toward. Without it the vanishing point is a hole. */
	enabled: boolean().default(true),
	color: string().default("#fff4e2").describe("color"),
	/** How far past the end of the walk it stands, world units. */
	beyond: number().min(0).max(80).default(10),
	/**
	* A cyclorama around the whole stage, graded from the source colour at the
	* horizon to near-dark overhead. The source plane only faces down the walk,
	* so without this every shot that isn't axial — `wide` especially — looks
	* out at a black void where the room should be.
	*/
	surround: boolean().default(true),
	/** Colour overhead. The horizon takes the source's own colour. */
	zenith: string().default("#241c17"),
	/**
	* Size, as a multiple of the PAPER height.
	*
	* It is an OPENING, not a wall. At 5 the plane was 100 units across and
	* filled the entire frame behind the colonnade, so the hall had no dark
	* end to resolve toward and the whole picture sat at one value. Sized to
	* roughly the height of the paper it stands behind, it reads as the way
	* out — which is what the figure is walking toward.
	*/
	spread: number().min(.2).max(60).default(2)
});
const stageGroundSchema = object({
	/** The floor. Without something to catch the shadows there is no ground and no scale. */
	enabled: boolean().default(true),
	/**
	* Lifted off near-black (`#0e0b09`). A floor dark enough to disappear
	* cannot show its own seams, and the seams are the scale cue — the hall
	* kept its contrast against the source and gained a surface you can read
	* the size of the room from.
	*/
	color: string().default("#241e19").describe("color"),
	/**
	* Width of one poured slab, in world units. 0 leaves the floor unseamed.
	*
	* The cheapest scale cue there is, and the one this scene most lacked. A
	* concrete floor is poured in bays of roughly two and a half metres, and a
	* viewer knows that without being told — so a floor with seams in it
	* states the size of the room, while a floor without them is a gradient
	* that happens to be horizontal.
	*/
	slab: number().min(0).max(20).default(2.4)
});
/**
* The room the walk is in.
*
* Stage mode was a void with a horizon: a graded dome, a flat plane, and a
* bright rectangle at the end, none of it a knowable size. That is why the
* walking figure was carrying the whole scale burden by itself — and why
* simply removing the figure would have left an abstraction rather than a
* hall. Architecture is the better answer: objects whose size the viewer
* already knows, made of flat surfaces under good light, which is the one
* thing a renderer never gets wrong.
*/
/**
* What holds the paper up.
*
* Every paper installation shows its hardware — monofilament from a ceiling
* grid, steel wire, bulldog clips, a rod — and in the scattered-sheet pieces
* the threads are half the composition. Stage mode's banners hung from
* nothing at all, which is a bigger realism gap than any shader in the
* backlog and closes for a few thin lines of geometry.
*/
const stageSuspensionSchema = object({
	/**
	* What carries the load.
	*
	* `thread` is monofilament to the ceiling — one straight line per sheet.
	* `rod` is a dowel across each sheet's top edge, hung from the ceiling at
	* both ends, which is a different image entirely: a rank on threads reads
	* as sheets floating in a row, and a rank on rods reads as sheets that
	* were HUNG, by someone, on something. `none` is for a stage where the
	* paper is meant to be impossible.
	*/
	type: _enum([
		"none",
		"thread",
		"rod"
	]).default("thread"),
	color: string().default("#9c948a").describe("color"),
	/**
	* What grips the sheet.
	*
	* A clip is wide and shallow — the bulldog clip of a gallery. A peg is
	* narrow and deep, and grips DOWN the face of the sheet rather than
	* across its edge: the domestic one, a line of paper on a washing line.
	* They are told apart by silhouette at any distance, which is the only
	* thing that survives being one instanced box at the top of an
	* eight-metre banner.
	*
	* This replaced a `clips: boolean`. Two of the four pieces of hardware the
	* plan named — pegs, and a rod — had no way to be asked for, and a boolean
	* cannot grow a third answer.
	*/
	hardware: _enum([
		"none",
		"clip",
		"peg"
	]).default("clip")
});
/**
* Columns down the walk — the scale cue that is not a person.
*
* Retiring the walking figure rested on the argument that **architecture is
* a better scale cue than a human mesh, and it is the thing renderers never
* fail at**. A ceiling and floor seams carried that alone, and they are both
* boundaries: they tell you where the room stops, not how big it is. A
* column STANDS in the room. It has a knowable width, it is a known distance
* from the next one, and its base plate meets the floor at a height your eye
* already knows — which is exactly the reading a figure was there to give.
*
* Off by default: a colonnade of columns is a strong compositional claim,
* and a stage that did not ask for one should not grow one.
*/
const stageColumnsSchema = object({
	enabled: boolean().default(false),
	/** Centres this far apart along the walk. Roughly a bay. */
	spacing: number().min(1).max(24).default(7),
	/** Shaft width. The number doing the work — a column is a known size. */
	width: number().min(.1).max(3).default(.44),
	/**
	* How far off the walk's centreline each rank stands.
	*
	* Outside the banners, always. Columns are the room; the paper is the
	* subject, and a column standing between the viewer and a banner has
	* swapped the two over. Default clears a `colonnade`'s widest sensible
	* aisle with room to spare.
	*/
	offset: number().min(.5).max(24).default(6.6),
	/**
	* Stone, and darker than paper on purpose.
	*
	* The brightest thing in any of these frames has to be the light, and the
	* second brightest has to be the paper. A column the same value as a
	* banner does not read as architecture behind the subject; it reads as
	* more banners, and the eye stops being able to tell what the room is made
	* of from what is hanging in it.
	*/
	color: string().default("#5c554d").describe("color")
});
/**
* The end wall, with the source shining through an opening in it.
*
* Without it the source is a bright rectangle hanging in a void: it reads as
* light, but not as light coming from anywhere. A wall around it turns the
* same rectangle into a doorway — and gives the room the two things it had
* no way to show, a surface at the end of the walk and a corner where that
* surface meets the floor and the ceiling.
*
* Off by default for the same reason as the columns, and because it changes
* what the brightest part of every frame is standing in.
*/
const stageDoorwaySchema = object({
	enabled: boolean().default(false),
	/** Opening size, as a multiple of the source's own. 1 frames it exactly. */
	opening: number().min(.2).max(3).default(1.05),
	color: string().default("#171310").describe("color")
});
const stageRoomSchema = object({
	enabled: boolean().default(true),
	/**
	* Ceiling height, as a multiple of the paper's own height.
	*
	* Relative rather than absolute because the banners ARE the architecture
	* here: a hall whose ceiling sits just above its hangings reads as built
	* for them, and one at a fixed world height reads as whatever the paper
	* happened to be scaled to that day.
	*/
	height: number().min(1).max(6).default(2.2),
	color: string().default("#171310").describe("color"),
	/** Columns flanking the walk — see `stageColumnsSchema`. */
	columns: stageColumnsSchema.prefault({}),
	/** A wall at the end of the walk with the source in it. */
	doorway: stageDoorwaySchema.prefault({})
});
/**
* The print: what happens to the frame after the scene is drawn.
*
* This lives on the stage rather than on the lighting rig, even though it
* belongs to the same family as `exposure` and `film`, because the rig is
* read by `<Paper>` too and `<Paper>` has no composer. A grade in the rig
* would be a promise one of the two modes could not keep.
*
* Every value defaults to a real look rather than to zero — a stage that
* asks for nothing should still be graded, and `grade: { bloom: 0 }` is how
* you say you want it raw.
*/
const stageGradeSchema = object({
	/**
	* How far light bleeds past what is emitting it.
	*
	* This is the one that matters most in a backlit hall, because the source
	* plane is drawn with `toneMapped: false` — it is light, not an object, so
	* no tone curve ever rolls it off. Bloom is the only thing that gives it
	* an edge that behaves like light instead of like a lit rectangle.
	*/
	bloom: number().min(0).max(3).default(.45),
	/**
	* How bright a pixel has to be before it blooms at all, in LINEAR light.
	*
	* Above 1.0 is not only legal, it is the useful range — and that is the
	* whole reason the bound is 4 rather than 1. Bloom reads the scene before
	* the tone curve, while values are still unbounded, so "1.0" means "as
	* bright as white" rather than "as bright as the brightest pixel on
	* screen". Lit near-white paper sits close to 1.0 all by itself; the
	* source burns at `SOURCE_INTENSITY`, several times that. A threshold
	* under 1 therefore blooms the PAPER, which fogs the hall and costs the
	* sheets their edges — the exact failure this default is set to avoid.
	*/
	threshold: number().min(0).max(4).default(1.6),
	/**
	* Depth falloff — how much the near and far ends of the walk go soft.
	*
	* **Defaults to 0, and that is a considered default rather than a stub.**
	* Depth in this scene is already staged by haze, which is how a real hall
	* does it and which costs one fragment instruction; optical blur is a
	* second full-screen pass with a circle-of-confusion buffer behind it, and
	* it is the effect most likely to read as a video game rather than as a
	* photograph. Every paper installation worth copying is shot deep — an
	* f/11 room where the sheets at the far end are as sharp as the ones you
	* can touch.
	*
	* It is here because a shallow frame is a legitimate look and the schema
	* is the only place a look is allowed to live. Turn it up for a close shot
	* on one banner; leave it alone for a hall.
	*/
	depth: number().min(0).max(1).default(0),
	/** How far the corners fall off. A frame with no edge reads as a viewport rather than a photograph. */
	vignette: number().min(0).max(1).default(.34),
	/**
	* Film grain.
	*
	* Worth more here than in most scenes: grain is the one texture shared
	* between the render and the thing being rendered. Keep it under ~0.05 —
	* past that it stops reading as stock and starts reading as noise.
	*/
	grain: number().min(0).max(.5).default(.022)
});
const stageSchema = object({
	path: walkPathSchema.prefault({}),
	shot: shotSchema.prefault({}),
	figure: figureSchema.prefault({}),
	/** Stage mode is built for `nave`; the others are all front-lit. */
	lighting: _enum(lightingNames).default("nave"),
	/**
	* The light, by hand: exposure, key, direction, height, ambient, studio,
	* haze. Overrides on `lighting` rather than a replacement for it, so a
	* shared stage carries the sliders that were moved and nothing else.
	*/
	light: lightSchema.default({}),
	/**
	* OFF by default now.
	*
	* The figure existed to say "this is a room at gallery scale", which is a
	* real job and the right instinct. A rendered human is simply the most
	* expensive and least reliable way to do it: it is the one thing in frame
	* every viewer appraises, and a low-polygon one reads as an asset-store
	* placeholder no matter how good the hall around it is.
	*
	* `stageRoomSchema` does the job instead, with objects whose size the
	* viewer already knows. And the deciding argument is that the stage is
	* NAVIGABLE — drag, wheel, arrow-step, click-to-approach — so there is
	* already a person in the hall and it is the viewer. A second one walking
	* the same aisle on its own clock competes for that role.
	*
	* Still one flag away for anyone who wants it.
	*/
	showFigure: boolean().default(false),
	source: stageSourceSchema.prefault({}),
	ground: stageGroundSchema.prefault({}),
	/** Ceiling and the architecture around the walk — see `stageRoomSchema`. */
	room: stageRoomSchema.prefault({}),
	/** Thread and clips — see `stageSuspensionSchema`. */
	suspension: stageSuspensionSchema.prefault({}),
	/**
	* The print — bloom, vignette, grain.
	*
	* Needs `@react-three/postprocessing` and `postprocessing`. They are
	* declared OPTIONAL peers, which means `<Paper>` never pulls them in and a
	* bundle that only imports `<Paper>` never contains them — not that a
	* stage renders without them. A bundler asked to resolve `<PaperStage>`
	* without them installed fails at build time, and that is the intended
	* behaviour: a stage silently losing its grade would be worse than a
	* missing-module error that names the package.
	*/
	grade: stageGradeSchema.prefault({})
});
// packages/paperlab/src/stage/navigate.ts
/**
* Moving through a stage.
*
* The scene was a picture you watched: the camera is stationed on the walk,
* the walk is driven by `progress`, and if nobody supplied one it ran on a
* clock. There was nothing to touch. This is the other half — the viewer
* drives the walk themselves, by dragging, by wheel, by arrow key, or by
* clicking the paper they want to stand in front of.
*
* It drives ONE number: distance walked. Everything else in the scene is
* already derived from that — the figure, the camera, the light at the end —
* so navigation cannot pull the parts of the scene away from each other,
* which is the failure this whole component is arranged to prevent. In
* particular the camera is still not something anything else may move: there
* is no orbit here, and dragging does not look around. It walks.
*
* Pure math lives here so it tests in node; the listeners are in `useWalk`.
*/
const stageMotionSchema = object({
	/**
	* Who drives the walk. Same three names as a field's, and they mean the
	* same things — a stage and a field are the same contract seen from two
	* distances.
	*
	* - `drag` — the viewer. Pointer, wheel, arrow keys, or a click on a paper.
	*   It DRIFTS on the clock until the first time they touch it, and then it
	*   is theirs for good. That is one behaviour rather than two drivers, and
	*   it is the default because the alternatives are each half wrong: a stage
	*   that only autoplays cannot be touched, and one that only waits opens as
	*   a still photograph of itself.
	* - `autoplay` — the clock, and only the clock. It never hands over.
	* - `none` — nothing. The walk stands wherever it was left.
	*
	* An explicit `progress` prop outranks all three: a stage bound to page
	* scroll is a controlled component, and a driver fighting the page for the
	* same number is the bug you would spend an afternoon on.
	*/
	driver: _enum([
		"autoplay",
		"drag",
		"none"
	]).default("drag"),
	/** Multiplier on the pace: the figure's walking speed for `autoplay`, the hand for `drag`. */
	speed: number().min(0).max(6).default(1),
	/**
	* Whether the walk takes the WHEEL and the TOUCH away from the page.
	*
	* True for a stage that fills the screen — it is the page, so there is
	* nothing to take it from. False for one sitting in a column of prose,
	* where capturing them means a reader who scrolls past it has their scroll
	* eaten and a reader on a phone has their finger trapped. Dragging with a
	* mouse and stepping with the arrow keys work either way, because neither
	* is a gesture the page also wants.
	*
	* Even when captured, the wheel is handed BACK at the ends of an open
	* walk: scrolling past the last banner should carry on down the page
	* rather than press silently into a wall.
	*/
	capture: boolean().default(true)
});
/**
* How far a drag of one pixel carries you, as a fraction of the whole walk.
*
* Set from the gesture rather than from the world: a full-height drag on a
* laptop is roughly 800px, and it should cover a good stretch of the hall
* without throwing you to the far end — a fifth of it. Scaling by the walk's
* LENGTH instead would make a long walk feel like treacle and a short one
* uncontrollable, since the hand doing the dragging is the same size either
* way.
*/
const WALK_PER_PIXEL = .2 / 800;
/** A wheel notch is ~100 deltaY; make one notch a comfortable pace. */
const WALK_PER_WHEEL = .2 / 1400;
/**
* How fast a flick dies, as a time constant in seconds. Long enough that a
* throw coasts and reads as weight, short enough that letting go never feels
* like losing the wheel.
*/
const COAST_TAU = .32;
/** Below this, in walks per second, coasting has stopped. */
const COAST_FLOOR = .0015;
/**
* Distance covered by a drag, in normalized walk. Dragging UP goes forward,
* as pushing a page up does.
*
* Vertical only, and it takes only the axis it uses: a diagonal drag reading
* off both would do something neither axis promised, and every scroll
* convention this borrows from — the page, the reel, the deck — is
* one-dimensional.
*/
function dragWalk(dy, speed) {
	return -dy * WALK_PER_PIXEL * speed;
}
/** Distance covered by a wheel event. Wheel down goes forward, as on a page. */
function wheelWalk(deltaY, speed) {
	return deltaY * WALK_PER_WHEEL * speed;
}
/** A flick's remaining velocity after `dt`, or exactly zero once it is spent. */
function coast(velocity, dt) {
	const next = velocity * Math.exp(-dt / COAST_TAU);
	return Math.abs(next) < COAST_FLOOR ? 0 : next;
}
/**
* Keep a position on the walk.
*
* A closed walk wraps, because it has no ends. An open one CLAMPS — dragging
* past the last banner into unlit nothing is not a place the stage has
* anything to show, and the camera extrapolates straight past the end of the
* path rather than stopping, so without this the viewer can pull themselves
* out of the room entirely.
*/
function holdOnWalk(walk, closed) {
	if (!closed) return Math.min(1, Math.max(0, walk));
	return (walk % 1 + 1) % 1;
}
/**
* The stop before or after where you are.
*
* Ties are broken FORWARD deliberately: standing exactly on a stop and
* pressing "next" has to move you, and floating point means "exactly" is a
* question of the last bit. The epsilon is what stops an arrow key from
* landing you back where you started.
*/
function nextStop(stops, from, direction, closed = false) {
	if (stops.length === 0) return from;
	const sorted = [...stops].sort((a, b) => a - b);
	const EPS = 1e-4;
	const found = direction > 0 ? sorted.find((s) => s > from + EPS) : [...sorted].reverse().find((s) => s < from - EPS);
	if (found !== void 0) return found;
	if (closed) return direction > 0 ? sorted[0] : sorted[sorted.length - 1];
	return direction > 0 ? sorted[sorted.length - 1] : sorted[0];
}
/** How long a step between stops takes, seconds. */
const TRAVEL_SECONDS = .75;
/**
* Ease for a step: fast out of the old stop, gentle into the new one.
*
* A step between two banners is a camera move, and a camera move that starts
* and ends abruptly reads as a cut that failed. This is the standard
* smootherstep — zero velocity AND zero acceleration at both ends, so the
* move has no visible seam at either.
*/
function travelEase(t) {
	const x = Math.min(1, Math.max(0, t));
	return x * x * x * (x * (x * 6 - 15) + 10);
}
/**
* Interpolate along the walk the short way round.
*
* On a closed walk the two stops either side of the seam are ADJACENT, and
* lerping their numbers takes the long way through the whole room. Stepping
* from the last banner to the first has to be one step, not eighteen.
*/
function travelBetween(from, to, t, closed) {
	let delta = to - from;
	if (closed) {
		if (delta > .5) delta -= 1;
		if (delta < -.5) delta += 1;
	}
	return holdOnWalk(from + delta * t, closed);
}
// packages/paperlab/src/stage/useWalk.ts
function useWalk({ path, motion, progress, figureSpeed, stops, reduced, onProgress }) {
	const gl = useThree((s) => s.gl);
	const walk = useRef(progress ?? 0);
	const velocity = useRef(0);
	const dragged = useRef(false);
	const travel = useRef(null);
	const controlled = progress !== void 0;
	const interactive = !controlled && motion.driver === "drag";
	/**
	* Whether the viewer has taken the walk over. Until they do, `drag` drifts
	* on the clock — so the stage is moving when it opens AND is yours the
	* moment you touch it. A ref, not state: taking over must not re-render a
	* scene graph mid-gesture.
	*/
	const engaged = useRef(false);
	const travelTo = useCallback((target) => {
		engaged.current = true;
		velocity.current = 0;
		const to = holdOnWalk(target, path.closed);
		if (reduced) {
			walk.current = to;
			travel.current = null;
			return;
		}
		travel.current = {
			from: walk.current,
			to,
			t: 0
		};
	}, [path.closed, reduced]);
	const step = useCallback((direction) => {
		const from = travel.current?.to ?? walk.current;
		travelTo(nextStop(stops, from, direction, path.closed));
	}, [
		stops,
		path.closed,
		travelTo
	]);
	useEffect(() => {
		if (controlled) {
			walk.current = progress;
			travel.current = null;
			velocity.current = 0;
		}
	}, [controlled, progress]);
	const canvas = gl.domElement;
	useEffect(() => {
		if (!interactive) return;
		const hadTabIndex = canvas.hasAttribute("tabindex");
		if (!hadTabIndex) canvas.tabIndex = 0;
		const hadRole = canvas.getAttribute("role");
		const hadLabel = canvas.getAttribute("aria-label");
		if (!hadRole) canvas.setAttribute("role", "application");
		if (!hadLabel) canvas.setAttribute("aria-label", "A walk through hanging paper. Drag or use the arrow keys to move along it.");
		const hadTouch = canvas.style.touchAction;
		if (motion.capture) canvas.style.touchAction = "none";
		let pointer = null;
		let lastY = 0;
		let lastAt = 0;
		let startY = 0;
		/** Past this many pixels the gesture is a drag and cannot also be a click. */
		const SLOP = 5;
		const down = (event) => {
			if (!event.isPrimary) return;
			engaged.current = true;
			pointer = event.pointerId;
			dragged.current = false;
			startY = event.clientY;
			lastY = event.clientY;
			lastAt = event.timeStamp;
			velocity.current = 0;
			travel.current = null;
			canvas.setPointerCapture(event.pointerId);
			canvas.style.cursor = "grabbing";
		};
		const move = (event) => {
			if (pointer !== event.pointerId) return;
			const dy = event.clientY - lastY;
			if (Math.abs(event.clientY - startY) > SLOP) dragged.current = true;
			const dt = Math.max((event.timeStamp - lastAt) / 1e3, 1 / 240);
			const moved = dragWalk(dy, motion.speed);
			walk.current = holdOnWalk(walk.current + moved, path.closed);
			velocity.current = moved / dt;
			lastY = event.clientY;
			lastAt = event.timeStamp;
		};
		const up = (event) => {
			if (pointer !== event.pointerId) return;
			pointer = null;
			canvas.style.cursor = "grab";
			if (event.timeStamp - lastAt > 90) velocity.current = 0;
		};
		const wheel = (event) => {
			const lines = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? 400 : 1;
			const moved = wheelWalk(event.deltaY * lines, motion.speed);
			if (!path.closed && (walk.current >= 1 && moved > 0 || walk.current <= 0 && moved < 0)) return;
			engaged.current = true;
			travel.current = null;
			velocity.current = 0;
			walk.current = holdOnWalk(walk.current + moved, path.closed);
			event.preventDefault();
		};
		const key = (event) => {
			const forward = event.key === "ArrowRight" || event.key === "ArrowDown" || event.key === "PageDown";
			const back = event.key === "ArrowLeft" || event.key === "ArrowUp" || event.key === "PageUp";
			if (forward || back) step(forward ? 1 : -1);
			else if (event.key === "Home") travelTo(stops[0] ?? 0);
			else if (event.key === "End") travelTo(stops[stops.length - 1] ?? 1);
			else return;
			engaged.current = true;
			event.preventDefault();
		};
		canvas.style.cursor = "grab";
		canvas.addEventListener("pointerdown", down);
		canvas.addEventListener("pointermove", move);
		canvas.addEventListener("pointerup", up);
		canvas.addEventListener("pointercancel", up);
		if (motion.capture) canvas.addEventListener("wheel", wheel, { passive: false });
		canvas.addEventListener("keydown", key);
		return () => {
			canvas.removeEventListener("pointerdown", down);
			canvas.removeEventListener("pointermove", move);
			canvas.removeEventListener("pointerup", up);
			canvas.removeEventListener("pointercancel", up);
			canvas.removeEventListener("wheel", wheel);
			canvas.removeEventListener("keydown", key);
			canvas.style.cursor = "";
			canvas.style.touchAction = hadTouch;
			if (!hadTabIndex) canvas.removeAttribute("tabindex");
			if (!hadRole) canvas.removeAttribute("role");
			if (!hadLabel) canvas.removeAttribute("aria-label");
		};
	}, [
		canvas,
		interactive,
		motion.speed,
		motion.capture,
		path.closed,
		step,
		travelTo,
		stops
	]);
	const reported = useRef(-1);
	useFrame((_, delta) => {
		if (onProgress && Math.abs(walk.current - reported.current) > 1e-4) {
			reported.current = walk.current;
			onProgress(walk.current);
		}
		if (controlled) return;
		const dt = Math.min(delta, .1);
		if (travel.current) {
			travel.current.t += dt / TRAVEL_SECONDS;
			const { from, to, t } = travel.current;
			walk.current = travelBetween(from, to, travelEase(t), path.closed);
			if (t >= 1) travel.current = null;
			return;
		}
		if ((motion.driver === "autoplay" || interactive && !engaged.current) && !reduced) {
			const perSecond = path.length > 0 ? figureSpeed * motion.speed / path.length : 0;
			walk.current = ((walk.current + perSecond * dt) % 1 + 1) % 1;
			return;
		}
		if (velocity.current !== 0) {
			walk.current = holdOnWalk(walk.current + velocity.current * dt, path.closed);
			velocity.current = coast(velocity.current, dt);
			if (!path.closed && (walk.current <= 0 || walk.current >= 1)) velocity.current = 0;
		}
	});
	return useMemo(() => ({
		walk,
		travelTo,
		step,
		dragged
	}), [travelTo, step]);
}
// packages/paperlab/src/stage/quality.ts
/**
* Render quality tiers.
*
* A stage is the heaviest thing this library draws — tens of thousands of
* subdivided vertices, a shadow pass, a translucent fragment shader and a
* full-screen backdrop — and it has to run on machines nobody developing it
* owns. Quality is deliberately NOT part of `stageSchema`: it describes the
* device, not the artwork, so it must never travel in a preset or a shared
* link. Two people opening the same link should see the same scene at
* whatever fidelity their hardware can hold.
*
* The five knobs, in the order they actually cost:
*
* - `segments` — a CEILING on what `segments: 'auto'` may ask for along the
*   direction a banner's folds run. Quadratic in principle, though a
*   deformer's own floor holds the bottom: `drape` states it needs 48 across
*   its folds, so `low` cannot take the banners below that and should not.
*
*   It used to be written straight over the sheet's `segments` as a number,
*   and that made it **do nothing at all**. A number applies to BOTH axes,
*   the field caps it at 48 on the way down, and the deformer floor raised
*   it back to 48 on the way up — so every tier drew the identical 48 × 48
*   banner. Measured before the fix: 143,644 triangles at `medium` whatever
*   the tier said. Worth remembering as a shape of bug — a knob nobody had
*   measured, in the file that exists to describe what things cost.
* - `shadowMapSize` — the shadow pass re-renders the scene's geometry. 0
*   turns shadows off, which on a weak machine is the difference between
*   moving and not.
* - `dpr` — fragment cost scales with the square of it, and this scene is
*   fragment-heavy (translucency, fog, a full-screen backdrop).
* - `environment` — the studio light. One prefiltered cube built once, then
*   a texture read per fragment for every lit surface in the scene. Measured
*   at a third of the frame at `medium` (51 ms → 33 ms with it off), which
*   makes it the most expensive single thing here after the geometry, so the
*   bottom tier falls back to the flat ambient it replaced.
* - `surround` — one more full-screen draw; cheap, but free to drop.
*/
const qualityNames = [
	"auto",
	"low",
	"medium",
	"high"
];
const qualityTiers = {
	/**
	* Anything with a GPU — and measured to mean it, since `auto` only arrives
	* here after holding 55 fps. `segments: 128` is where the banners' folds
	* actually resolve: the drape asks for 133 across and spent every previous
	* version of this file getting 72, which is the difference between paper
	* that bends and paper with facets. Free on hardware — an M4 Pro holds 120
	* banners at 16 megapixels on the panel's own clock — and unreachable on
	* anything that cannot, because the ladder never promotes a machine there.
	*/
	high: {
		dpr: 2,
		shadowMapSize: 2048,
		segments: 128,
		surround: true,
		contactShadow: true,
		environment: true,
		grade: true
	},
	/** The default worth aiming at: an integrated laptop GPU from the last few years. */
	medium: {
		dpr: 1.5,
		shadowMapSize: 1024,
		segments: 48,
		surround: true,
		contactShadow: false,
		environment: true,
		grade: false
	},
	/**
	* Old integrated graphics, a throttled phone, a software rasterizer. The
	* scene still READS — banners, figure, backlight, walk — it just stops
	* paying for the parts nobody would miss at this framerate.
	*/
	low: {
		dpr: 1,
		shadowMapSize: 0,
		segments: 28,
		surround: true,
		contactShadow: false,
		environment: false,
		grade: false
	}
};
/** The tier to start `auto` from before anything has been measured. */
const INITIAL_TIER = "medium";
const TIER_ORDER = [
	"low",
	"medium",
	"high"
];
function qualityFor(name) {
	return qualityTiers[name === "auto" ? INITIAL_TIER : name];
}
/** One step better, or the same tier if already at the top. */
function tierUp(tier) {
	return TIER_ORDER[Math.min(TIER_ORDER.indexOf(tier) + 1, TIER_ORDER.length - 1)];
}
/** One step worse, or the same tier if already at the bottom. */
function tierDown(tier) {
	return TIER_ORDER[Math.max(TIER_ORDER.indexOf(tier) - 1, 0)];
}
/**
* One verdict from one frame-rate reading: the whole of `auto`'s policy,
* pulled out of the component so it can be tested rather than watched.
*
* `failed` is what keeps the ladder from pumping. The two thresholds cannot
* do it alone: promotion asks for 55 fps and demotion fires below 26, so any
* machine where the next tier up costs more than ~2.1× the current one
* satisfies both conditions forever — rising until it stalls, sinking until
* it is comfortable, and visibly changing the picture every few seconds. That
* ratio is real: `high` measures 2.1× `medium` on a software rasterizer,
* which is precisely the hardware this exists for. So a tier that has once
* failed is never offered again, and the scene can only ever settle.
*/
function settleTier(tier, fps, failed) {
	if (fps < 26) {
		const next = tierDown(tier);
		return next === tier ? {
			tier,
			failed
		} : {
			tier: next,
			failed: tier
		};
	}
	if (fps > 55) {
		const next = tierUp(tier);
		if (next !== tier && next !== failed) return {
			tier: next,
			failed
		};
	}
	return {
		tier,
		failed
	};
}
// packages/paperlab/src/stage/PaperStage.tsx
/**
* Stage mode: paper as architecture, with a figure walking through it.
*
* The one guarantee worth stating — every part of the scene reads the SAME
* walk. The layout arranges along it, the figure follows it, the camera is
* stationed on it, and the source stands at the end of it. Handing those
* four their own copies of a path is the failure this component exists to
* prevent: a colonnade whose aisle the figure does not walk down is not a
* near-miss, it is a completely different picture.
*/
/** A banner: tall, translucent, with folds running the length of its drop. */
/**
* The sheet a stage hangs when the caller does not name one.
*
* Exported because it is the base anyone RESHAPING a banner has to start
* from. A caller who wants a wider drop wants this stock, this grain and
* this drape with different dimensions — and rebuilding it from the schema
* defaults instead gives a sheet of printer paper with no fold in it, which
* is a different object. A second copy of these numbers in a caller is a
* copy free to drift from the one the scene actually falls back to.
*/
const stageBanner = {
	sheet: {
		width: 1.5,
		height: 8.5,
		segments: "auto"
	},
	stock: "vellum",
	surface: { grain: .22 },
	deformers: [{
		type: "drape",
		options: {
			amplitude: .16,
			folds: 3,
			falloff: 1.7,
			gather: .28
		}
	}]
};
const BANNER = stageBanner;
/**
* Split a paragraph across banners, and stack each banner's share DOWN its
* drop rather than across its width.
*
* A banner is roughly six times taller than it is wide, so a line of prose
* set across it wraps to nothing and leaves the other 90% of the paper
* blank. Every reference image runs its text as a vertical column, which is
* both what the shape wants and what makes the paper read as printed rather
* than as a rectangle with a caption.
*/
function splitAcrossBanners(text, banners) {
	const words = text.split(/\s+/).filter(Boolean);
	if (words.length === 0 || banners <= 0) return [];
	const each = Math.floor(words.length / banners);
	const extra = words.length % banners;
	const out = [];
	let at = 0;
	for (let i = 0; i < banners && at < words.length; i++) {
		const take = each + (i < extra ? 1 : 0);
		if (take === 0) break;
		out.push(words.slice(at, at + take).join("\n"));
		at += take;
	}
	return out;
}
/**
* Set a single word down the drop, one letter to a line.
*
* This is what the reference installations do, and it is what the stage was
* accidentally almost doing. Every built-in stage has FEWER words than
* banners — a nave of eighteen carries fifteen — so nearly every column is
* one word, and a one-word column asked for 150px type that no banner is
* wide enough to hold. `wrapLines` then broke it wherever the measure ran
* out, which turned "carried" into `ca / rr / ie / d`: vertical, full-drop,
* and unreadable as a word, because the break points were an accident of
* arithmetic rather than a decision.
*
* Breaking on purpose fixes both halves. One letter a line is legible as
* vertical setting, and it is the line COUNT that then sizes the type, so a
* long word gets small letters and a short word gets big ones — which is
* what makes a rank of banners look set rather than scaled.
*/
function letterColumn(word) {
	return [...word].join("\n");
}
/**
* Type size for a banner carrying `lines` stacked lines — chosen to FILL the
* drop, because a column of type that stops a third of the way down reads as
* a mistake rather than as a design.
*
* The banner's texture is 1024px on its long edge and the column is set at
* 1.25 line-height inside a 6% margin, so `lines × size × 1.25 ≈ 900` is the
* size that lands the last line at the bottom of the paper. Clamped at both
* ends: two words on an eight-metre drop should be enormous, but not so
* enormous they crop, and a dense column still has to stay legible.
*
* **The drop is only half the constraint, and leaving the other half out was
* a real bug.** A banner is also NARROW, and the width was never consulted.
* On the ribbon stage — a 1.05 × 9 strip, so about 105px of measure once the
* margins are off — a two-word column asked for 150px type, every word came
* out wider than the sheet, `wrapLines` broke each one to a letter a line,
* and the column then overran the drop and was silently clipped. The frame
* showed one enormous letter per strip. So `measure` caps the size at
* something the longest word can actually sit on.
*
* The character estimate is exactly that — an estimate. Real advance widths
* need a canvas, which is not available where this is decided, so 0.62em is
* used as a deliberately generous average for a mixed-case serif: erring
* high makes the type a little small, and erring low brings back the letter
* a line. `wrapLines` is still the backstop for a word no size can fit.
*/
function bannerTextSize(lines, longestWord = 0, measure = Number.POSITIVE_INFINITY) {
	const byDrop = 720 / Math.max(lines, 1);
	const byMeasure = longestWord > 0 ? measure / (longestWord * .62) : Number.POSITIVE_INFINITY;
	return Math.floor(Math.min(150, Math.max(26, Math.min(byDrop, byMeasure))));
}
/** The inset the banner column is set inside, on both the sizer and the painter. */
const PADDING = .06;
/**
* The usable width of a banner's texture, in the units `content.size` is in.
*
* Both numbers here are facts about how content is painted, not choices:
* the canvas is `LONG_EDGE` on its long side, and `paintText` insets by
* `padding` of the SHORT side. Stated once so the type sizer and the painter
* cannot drift apart about how much room there is.
*/
function bannerMeasure(sheet, padding = PADDING) {
	const long = Math.max(sheet.width, sheet.height);
	if (!(long > 0)) return Number.POSITIVE_INFINITY;
	return sheet.width / long * 1024 * (1 - padding * 2);
}
/**
* The walk drives the camera; nothing else is allowed to move it.
*
* Including the viewer. Dragging moves you ALONG the walk — it does not orbit
* and it does not look around, because a camera the viewer can aim is a
* camera that can be aimed at the back of the room, and this mode is a
* composed shot rather than a scene you inspect.
*/
function ShotRig({ stage, paperHeight, walk }) {
	const camera = useThree((s) => s.camera);
	const path = useMemo(() => getWalkPath(stage.path), [stage.path]);
	const scale = useMemo(() => ({
		figure: stage.figure.height,
		paper: paperHeight
	}), [stage.figure.height, paperHeight]);
	useFrame(() => {
		const { position, target } = stageCamera(path, walk.current * path.length, scale, stage.shot);
		camera.position.set(position[0], position[1], position[2]);
		camera.lookAt(target[0], target[1], target[2]);
	});
	return null;
}
/**
* Watches the real frame rate and moves the tier.
*
* Deliberately hysteretic and slow: the two thresholds are far apart and
* there is a settling period after every change, because a monitor that
* reacts fast oscillates — dropping quality raises the frame rate, which
* immediately argues for raising quality again, and the scene visibly
* pumps. A machine that cannot hold the floor should sink once and stay.
*
* "And stay" is now enforced rather than hoped for. **A tier that has
* already failed is never offered again**, because the thresholds alone
* cannot prevent the pump: promotion needs 55 fps and demotion needs 26, so
* any machine where the next tier up costs more than about 2.1× the current
* one can satisfy both forever, rising until it stalls and sinking until it
* is comfortable. That ratio is not hypothetical — `high` runs 2.1× the cost
* of `medium` on a software rasterizer, which is exactly the machine this
* watcher exists for. One latch, and the ladder can only ever settle.
*/
function QualityWatch({ tier, onChange }) {
	const samples = useRef([]);
	const settle = useRef(45);
	const window = useRef(20);
	/** The lowest tier that has already proved too expensive here. */
	const failed = useRef(null);
	const settled = useCallback((next) => {
		samples.current = [];
		settle.current = 45;
		window.current = 60;
		return next;
	}, []);
	useFrame((_, delta) => {
		if (settle.current > 0) {
			settle.current -= 1;
			return;
		}
		if (delta > .5) return;
		samples.current.push(delta);
		if (samples.current.length < window.current) return;
		const sorted = [...samples.current].sort((a, b) => a - b);
		const fps = 1 / sorted[Math.floor(sorted.length / 2)];
		samples.current = [];
		window.current = 60;
		const verdict = settleTier(tier, fps, failed.current);
		failed.current = verdict.failed;
		if (verdict.tier !== tier) onChange(settled(verdict.tier));
	});
	return null;
}
function PaperStageScene({ stage: stageInput, quality = "auto", onQualityChange, layout = "colonnade", layoutOptions, papers, images, text, preset, count = 22, progress, motion, onVisit, onProgress, reducedMotion }) {
	const still = usePrefersReducedMotion(reducedMotion);
	const [tier, setTier] = useState(quality === "auto" ? INITIAL_TIER : quality);
	useEffect(() => {
		if (quality !== "auto") setTier(quality);
	}, [quality]);
	/**
	* Report the tier when the TIER moves — never because the consumer
	* re-rendered.
	*
	* Held in a ref rather than named as a dependency, because the natural way
	* to write this prop is an inline arrow, and an inline arrow is a new
	* function on every render of the page above. Depending on it turned a
	* notification into a pump: report → consumer stores the tier → consumer
	* re-renders → new callback identity → report again, forever. The editor
	* spent every frame in stage mode servicing that loop, which is what made
	* the whole app feel frozen the moment you touched anything.
	*/
	const reportQuality = useRef(onQualityChange);
	useEffect(() => {
		reportQuality.current = onQualityChange;
	});
	useEffect(() => {
		reportQuality.current?.(tier);
	}, [tier]);
	const settings = quality === "auto" ? qualityTiers[tier] : qualityFor(quality);
	/**
	* Serialized deps, the way `PaperFieldMesh` already does it.
	*
	* `stage` arrives from an editor or a page as a fresh object literal every
	* render, so keying on its identity re-ran a full `stageSchema.parse` and a
	* walk resample for a value that had not changed. Harmless once, and it was
	* the reason each iteration of the quality-report pump above cost as much as
	* it did. What the scene depends on is the stage's SHAPE, which is what this
	* key is.
	*/
	const stageKey = JSON.stringify(stageInput ?? {});
	const stage = useMemo(() => stageSchema.parse(stageInput ?? {}), [stageKey]);
	const path = useMemo(() => getWalkPath(stage.path), [stage.path]);
	/**
	* The rig, resolved ONCE and handed to everything that has to agree with
	* it — the lamps, the environment, the cyclorama, and the transmission
	* through every banner. The room's own colours override the preset's,
	* because in this mode the sky is not a backdrop the light happens to sit
	* in front of: it IS the light, so a stage whose source is warm cannot
	* have a cold room.
	*/
	const rig = useMemo(() => {
		return {
			...resolveLighting(stage.lighting, stage.light),
			sky: {
				zenith: stage.source.zenith,
				horizon: stage.source.color,
				ground: stage.ground.color
			}
		};
	}, [
		stage.lighting,
		stage.light,
		stage.source.zenith,
		stage.source.color,
		stage.ground.color
	]);
	const sheetDims = useMemo(() => {
		const { width, height } = resolveConfig({ preset: preset ?? BANNER }).sheet;
		return {
			width,
			height
		};
	}, [preset]);
	const paperHeight = sheetDims.height;
	const paperWidth = sheetDims.width;
	const paper = preset ?? BANNER;
	const resolvedLayoutOptions = useMemo(() => {
		const schema = getLayout(layout).optionsSchema;
		return schema instanceof ZodObject && "path" in schema.shape ? {
			...layoutOptions,
			path: stage.path
		} : layoutOptions;
	}, [
		layout,
		layoutOptions,
		stage.path
	]);
	const slots = useMemo(() => {
		if (papers) return papers;
		if (images) return void 0;
		if (text !== void 0) {
			const split = Array.isArray(text) ? text : splitAcrossBanners(text, count);
			const columns = split.every((c) => !c.includes("\n")) ? split.map(letterColumn) : split;
			const size = bannerTextSize(columns.reduce((n, c) => Math.max(n, c.split("\n").length), 1), columns.reduce((n, c) => c.split("\n").reduce((m, w) => Math.max(m, w.length), n), 1), bannerMeasure(sheetDims, PADDING));
			return columns.map((column) => ({ content: {
				type: "text",
				text: column,
				size,
				align: "center",
				valign: "center",
				color: "#241f1a",
				lineHeight: 1.25,
				font: "Georgia, \"Times New Roman\", serif",
				weight: 400,
				padding: PADDING
			} }));
		}
		return Array.from({ length: count }, () => ({}));
	}, [
		papers,
		images,
		text,
		count,
		sheetDims
	]);
	const drive = stageMotionSchema.parse(motion ?? {});
	/**
	* Where the papers stand along the walk, so stepping lands ON them.
	*
	* Only a layout that arranges along a path can answer; anything else gets
	* an even spread, which is still somewhere to stop and is better than an
	* arrow key that does nothing.
	*/
	const slotCount = slots?.length ?? images?.length ?? count;
	const stops = useMemo(() => {
		const spec = getLayout(layout);
		const placed = spec.walkStops?.(slotCount, spec.optionsSchema.parse(resolvedLayoutOptions ?? {}));
		if (placed && placed.length > 0) return placed;
		return Array.from({ length: slotCount }, (_, i) => slotCount > 1 ? i / (slotCount - 1) : .5);
	}, [
		layout,
		resolvedLayoutOptions,
		slotCount
	]);
	const walk = useWalk({
		path,
		motion: drive,
		progress,
		figureSpeed: stage.figure.speed,
		stops,
		reduced: still,
		onProgress
	});
	const surroundRadius = useMemo(() => Math.max(path.length * 1.6, paperHeight * 9), [path.length, paperHeight]);
	const source = useMemo(() => {
		const [x, z] = walkPoint(path, path.length + stage.source.beyond);
		const [tx, tz] = path.tangentAt(1);
		const size = paperHeight * stage.source.spread;
		return {
			position: [
				x,
				size * .35,
				z
			],
			yaw: Math.atan2(-tx, -tz),
			size
		};
	}, [
		path,
		stage.source.beyond,
		stage.source.spread,
		paperHeight
	]);
	return /* @__PURE__ */ jsxs(LightRig, {
		rig,
		children: [
			/* @__PURE__ */ jsx(ShotRig, {
				stage,
				paperHeight,
				walk: walk.walk
			}),
			/* @__PURE__ */ jsx(PaperLighting, {
				rig,
				floor: 0,
				scale: 60,
				reducedMotion,
				shadowMapSize: settings.shadowMapSize,
				contactShadow: settings.contactShadow,
				environment: settings.environment
			}),
			quality === "auto" && /* @__PURE__ */ jsx(QualityWatch, {
				tier,
				onChange: setTier
			}),
			stage.source.surround && settings.surround && /* @__PURE__ */ jsx(Surround, {
				radius: surroundRadius,
				sky: rig.sky
			}),
			stage.source.enabled && /* @__PURE__ */ jsx(Source, {
				size: source.size,
				position: source.position,
				yaw: source.yaw,
				color: rig.sky.horizon
			}),
			stage.ground.enabled && /* @__PURE__ */ jsx(Floor, {
				size: surroundRadius * 1.3,
				color: stage.ground.color,
				slab: stage.ground.slab
			}),
			stage.room.enabled && stage.room.doorway.enabled && stage.source.enabled && /* @__PURE__ */ jsx(Doorway, {
				position: source.position,
				yaw: source.yaw,
				size: source.size,
				opening: stage.room.doorway.opening,
				color: stage.room.doorway.color,
				extent: surroundRadius * .9
			}),
			stage.room.enabled && stage.room.columns.enabled && /* @__PURE__ */ jsx(Columns, {
				path,
				ceiling: paperHeight * stage.room.height,
				spacing: stage.room.columns.spacing,
				width: stage.room.columns.width,
				offset: stage.room.columns.offset,
				color: stage.room.columns.color
			}),
			stage.suspension.type !== "none" && /* @__PURE__ */ jsx(Suspension, {
				layout,
				layoutOptions: resolvedLayoutOptions ?? {},
				count: slots?.length ?? count,
				sheet: {
					width: paperWidth,
					height: paperHeight
				},
				paperHeight,
				ceiling: paperHeight * stage.room.height,
				color: stage.suspension.color,
				type: stage.suspension.type,
				hardware: stage.suspension.hardware
			}),
			stage.room.enabled && /* @__PURE__ */ jsx(Ceiling, {
				size: surroundRadius * 1.3,
				height: paperHeight * stage.room.height,
				color: stage.room.color
			}),
			/* @__PURE__ */ jsx(PaperFieldMesh, {
				preset: paper,
				segmentCeiling: settings.segments,
				papers: slots,
				images,
				layout,
				layoutOptions: resolvedLayoutOptions,
				motion: { driver: "none" },
				entrance: { type: "none" },
				reducedMotion,
				onSelect: drive.driver === "drag" && progress === void 0 ? (paperIndex) => {
					if (walk.dragged.current) return;
					walk.travelTo(stops[paperIndex] ?? 0);
					onVisit?.(paperIndex);
				} : void 0
			}),
			stage.showFigure && /* @__PURE__ */ jsx(Figure, {
				path: stage.path,
				figure: stage.figure,
				distanceRef: walk.walk,
				walkLength: path.length,
				frozen: reducedMotion
			}),
			settings.grade && /* @__PURE__ */ jsx(GradePass, {
				grade: stage.grade,
				film: rig.film
			})
		]
	});
}
/** `<PaperStage />` owns its Canvas; `<PaperStageScene />` drops into an existing one. */
function PaperStage({ children, className, style, ...sceneProps }) {
	const dpr = qualityFor(sceneProps.quality ?? "auto").dpr;
	return /* @__PURE__ */ jsx("div", {
		className,
		style: {
			width: "100%",
			height: "100%",
			...style
		},
		children: /* @__PURE__ */ jsxs(Canvas, {
			shadows: CANVAS_SHADOWS,
			dpr: [1, dpr],
			camera: {
				fov: 38,
				near: .05,
				far: 400
			},
			onCreated: ({ scene }) => {
				scene.background = new THREE.Color("#0c0a0b");
			},
			children: [
				/* @__PURE__ */ jsx(PaperStageScene, { ...sceneProps }),
				children,
				/* @__PURE__ */ jsx(ReleaseContextOnUnmount, {})
			]
		})
	});
}
// packages/paperlab/src/stage/walks.ts
/**
* Named walks. A path is a list of control points, which is the right thing
* to serialize and the wrong thing to put in front of someone — nobody wants
* to type coordinates to find out what a curved colonnade looks like. These
* are the shapes worth starting from; every one resolves to ordinary points,
* so editing on from here stays possible.
*/
const walkNames = [
	"straight",
	"bend",
	"ess",
	"ring",
	"spiral"
];
const walks = {
	/** Straight down the nave, away from the camera. The reference shot. */
	straight: {
		points: [[0, 16], [0, -20]],
		closed: false
	},
	/** One long curve, so the far end of the colonnade stays hidden until you reach it. */
	bend: {
		points: [
			[-2, 16],
			[0, 6],
			[5, -3],
			[12, -10]
		],
		closed: false
	},
	/** Two opposed curves — the walk turns twice and the banners turn with it. */
	ess: {
		points: [
			[6, 17],
			[-3, 7],
			[3, -5],
			[-6, -17]
		],
		closed: false
	},
	/** A closed loop: the only walk `phase` can slide, and the only endless one. */
	ring: {
		points: [
			[11, 0],
			[0, 11],
			[-11, 0],
			[0, -11]
		],
		closed: true
	},
	/** Inward and tightening — the space closes as the figure goes deeper. */
	spiral: {
		points: [
			[14, 2],
			[2, 13],
			[-11, 1],
			[-1, -9],
			[7, -2],
			[1, 4]
		],
		closed: false
	}
};
function getWalk(name) {
	return walks[name];
}
// packages/paperlab/src/stage/presets.ts
/** A banner: tall, translucent, folds running the length of its drop. */
const banner = (width, height, drape = {}) => ({
	sheet: {
		width,
		height,
		segments: "auto"
	},
	stock: "vellum",
	surface: { grain: .22 },
	deformers: [{
		type: "drape",
		options: {
			amplitude: .16,
			folds: 3,
			falloff: 1.7,
			gather: .28,
			...drape
		}
	}]
});
const stagePresets = {
	nave: {
		id: "nave",
		label: "Nave",
		description: "A straight aisle of hanging banners, lit from the far end.",
		stage: {
			path: walks.straight,
			shot: {
				shot: "follow",
				distance: 5,
				lookAhead: 12,
				offset: 1.5
			},
			lighting: "nave",
			room: { columns: { enabled: true } }
		},
		layout: "colonnade",
		layoutOptions: {
			aisle: 2.6,
			twist: 22,
			drape: .6,
			rise: .3
		},
		paper: banner(1.5, 8.5),
		count: 18,
		text: "the paper remembers every hand that folded it and every room it was carried through"
	},
	procession: {
		id: "procession",
		label: "Procession",
		description: "The walk turns twice, so the far end stays hidden until you reach it.",
		stage: {
			path: walks.ess,
			shot: {
				shot: "low",
				distance: 4,
				lookAhead: 9,
				offset: 1.1
			},
			lighting: "nave",
			figure: { speed: 1.05 }
		},
		layout: "colonnade",
		layoutOptions: {
			aisle: 2.2,
			twist: 34,
			breathe: .45,
			drape: .7
		},
		paper: banner(1.3, 9.5, {
			folds: 4,
			amplitude: .2
		}),
		count: 28,
		text: "every letter you did not send is still folded somewhere in the dark waiting to be read aloud"
	},
	cloister: {
		id: "cloister",
		label: "Cloister",
		description: "A closed loop. The figure walks it forever and the banners drift past.",
		stage: {
			path: walks.ring,
			shot: {
				shot: "follow",
				distance: 4.5,
				lookAhead: 8,
				offset: 1.2
			},
			lighting: "nave",
			suspension: { hardware: "peg" }
		},
		layout: "colonnade",
		layoutOptions: {
			aisle: 2.4,
			twist: 18,
			rise: .22
		},
		paper: banner(1.6, 7.5),
		count: 24,
		text: "around and around and the same words come back changed"
	},
	threshold: {
		id: "threshold",
		label: "Threshold",
		description: "A few enormous sheets, wide enough apart to walk between and read.",
		stage: {
			path: {
				points: [[0, 9], [0, -11]],
				closed: false
			},
			shot: {
				shot: "follow",
				distance: 6.5,
				lookAhead: 9,
				offset: .9
			},
			lighting: "nave",
			figure: { speed: .85 },
			/**
			* The one room in the set with a COLOUR in it.
			*
			* Every other stage is a warm neutral corridor, and white paper against
			* warm neutral is white paper against nothing — the sheets and the room
			* sit at the same temperature and the picture flattens. Against a
			* saturated ground the paper sings, which is why the installations
			* worth copying are shot in rooms painted terracotta and washed with
			* gels rather than in white boxes.
			*
			* `source.color` is the horizon and `ground.color` the floor of the
			* same three-stop sky that builds the environment map, so the light
			* bouncing onto the sheets is the room's own colour and cannot
			* disagree with the walls the viewer can see.
			*/
			source: {
				spread: 1.1,
				color: "#ffd7a8",
				zenith: "#3d1c12"
			},
			ground: { color: "#6b2f1d" },
			room: { doorway: {
				enabled: true,
				color: "#4a2013"
			} }
		},
		layout: "colonnade",
		layoutOptions: {
			aisle: 2.4,
			twist: 14,
			breathe: .18,
			margin: .12,
			rise: .2
		},
		paper: banner(2.6, 10, {
			folds: 2,
			amplitude: .24,
			falloff: 2
		}),
		count: 10,
		text: "stand closer and read what it cost to write this down"
	},
	/**
	* The one stage that is not a colonnade of banners.
	*
	* A ribbon reaches the floor and keeps going, and everything built in the
	* last four phases exists so that this reads: a room with a ceiling to
	* hang from, hardware to hang by, type that can be set down a length
	* without looking like a caption, and a `roll` that begins at the floor
	* line rather than at the sheet's centre.
	*/
	ribbon: {
		id: "ribbon",
		label: "Ribbon",
		description: "Printed strips falling the full drop of the room, pooling where they land.",
		stage: {
			path: walks.straight,
			shot: {
				shot: "follow",
				distance: 4.6,
				height: 2.3,
				lookAhead: 3.6,
				offset: .34
			},
			lighting: "nave",
			room: { height: 1.12 },
			source: { spread: 1.3 },
			suspension: { hardware: "clip" }
		},
		layout: "colonnade",
		layoutOptions: {
			aisle: 1.75,
			twist: 5,
			breathe: .1,
			margin: .06,
			rise: .06,
			drape: .2,
			hover: -.22
		},
		paper: {
			sheet: {
				width: 1.05,
				height: 9,
				segments: "auto"
			},
			stock: "printer",
			surface: { grain: .2 },
			behavior: {
				type: "ribbon",
				pool: .22,
				curl: .34,
				drape: .6
			}
		},
		count: 8,
		text: "the paper kept going long after the floor ran out from under it and nobody moved to pick it up we let it lie there the way you let a letter lie it had come down from a height no one could name and it held the shape of the fall in its folds someone inked it once and you can still read the last of it where the light gets in a room is only a room until you hang a thing in it then it is a place you walk across slowly the strips move when the door opens and settle again before you reach them paper holds what it was rolled around it holds being flat too and it will go back to flat if you leave it alone long enough but not today today it lies in a curve at the foot of the wall and the curve is the whole point the floor was never meant to hold this much so the paper takes over where the floor gives up it pools the way water would if water could be inked we came to look at the light we stayed for the paper on the ground"
	},
	archive: {
		id: "archive",
		label: "Archive",
		description: "Narrow strips packed tight, a corridor of records you edge through.",
		stage: {
			path: walks.bend,
			shot: {
				shot: "low",
				distance: 8,
				lookAhead: 13,
				offset: .5
			},
			lighting: "nave",
			ground: { color: "#0b0908" },
			source: { spread: 1.1 },
			suspension: { type: "rod" }
		},
		layout: "colonnade",
		layoutOptions: {
			aisle: 1.7,
			twist: 44,
			breathe: .5,
			drape: .75,
			rise: .4
		},
		paper: banner(.85, 11, {
			folds: 2,
			amplitude: .12
		}),
		count: 44,
		text: "catalogued indexed cross referenced filed and never once opened by anyone at all"
	}
};
function getStagePreset(id) {
	const preset = stagePresets[id];
	if (!preset) throw new Error(`[paperlab] Unknown stage preset "${id}". Available: ${Object.keys(stagePresets).join(", ")}`);
	return preset;
}
function listStagePresets() {
	return Object.keys(stagePresets);
}
// packages/paperlab/src/stage/export.ts
/** How many viewport-heights of scroll the walk is spread over. */
const SCROLL_HEIGHTS = 4;
/** Which named walk these points are, if any — the export reads better for it. */
function walkNameFor(path) {
	const key = JSON.stringify({
		points: path.points,
		closed: path.closed
	});
	return walkNames.find((name) => JSON.stringify({
		points: walks[name].points,
		closed: walks[name].closed
	}) === key);
}
/** Deep-strip anything that already equals the schema default. */
function stripDefaults(value, defaults) {
	if (Array.isArray(value) || Array.isArray(defaults)) return JSON.stringify(value) === JSON.stringify(defaults) ? void 0 : value;
	if (value && defaults && typeof value === "object" && typeof defaults === "object") {
		const out = {};
		for (const [key, child] of Object.entries(value)) {
			const kept = stripDefaults(child, defaults[key]);
			if (kept !== void 0) out[key] = kept;
		}
		return Object.keys(out).length > 0 ? out : void 0;
	}
	return value === defaults ? void 0 : value;
}
/** The stage config with defaults removed — what actually needs writing down. */
function diffStage(stage) {
	const resolved = stageSchema.parse(stage);
	const diff = stripDefaults(resolved, stageSchema.parse({})) ?? {};
	if (diff.path !== void 0) diff.path = resolved.path;
	return diff;
}
/**
* JSON.stringify, except an array of plain numbers stays on one line. A walk
* is a list of coordinate pairs, and the default pretty-printer spreads each
* `[6, 17]` over four lines — twenty lines of punctuation for one gentle
* curve. Exported code is a product surface; it should read like something a
* person wrote.
*/
function stringifyStage(value, indent = 0) {
	const pad = "  ".repeat(indent);
	const inner = "  ".repeat(indent + 1);
	if (Array.isArray(value)) {
		if (value.length === 0) return "[]";
		if (value.every((v) => typeof v === "number")) return `[${value.join(", ")}]`;
		return `[\n${value.map((v) => `${inner}${stringifyStage(v, indent + 1)}`).join(",\n")}\n${pad}]`;
	}
	if (value && typeof value === "object") {
		const entries = Object.entries(value);
		if (entries.length === 0) return "{}";
		return `{\n${entries.map(([k, v]) => `${inner}${JSON.stringify(k)}: ${stringifyStage(v, indent + 1)}`).join(",\n")}\n${pad}}`;
	}
	return JSON.stringify(value);
}
const SHOT_PHRASES = {
	follow: "from behind and a little above them, looking up the walk",
	lead: "from in front, walking backward as they come on",
	low: "from down at floor level, looking up the banners",
	wide: "from off to one side, level with them"
};
/** The one-line visual an agent verifies after `npm run dev`. */
function describeStage(input) {
	const stage = stageSchema.parse(input.stage);
	const count = input.count ?? 22;
	const walk = walkNameFor(stage.path);
	const parts = [];
	const shape = walk === "straight" || walk === void 0 ? "a straight walk" : walk === "ring" ? "a closed loop of a walk" : `an "${walk}" walk that curves as it goes`;
	parts.push(`${count} tall paper banners standing along ${shape}`);
	if (input.text?.trim()) parts.push("each printed with a column of your text running down it");
	else if (input.images?.length) parts.push(`each printed with one of ${input.images.length} pictures`);
	parts.push(`seen ${SHOT_PHRASES[stage.shot.shot]}`);
	if (stage.showFigure) parts.push("a small dark figure walking between them");
	if (stage.room.enabled) parts.push("a ceiling overhead and seams in the poured floor, so the hall has a knowable size");
	parts.push(stage.lighting === "nave" ? "the whole space dim and lit from behind, so the paper glows and the far end of the walk is a bright void" : `lit with the "${stage.lighting}" preset`);
	const moved = Object.entries(stage.light).filter(([, value]) => value !== void 0).map(([key]) => key);
	if (moved.length > 0) parts.push(`with its ${moved.join(", ")} set by hand`);
	if (input.scroll) parts.push(stage.showFigure ? "and scrolling the page walks the figure deeper into it" : "and scrolling the page carries the camera deeper into it");
	return parts.join(", ");
}
/**
* The pictures, as a caller could actually paste them.
*
* An uploaded image lives in the editor as a data URL — a hundred kilobytes
* and up of base64 — and pasting that into a source file is not an export,
* it is a hostage situation. So an upload becomes a PLACEHOLDER path, the
* right number of them in the right order, and the snippet says what it did.
* A referenced URL is already something the receiver can fetch, so it
* travels verbatim.
*
* Emitting nothing was the other option and it is worse: the reader gets a
* stage of blank banners and no clue that the pictures were the point.
*/
function exportableImages(images) {
	let substituted = false;
	return {
		list: images.map((src, i) => {
			if (!src.startsWith("data:")) return src;
			substituted = true;
			return `/banner-${i + 1}.jpg`;
		}),
		substituted
	};
}
function propLines(input, indent) {
	const lines = [];
	if (input.paper) lines.push(`${indent}preset={banner}`);
	if (input.text?.trim()) lines.push(`${indent}text={text}`);
	if (input.images?.length) lines.push(`${indent}images={images}`);
	if (input.count !== void 0) lines.push(`${indent}count={${input.count}}`);
	if (input.layout !== "colonnade") lines.push(`${indent}layout="${input.layout}"`);
	const layoutOptions = input.layoutOptions ?? {};
	const layoutDefaults = getLayout(input.layout).defaults;
	const changed = {};
	for (const [key, value] of Object.entries(layoutOptions)) if (JSON.stringify(value) !== JSON.stringify(layoutDefaults[key])) changed[key] = value;
	if (Object.keys(changed).length > 0) lines.push(`${indent}layoutOptions={${stringifyStage(changed).replace(/\n\s*/g, " ")}}`);
	lines.push(`${indent}stage={stage}`);
	return lines.join("\n");
}
/** Component source shared by the JSX snippet and the agent payload. */
function buildStageComponentSource(input) {
	const name = input.componentName ?? "PaperNave";
	const stageConst = `const stage = ${stringifyStage(diffStage(input.stage))} satisfies StageConfigInput`;
	const bannerConst = input.paper ? `\n\nconst banner = ${stringifyStage(diffConfig(paperConfigSchema.parse(input.paper)))} satisfies PaperConfigInput` : "";
	const textConst = input.text?.trim() ? `\n\nconst text = ${JSON.stringify(input.text)}` : "";
	const scrolls = stageSchema.parse(input.stage).showFigure ? "walk the figure" : "move the camera";
	const images = input.images?.length ? exportableImages(input.images) : null;
	const imagesConst = images ? `\n${images.substituted ? "\n// Your uploaded pictures cannot travel in a snippet, so these are\n// placeholders in the same order. Point them at your own files." : ""}\nconst images = ${JSON.stringify(images.list, null, 2)}` : "";
	if (!input.scroll) return `import { PaperStage, type StageConfigInput } from 'paperlab/stage'${input.paper ? "\nimport type { PaperConfigInput } from 'paperlab'" : ""}

${stageConst}${bannerConst}${textConst}${imagesConst}

export function ${name}() {
  return (
    <PaperStage
${propLines(input, "      ")}
    />
  )
}`;
	return `import { useEffect, useRef, useState } from 'react'
import { PaperStage, type StageConfigInput } from 'paperlab/stage'${input.paper ? "\nimport type { PaperConfigInput } from 'paperlab'" : ""}

${stageConst}${bannerConst}${textConst}${imagesConst}

export function ${name}() {
  const ref = useRef<HTMLDivElement>(null)
  const [progress, setProgress] = useState(0)

  // Scroll the section, ${scrolls}. The stage is pinned for the height
  // of the section, so the page scrolling past it IS the walk.
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const onScroll = () => {
      const { top, height } = el.getBoundingClientRect()
      const travel = Math.max(height - window.innerHeight, 1)
      setProgress(Math.min(Math.max(-top / travel, 0), 1))
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  return (
    <div ref={ref} style={{ height: '400vh' }}>
      <div style={{ position: 'sticky', top: 0, height: '100vh' }}>
        <PaperStage
${propLines(input, "          ")}
          progress={progress}
        />
      </div>
    </div>
  )
}`;
}
/** The self-contained stage integration brief — one paste into a coding agent. */
function buildStageAgentPayload(input) {
	const name = input.componentName ?? "PaperNave";
	const sizing = input.scroll ? `4. Sizing: the component brings its own height. It reserves ${SCROLL_HEIGHTS} viewport
   heights of scroll and pins the canvas inside that. Drop it into the page
   flow as a section; do NOT wrap it in a fixed-height container.` : `4. Sizing: the component fills its parent container. Place it where I ask;
   give the parent an explicit height.`;
	return `Integrate a Paperlab stage (${stageSchema.parse(input.stage).showFigure ? "paper as architecture, with a figure walking through it" : "paper as architecture, banners hung along a walk you move through"}) into this project. (paperlab agent-payload v3)

1. Install the dependencies:

   npm i paperlab three @react-three/fiber gsap @react-three/postprocessing postprocessing

   The last two are only needed by stage mode (<Paper> and <PaperField> do
   not use them), and they are optional even here: <PaperStage> loads the
   print pass on demand, so a stage without them renders, just without the
   tone curve, bloom, vignette and grain. Install them to get the grade.

2. Create the component below as \`components/${name}.tsx\` (or the project's
   component convention). It is self-contained: it owns its own <Canvas>,
   its own camera and its own lighting:

\`\`\`tsx
${buildStageComponentSource(input)}
\`\`\`

3. Placement: this is a full-bleed scene, not an inline element. Give it the
   full width of the viewport.

${sizing}

5. Verify: run the dev server. You should see ${describeStage(input)}.
   If the canvas is blank, the container almost certainly has no height. Give
   it one (this is the classic React Three Fiber integration bug, not a
   paperlab bug).

Constraints: don't modify the stage values; the camera is driven by the
stage's own shot, so don't add OrbitControls; three >= 0.160 and React 19 are
required; the component needs no props.`;
}
export { PaperStage, PaperStageScene, buildStageAgentPayload, buildStageComponentSource, createWalkPath, describeStage, diffStage, getStagePreset, getWalk, listStagePresets, qualityNames, shotNames, stageBanner, stagePresets, stageSchema, walkNames, walks };
