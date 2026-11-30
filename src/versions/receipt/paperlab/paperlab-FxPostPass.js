// Paperlab by Noor Mtir (github.com/NourMtir0722/Paperlab), Apache-2.0. Bundled build, copied unmodified; see NOTICE and LICENSE beside this file.
import { g as FX_BLOOM_THRESHOLD, h as FX_BLOOM, r as fxQualityFor, s as flameAnchors } from "./paperlab-quality.js";
import { useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";
import { jsx, jsxs } from "react/jsx-runtime";
import { Bloom, DepthOfField, EffectComposer, ToneMapping } from "@react-three/postprocessing";
import { BlendFunction, Effect, ToneMappingMode } from "postprocessing";
const FRAGMENT = `
uniform vec4 uSources[16];
uniform int uCount;
uniform float uTime;
uniform float uAmount;
uniform vec3 uWarm;
uniform float uGrade;

float hzHash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123); }
float hzNoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hzHash(i), hzHash(i + vec2(1.0, 0.0)), u.x), mix(hzHash(i + vec2(0.0, 1.0)), hzHash(i + vec2(1.0, 1.0)), u.x), u.y);
}

// Heat haze: the air above a flame is hotter than the air beside it, and
// light bends through the difference. A few pixels of upward-scrolling
// displacement, only in the column above each flame, fading with height.
void mainUv(inout vec2 uv) {
  vec2 offset = vec2(0.0);
  for (int i = 0; i < 16; i++) {
    if (i >= uCount) break;
    vec4 s = uSources[i];
    vec2 d = uv - s.xy;
    float h = max(s.z, 1e-4);
    float above = d.y / h;
    if (above < -0.1 || above > 3.2) continue;
    float across = abs(d.x) / (h * 0.55 + 1e-4);
    // Around the flame's own boundary as well as above it: gentle inside the
    // body, strongest in the hot column over it, gone by three flame heights.
    float column = smoothstep(0.3, 0.9, above) * (1.0 - smoothstep(1.4, 3.2, above));
    float around = smoothstep(-0.1, 0.15, above) * (1.0 - smoothstep(0.8, 1.2, above)) * 0.45;
    float m = (1.0 - smoothstep(0.45, 1.15, across)) * max(column, around) * s.w;
    vec2 q = vec2(uv.x * 140.0, uv.y * 90.0 - uTime * 3.0);
    offset += (vec2(hzNoise(q), hzNoise(q + 31.7)) - 0.5) * m;
  }
  uv += offset * uAmount;
}

// The grade: the whole frame warms as the fire grows — a few percent, no
// more. A multiply, so black stays black.
void mainImage(const in vec4 inputColor, const in vec2 uv, out vec4 outputColor) {
  outputColor = vec4(inputColor.rgb * mix(vec3(1.0), uWarm, uGrade), inputColor.a);
}
`;
/**
* Heat haze above the flames, and the warm grade of a frame with a fire in
* it, as one pass because both are cheap and both
* run on the HDR frame before the tone curve.
*
* Fed each frame by `FxPostPass`: `sources` holds up to {@link HAZE_SOURCES}
* flames as (screen u, screen v, flame height in screen v, strength).
*/
var HazeGradeEffect = class extends Effect {
	constructor() {
		super("HazeGradeEffect", FRAGMENT, {
			blendFunction: BlendFunction.NORMAL,
			uniforms: /* @__PURE__ */ new Map([
				["uSources", new THREE.Uniform(Array.from({ length: 16 }, () => new THREE.Vector4()))],
				["uCount", new THREE.Uniform(0)],
				["uTime", new THREE.Uniform(0)],
				["uAmount", new THREE.Uniform(2.2 / 1080)],
				["uWarm", new THREE.Uniform(new THREE.Vector3(1.04, 1, .94))],
				["uGrade", new THREE.Uniform(0)]
			])
		});
	}
	get sources() {
		return this.uniforms.get("uSources").value;
	}
	set count(n) {
		this.uniforms.get("uCount").value = n;
	}
	set time(t) {
		this.uniforms.get("uTime").value = t;
	}
	/** 0 turns the shimmer off (the low tier) and keeps the grade. */
	set amount(px1080) {
		this.uniforms.get("uAmount").value = px1080 / 1080;
	}
	/** 0..1 — how much of the warm grade to apply. */
	set grade(g) {
		this.uniforms.get("uGrade").value = g;
	}
};
// packages/paperlab/src/fx/FxPostPass.tsx
/**
* Where fire's glow comes from: bloom on the HDR frame, the heat haze and the
* warm grade, then the tone curve.
*
* The ONLY file in `paperlab/fx` that imports `@react-three/postprocessing`
* (with `haze.ts`, which only this imports), and nothing imports it
* statically — `FxPost` reaches it through a dynamic import, so the two peers
* stay optional the way stage's `Grade` keeps them. Importing this from
* anywhere else would put the specifier back into fx's module graph and a
* consumer without the peers could no longer load fx.
*
* Why it exists: the
* first fire's glow was PAINT — a warm colour added to `csm_Emissive` over
* paper that had not burnt — and red added to white makes pink. Real glow is
* light too bright for the film: an ember is brighter than the whitest paper
* in the frame, the lens spreads it, and the curve rolls it off to white.
* Nothing on the sheet paints glow any more; anything that wants to glow
* emits past paper white and this makes it bloom.
*
* Order is the whole argument: bloom reads the frame while it is still HDR —
* which is what lets a threshold mean "brighter than paper" — the haze bends
* the light above the flames and the grade warms the frame, and the curve
* lands the result last.
*
* **The composer takes the tone curve off the renderer, so this gives it
* back.** `<EffectComposer>` sets `gl.toneMapping = NoToneMapping` while it is
* mounted; without the `<ToneMapping>` below, mounting this pass would
* silently throw away the rig's film and the unburnt sheet would change. The
* test for this pass is that it does not: with no fire in frame,
* post on and post off are the same picture (`pnpm test:fire-look`).
*/
const modes = {
	agx: ToneMappingMode.AGX,
	neutral: ToneMappingMode.NEUTRAL,
	filmic: ToneMappingMode.ACES_FILMIC
};
const root = new THREE.Vector3();
const top = new THREE.Vector3();
function FxPostPass({ film = "neutral", quality = "medium", bloom = FX_BLOOM, threshold = FX_BLOOM_THRESHOLD, field, locate, haze: hazeOverride, focus = 0 }) {
	const { bloomScale, haze: tierHaze } = fxQualityFor(quality);
	const hazePx = hazeOverride ?? tierHaze;
	const haze = useMemo(() => new HazeGradeEffect(), []);
	const anchors = useRef([]);
	/** Where the fire is, for the focus to sit on it. */
	const focusTarget = useRef(new THREE.Vector3());
	useFrame(({ camera }) => {
		if (!field || !locate) {
			haze.count = 0;
			haze.grade = 0;
			return;
		}
		const n = hazePx > 0 ? flameAnchors(field, locate, 16, anchors.current) : 0;
		const sources = haze.sources;
		for (let i = 0; i < n; i++) {
			const a = anchors.current[i];
			root.set(a.x, a.y, a.z).project(camera);
			top.set(a.x, a.y + a.height, a.z).project(camera);
			sources[i].set(root.x * .5 + .5, root.y * .5 + .5, Math.max(0, (top.y - root.y) * .5), a.heat);
		}
		if (focus > 0 && n > 0) {
			focusTarget.current.set(0, 0, 0);
			for (let i = 0; i < n; i++) {
				const a = anchors.current[i];
				focusTarget.current.add(root.set(a.x, a.y, a.z));
			}
			focusTarget.current.multiplyScalar(1 / n);
		}
		haze.count = n;
		haze.time = field.time;
		haze.amount = hazePx;
		haze.grade = Math.min(1, field.lastStats.front / .03);
	});
	return /* @__PURE__ */ jsxs(EffectComposer, { children: [
		bloom > 0 ? /* @__PURE__ */ jsx(Bloom, {
			intensity: bloom,
			luminanceThreshold: threshold,
			luminanceSmoothing: .02,
			mipmapBlur: true,
			resolutionScale: bloomScale
		}) : null,
		/* @__PURE__ */ jsx("primitive", { object: haze }),
		focus > 0 ? /* @__PURE__ */ jsx(DepthOfField, {
			target: focusTarget.current,
			focalLength: .06 - .045 * focus,
			bokehScale: 1 + 3 * focus
		}) : null,
		/* @__PURE__ */ jsx(ToneMapping, { mode: modes[film] })
	] });
}
export { FxPostPass };
