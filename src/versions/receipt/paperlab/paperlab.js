// Paperlab by Noor Mtir (github.com/NourMtir0722/Paperlab), Apache-2.0. Bundled build, copied unmodified; see NOTICE and LICENSE beside this file.
import { $ as unregisterPreset, A as usePrefersReducedMotion, At as SAG_TOL, B as MAX_CREASES, C as useResolvedConfig, Ct as sceneSchema, D as PaperFallback, Dt as washSchema, E as resolveStateConfig, Et as stripConfigSchema, F as idleNames, Ft as mergeConfig, G as listDeformers, H as applyMemory, I as getBehavior, It as mergeWithDeletes, J as getPreset, K as registerDeformer, L as listBehaviors, M as lightAngles, Mt as segmentsForArc, N as resolveLighting, Nt as segmentsForSine, O as PaperMirror, Ot as AUTO_CEILING, P as maxStripLength, Pt as spanAlong, Q as uniquePresetName, R as registerBehavior, St as physicsNames, T as recordStateOverride, Tt as stockNames, U as displacePoint, V as MAX_SET, W as getDeformer, X as listPresets, Y as isBuiltinPreset, Z as registerPreset, _ as ReleaseContextOnUnmount, _t as mountSchema, a as PaperField, at as serializePreset, bt as paperEdges, c as listLayouts, ct as clothConfigSchema, dt as coreStateNames, et as STICKER_ART, ft as creaseSchema, g as CANVAS_SHADOWS, gt as mountObjectNames, h as DropZone, ht as memorySchema, i as diffConfig, it as parsePreset, j as LightRig, jt as quantizeSegments, k as supportsWebGL, kt as FLAT_SEGMENTS, l as registerLayout, lt as contentNames, m as sheetLayoutSchema, mt as lightingNames, n as describeConfig, nt as getStock, o as PaperFieldMesh, ot as backdropSchema, p as buildDisplacementGLSL, pt as lightSchema, q as wrapLines, r as buildJsxSnippet, rt as stocks, s as getLayout, st as behaviorConfigSchema, t as buildAgentPayload, tt as stickerArt, ut as contentSchemaFor, v as PaperBackdrop, vt as mountStickerSchema, w as usePaperStates, wt as stateDefSchema, x as PaperMesh, xt as paperStatesSchema, y as PaperLighting, yt as paperConfigSchema, z as CreaseTracker } from "./paperlab-agent-payload.js";
import { n as DAMAGE_LOOK_DEFAULTS, t as DAMAGE_CHANNELS } from "./paperlab-damageContract.js";
import { Canvas } from "@react-three/fiber";
import { forwardRef, useMemo } from "react";
import * as THREE from "three";
import { jsx, jsxs } from "react/jsx-runtime";
// packages/paperlab/src/Paper.tsx
/**
* `<Paper />` owns its own `<Canvas>` and fills its parent container —
* the parent must have a height. Use `<PaperMesh />` inside an existing
* R3F scene instead.
*
* Ships with its accessibility layer: a hidden DOM mirror of the content,
* `prefers-reduced-motion` support, and a flat DOM fallback when WebGL is
* unavailable.
*/
const Paper = forwardRef(function Paper({ children, className, style, ...meshProps }, ref) {
	const config = useResolvedConfig(meshProps);
	const webgl = useMemo(() => typeof window === "undefined" ? true : supportsWebGL(), []);
	return /* @__PURE__ */ jsxs("div", {
		className,
		style: {
			width: "100%",
			height: "100%",
			...style
		},
		children: [webgl ? /* @__PURE__ */ jsxs(Canvas, {
			shadows: CANVAS_SHADOWS,
			camera: {
				position: [
					0,
					.35,
					2.4
				],
				fov: 40
			},
			dpr: [1, 2],
			children: [
				/* @__PURE__ */ jsx(PaperBackdrop, { backdrop: config.scene.backdrop }),
				/* @__PURE__ */ jsx(PaperLighting, {
					preset: config.scene.lighting,
					light: config.scene.light,
					floor: config.scene.floor.enabled ? config.scene.floor.y : -1.05,
					scale: 8,
					reducedMotion: meshProps.reducedMotion,
					damage: meshProps.damage
				}),
				config.scene.floor.enabled && /* @__PURE__ */ jsxs("mesh", {
					"rotation-x": -Math.PI / 2,
					position: [
						0,
						config.scene.floor.y,
						0
					],
					receiveShadow: true,
					children: [/* @__PURE__ */ jsx("planeGeometry", { args: [40, 40] }), config.scene.floor.roughness >= 1 ? /* @__PURE__ */ jsx("meshLambertMaterial", { color: config.scene.floor.color }) : /* @__PURE__ */ jsx("meshStandardMaterial", {
						color: config.scene.floor.color,
						roughness: config.scene.floor.roughness
					})]
				}),
				/* @__PURE__ */ jsx(PaperMesh, {
					ref,
					...meshProps
				}),
				children,
				/* @__PURE__ */ jsx(ReleaseContextOnUnmount, {})
			]
		}) : /* @__PURE__ */ jsx(PaperFallback, { config }), /* @__PURE__ */ jsx(PaperMirror, { config })]
	});
});
// packages/paperlab/src/config/field-export.ts
const MOTION_DEFAULTS = {
	driver: "autoplay",
	speed: .5
};
const ENTRANCE_DEFAULTS = {
	type: "rise",
	stagger: .06,
	duration: .9
};
function camel(name) {
	const id = name.replace(/[^a-zA-Z0-9]+(.)/g, (_, c) => c.toUpperCase()).replace(/[^a-zA-Z0-9]/g, "");
	const safe = /^[A-Za-z]/.test(id) ? id : `preset${id}`;
	return safe.charAt(0).toLowerCase() + safe.slice(1);
}
/** Distinct presets in slot order, with collision-safe const names. */
function distinctFieldPresets(input) {
	const byKey = /* @__PURE__ */ new Map();
	const usedNames = /* @__PURE__ */ new Set();
	for (const paper of input.papers) {
		const key = JSON.stringify(paper.preset);
		if (byKey.has(key)) continue;
		let varName = camel(paper.presetName);
		while (usedNames.has(varName)) varName += "2";
		usedNames.add(varName);
		byKey.set(key, {
			varName,
			presetName: paper.presetName,
			preset: paper.preset
		});
	}
	return [...byKey.values()];
}
/**
* The entries that differ from the defaults.
*
* Compared STRUCTURALLY rather than by reference. Most of what passes
* through here is numbers and strings, where the two agree — but a layout
* option holding an array, or a scene holding a nested rig, is never
* reference-equal to the default it was copied from, so those exported a
* prop that said exactly what the default already said.
*/
function nonDefault(value, defaults) {
	const out = {};
	for (const [k, v] of Object.entries(value ?? {})) {
		if (v === void 0) continue;
		if (!(v === defaults[k] || JSON.stringify(v) === JSON.stringify(defaults[k]))) out[k] = v;
	}
	return out;
}
/** The layout/motion/entrance props of the export, defaults stripped. */
function diffFieldProps(input) {
	const out = { layout: input.layout };
	const layout = getLayout(input.layout);
	const layoutOptions = nonDefault(input.layoutOptions ?? {}, layout.defaults);
	if (Object.keys(layoutOptions).length > 0) out.layoutOptions = layoutOptions;
	const motion = nonDefault(input.motion, MOTION_DEFAULTS);
	if (Object.keys(motion).length > 0) out.motion = motion;
	const entrance = nonDefault(input.entrance, ENTRANCE_DEFAULTS);
	if (Object.keys(entrance).length > 0) out.entrance = entrance;
	const scene = nonDefault(sceneSchema.parse(input.scene ?? {}), sceneSchema.parse({}));
	if (Object.keys(scene).length > 0) out.scene = scene;
	return out;
}
const LAYOUT_PHRASES = {
	ring: "a ring you can see around",
	fan: "a fanned swatch deck hinged at one corner",
	spread: "a stack slid sideways, each sheet bowing further than the last",
	pile: "a heap on a desk, the sheets underneath pressed flat",
	wall: "a pinned studio wall of sheets, none hanging quite square",
	spill: "a dropped stack caught mid-air, each sheet bent its own way",
	sweep: "a specimen chart of one sheet at every stage of its deformation",
	book: "an open book, its pages splayed from a shared spine",
	accordion: "one continuous strip folded into a concertina",
	rack: "prints stood in a row and leaning back against a wall",
	sheet: "a stamp-block grid on a shared backing sheet"
};
/** The one-line visual an agent verifies after `npm run dev`. */
function describeFieldConfig(input) {
	const n = input.papers.length;
	const stateful = input.papers.some((p) => p.preset.states || p.states);
	const zones = input.zones ?? [];
	const parts = [];
	if (input.layout === "sheet") {
		const rows = Number(input.layoutOptions?.rows ?? 2);
		const columns = Number(input.layoutOptions?.columns ?? 5);
		parts.push(`a ${rows}×${columns} sheet of papers on a shared backing`);
	} else {
		const layoutPhrase = LAYOUT_PHRASES[input.layout] ?? `a ${input.layout} layout`;
		parts.push(`${n} papers arranged in ${layoutPhrase}`);
	}
	const driver = input.motion?.driver ?? "autoplay";
	if (stateful) {
		parts.push("hovering peels/reacts per paper (interaction states)");
		if (zones.length > 0) parts.push(`dragging one past its tear threshold detaches it to carry to the ${zones.map((z) => z.id).join(" or ")} zone (release elsewhere flutters it back)`);
	} else {
		if (driver === "autoplay") parts.push("slowly orbiting on their own");
		if (driver === "drag") parts.push("draggable sideways with the pointer");
		if (zones.length > 0) parts.push(`${zones.length} drop zone${zones.length > 1 ? "s" : ""}`);
	}
	const distinct = distinctFieldPresets(input);
	if (distinct.length > 1) parts.push(`mixing ${distinct.length} paper presets (${distinct.map((d) => d.presetName).join(", ")})`);
	return parts.join(", ");
}
/** Component source shared by the JSX snippet and the agent payload. */
function buildFieldComponentSource(input) {
	const distinct = distinctFieldPresets(input);
	const varByKey = new Map(distinct.map((d) => [JSON.stringify(d.preset), d.varName]));
	const consts = distinct.map((d) => `const ${d.varName} = ${JSON.stringify(diffConfig(d.preset), null, 2)} satisfies PaperConfigInput`).join("\n\n");
	const slots = input.papers.map((paper) => {
		return `  { preset: ${varByKey.get(JSON.stringify(paper.preset))}${paper.content ? `, content: ${JSON.stringify(paper.content)}` : ""}${paper.states ? `, states: ${JSON.stringify(paper.states)}` : ""} },`;
	}).join("\n");
	const props = Object.entries(diffFieldProps(input)).map(([key, value]) => typeof value === "string" ? `      ${key}="${value}"` : `      ${key}={${JSON.stringify(value)}}`).join("\n");
	const zones = input.zones ?? [];
	const zoneImport = zones.length > 0 ? ", DropZone" : "";
	const zoneChildren = zones.map((zone) => {
		const accept = zone.accept ? ` accept={${JSON.stringify(zone.accept)}}` : "";
		const highlight = zone.highlight && zone.highlight !== "glow" ? ` highlight="${zone.highlight}"` : "";
		return `      <DropZone
        id="${zone.id}"${accept}
        bounds={${JSON.stringify(zone.bounds)}}${highlight}
        onPlace={(paper, zone) => {
          // First-run smoke test. You should see this in the console on drop:
          console.log(paper.presetName, '→', zone.id)
          // Then replace it: stamp a postmark, advance the flow, persist the placement, …
        }}
      />`;
	}).join("\n");
	if (zones.length === 0) return `import { PaperField, type FieldPaperSlot, type PaperConfigInput${zoneImport} } from 'paperlab'

${consts}

const papers: FieldPaperSlot[] = [
${slots}
]

export function PaperGallery() {
  return (
    <PaperField
      papers={papers}
${props}
    />
  )
}`;
	return `import { PaperField, type FieldPaperSlot, type PaperConfigInput${zoneImport} } from 'paperlab'

${consts}

const papers: FieldPaperSlot[] = [
${slots}
]

export function PaperGallery() {
  return (
    <PaperField
      papers={papers}
${props}
    >
${zoneChildren}
    </PaperField>
  )
}`;
}
/** The self-contained field integration brief — one paste into a coding agent. */
function buildFieldAgentPayload(input) {
	return `Integrate a Paperlab paper gallery into this project. (paperlab agent-payload v3)

1. Install the dependencies:

   npm i paperlab three @react-three/fiber gsap

2. Create the component below as \`components/PaperGallery.tsx\` (or the
   project's component convention). It is self-contained: every preset it
   uses is inlined, and it owns its own <Canvas>:

\`\`\`tsx
${buildFieldComponentSource(input)}
\`\`\`

3. Sizing: the component fills its parent container. Place it where I ask;
   give the parent an explicit height.

4. Verify: run the dev server. You should see ${describeFieldConfig(input)}.
   If the canvas is blank, the parent container almost certainly has no height.
   Give it one (this is the classic React Three Fiber integration bug, not a
   paperlab bug).

Constraints: don't modify the preset values; three >= 0.160 and React 19 are
required; the component needs no props.`;
}
// packages/paperlab/src/field/parity.ts
/**
* Golden-vector parity: the JS (hero) and GLSL (field) implementations of a
* deformer must produce identical displacements. This harness evaluates the
* GLSL path on the real GPU — the stack's displacement functions run in a
* fragment shader over an N×N grid, rendered to a float target and read
* back — then epsilon-compares against the JS path. Browser-only (WebGL2);
* driven by tools/parity.mjs in CI.
*/
const GRID = 48;
/** highp float + sin/cos implementation differences across GPUs. */
const PARITY_EPSILON = 5e-4;
/** One case per deformer feature worth guarding, both easy and adversarial. */
const parityCases = [
	{
		name: "roll: defaults",
		stack: [{
			type: "roll",
			options: {
				angle: 90,
				boundary: 0,
				radius: .12,
				thickness: .04
			}
		}],
		sheet: {
			width: 1,
			height: 1.4
		},
		t: 0
	},
	{
		name: "roll: tight receipt roll, rolling down",
		stack: [{
			type: "roll",
			options: {
				angle: 270,
				boundary: -.4,
				radius: .07,
				thickness: .006
			}
		}],
		sheet: {
			width: 1,
			height: 2.6
		},
		t: 0
	},
	{
		name: "curl: bottom-right peel",
		stack: [{
			type: "curl",
			options: {
				corner: "bottom-right",
				amount: .45,
				radius: .2,
				skew: 0
			}
		}],
		sheet: {
			width: 1.5,
			height: 1
		},
		t: 0
	},
	{
		name: "curl: skewed top-left",
		stack: [{
			type: "curl",
			options: {
				corner: "top-left",
				amount: .7,
				radius: .3,
				skew: 15
			}
		}],
		sheet: {
			width: 1,
			height: 1
		},
		t: 0
	},
	{
		name: "lift: part-way, rolled back flat",
		stack: [{
			type: "lift",
			options: {
				angle: 145,
				front: .45,
				radius: .05,
				flap: 180,
				tension: 0,
				release: 0
			}
		}],
		sheet: {
			width: .8,
			height: .5
		},
		t: 0
	},
	{
		name: "lift: held flap under tension",
		stack: [{
			type: "lift",
			options: {
				angle: -30,
				front: .7,
				radius: .08,
				flap: 120,
				tension: .8,
				release: 0
			}
		}],
		sheet: {
			width: 1,
			height: 1.4
		},
		t: 0
	},
	{
		name: "lift: released and springing away",
		stack: [{
			type: "lift",
			options: {
				angle: 90,
				front: 1,
				radius: .04,
				flap: 168,
				tension: 0,
				release: .6
			}
		}],
		sheet: {
			width: .6,
			height: .6
		},
		t: 0
	},
	{
		name: "bend: positive arc at an angle",
		stack: [{
			type: "bend",
			options: {
				curvature: 1.2,
				angle: 33
			}
		}],
		sheet: {
			width: 1,
			height: 1.4
		},
		t: 0
	},
	{
		/**
		* The gentle end, which nothing used to cover: the gate only ever tried
		* |curvature| ≥ 0.6, and `photo-print` — the field starter preset — bends
		* at 0.35. That band is where the arc's float32 evaluation loses its
		* cancellation, and where the two paths were 6e-4 apart until `bend` was
		* rewritten in cancellation-free form. Keep a case down here.
		*/
		name: "bend: barely-there arc (the band photo-print lives in)",
		stack: [{
			type: "bend",
			options: {
				curvature: .35,
				angle: 0
			}
		}],
		sheet: {
			width: 1.2,
			height: .9
		},
		t: 0
	},
	{
		name: "bend: the gentlest arc the schema allows",
		stack: [{
			type: "bend",
			options: {
				curvature: .02,
				angle: 61
			}
		}],
		sheet: {
			width: 2,
			height: 2.6
		},
		t: 0
	},
	{
		name: "bend: negative arc",
		stack: [{
			type: "bend",
			options: {
				curvature: -.8,
				angle: 0
			}
		}],
		sheet: {
			width: 1,
			height: 1.4
		},
		t: 0
	},
	{
		name: "fold: 90° hinge",
		stack: [{
			type: "fold",
			options: {
				angle: 90,
				offset: 0,
				foldAngle: 90,
				radius: .06
			}
		}],
		sheet: {
			width: 1,
			height: 1.4
		},
		t: 0
	},
	{
		name: "fold: deep fold, travelling down",
		stack: [{
			type: "fold",
			options: {
				angle: 270,
				offset: .2,
				foldAngle: 165,
				radius: .04
			}
		}],
		sheet: {
			width: 1,
			height: 1.4
		},
		t: 0
	},
	{
		name: "wave: free ripple at t=1.234",
		stack: [{
			type: "wave",
			options: {
				amplitude: .05,
				wavelength: .5,
				speed: 1,
				angle: 20,
				pinnedEdge: "none"
			}
		}],
		sheet: {
			width: 1,
			height: 1
		},
		t: 1.234
	},
	{
		name: "wave: pinned top at t=2.5",
		stack: [{
			type: "wave",
			options: {
				amplitude: .04,
				wavelength: .4,
				speed: 1.5,
				angle: 80,
				pinnedEdge: "top"
			}
		}],
		sheet: {
			width: 1.2,
			height: 1.5
		},
		t: 2.5
	},
	{
		name: "drape: banner hung from the top",
		stack: [{
			type: "drape",
			options: {
				amplitude: .17,
				folds: 5,
				falloff: 1.6,
				irregular: .45,
				gather: .5,
				pinnedEdge: "top"
			}
		}],
		sheet: {
			width: 1.5,
			height: 8.5
		},
		t: 0
	},
	{
		name: "drape: deep irregular folds pinned at the bottom",
		stack: [{
			type: "drape",
			options: {
				amplitude: .55,
				folds: 11,
				falloff: .4,
				irregular: 1,
				gather: 1,
				pinnedEdge: "bottom"
			}
		}],
		sheet: {
			width: 2.2,
			height: 3
		},
		t: 0
	},
	{
		name: "crumple: defaults",
		stack: [{
			type: "crumple",
			options: {
				amount: .35,
				scale: 3,
				pull: .4,
				seed: 0
			}
		}],
		sheet: {
			width: 1,
			height: 1.4
		},
		t: 0
	},
	{
		name: "crumple: fully crushed, fine creases, off-axis seed",
		stack: [{
			type: "crumple",
			options: {
				amount: 1,
				scale: 7.5,
				pull: 1,
				seed: 5
			}
		}],
		sheet: {
			width: 1.3,
			height: .9
		},
		t: 0
	},
	{
		name: "stacked: crumple ∘ bend (the crumple behavior)",
		stack: [{
			type: "crumple",
			options: {
				amount: .62,
				scale: 3.3,
				pull: .5,
				seed: 2
			}
		}, {
			type: "bend",
			options: {
				curvature: .31,
				angle: 35
			}
		}],
		sheet: {
			width: 1.1,
			height: 1.4
		},
		t: 0
	},
	{
		name: "stacked: letter-fold pair (fold ∘ fold)",
		stack: [{
			type: "fold",
			options: {
				angle: 270,
				offset: .2333,
				foldAngle: 120,
				radius: .05
			}
		}, {
			type: "fold",
			options: {
				angle: 90,
				offset: .2333,
				foldAngle: 100,
				radius: .08
			}
		}],
		sheet: {
			width: 1,
			height: 1.4
		},
		t: 0
	},
	{
		name: "stacked: bend ∘ roll ∘ wave",
		stack: [
			{
				type: "bend",
				options: {
					curvature: .6,
					angle: 0
				}
			},
			{
				type: "roll",
				options: {
					angle: 90,
					boundary: .1,
					radius: .15,
					thickness: 0
				}
			},
			{
				type: "wave",
				options: {
					amplitude: .02,
					wavelength: .6,
					speed: .7,
					angle: 45,
					pinnedEdge: "none"
				}
			}
		],
		sheet: {
			width: 1,
			height: 1.4
		},
		t: .8
	}
];
function buildParityFragment(stack, sheet) {
	const composed = buildDisplacementGLSL(stack, sheet);
	return `#version 300 es
precision highp float;
uniform float uPlTime;
uniform float uPlBias;
${composed.functionsSrc}
${composed.displaceSrc}
out vec4 outColor;
void main() {
  vec2 uv = (gl_FragCoord.xy - 0.5) / float(47);
  vec3 p = vec3((uv - 0.5) * uSheet, 0.0);
  outColor = vec4(plDisplace(p, uv, uPlTime, uPlBias), 1.0);
}
`;
}
const VERT = `#version 300 es
in vec2 aPos;
void main() { gl_Position = vec4(aPos, 0.0, 1.0); }
`;
function compile(gl, type, src) {
	const shader = gl.createShader(type);
	gl.shaderSource(shader, src);
	gl.compileShader(shader);
	if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) throw new Error(`[paperlab parity] shader compile failed: ${gl.getShaderInfoLog(shader)}`);
	return shader;
}
function runCaseOnGPU(gl, c, bias = 1) {
	const composed = buildDisplacementGLSL(c.stack, c.sheet);
	const program = gl.createProgram();
	gl.attachShader(program, compile(gl, gl.VERTEX_SHADER, VERT));
	gl.attachShader(program, compile(gl, gl.FRAGMENT_SHADER, buildParityFragment(c.stack, c.sheet)));
	gl.linkProgram(program);
	if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw new Error(`[paperlab parity] link failed: ${gl.getProgramInfoLog(program)}`);
	gl.useProgram(program);
	for (const [name, value] of Object.entries(composed.uniforms)) {
		const loc = gl.getUniformLocation(program, name);
		if (!loc) continue;
		if (typeof value === "number") gl.uniform1f(loc, value);
		else if (value.length === 2) gl.uniform2f(loc, value[0], value[1]);
		else if (value.length === 3) gl.uniform3f(loc, value[0], value[1], value[2]);
		else gl.uniform4f(loc, value[0], value[1], value[2], value[3]);
	}
	const timeLoc = gl.getUniformLocation(program, "uPlTime");
	if (timeLoc) gl.uniform1f(timeLoc, c.t);
	const biasLoc = gl.getUniformLocation(program, "uPlBias");
	if (biasLoc) gl.uniform1f(biasLoc, bias);
	const quad = gl.createBuffer();
	gl.bindBuffer(gl.ARRAY_BUFFER, quad);
	gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([
		-1,
		-1,
		3,
		-1,
		-1,
		3
	]), gl.STATIC_DRAW);
	const posLoc = gl.getAttribLocation(program, "aPos");
	gl.enableVertexAttribArray(posLoc);
	gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);
	const tex = gl.createTexture();
	gl.bindTexture(gl.TEXTURE_2D, tex);
	gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA32F, GRID, GRID, 0, gl.RGBA, gl.FLOAT, null);
	const fbo = gl.createFramebuffer();
	gl.bindFramebuffer(gl.FRAMEBUFFER, fbo);
	gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, tex, 0);
	gl.viewport(0, 0, GRID, GRID);
	gl.drawArrays(gl.TRIANGLES, 0, 3);
	const out = /* @__PURE__ */ new Float32Array(9216);
	gl.readPixels(0, 0, GRID, GRID, gl.RGBA, gl.FLOAT, out);
	gl.bindFramebuffer(gl.FRAMEBUFFER, null);
	return out;
}
/**
* The bias contract, checked on the GPU: a stack of strength-bearing
* deformers must go completely flat at bias 0, and a stack of deformers that
* opt out (roll) must ignore bias entirely. Parity alone can't catch this —
* it only ever evaluates bias 1.
*/
function runBiasCases(gl) {
	const results = [];
	for (const c of parityCases) {
		const strengths = c.stack.map((i) => getDeformer(i.type).glsl?.strength !== void 0);
		if (!strengths.every((h) => h === strengths[0])) continue;
		const scales = strengths[0];
		const at0 = runCaseOnGPU(gl, c, 0);
		const reference = scales ? null : runCaseOnGPU(gl, c, 1);
		let maxError = 0;
		for (let row = 0; row < GRID; row++) for (let col = 0; col < GRID; col++) {
			const i4 = (row * GRID + col) * 4;
			const ex = reference ? reference[i4] : (col / 47 - .5) * c.sheet.width;
			const ey = reference ? reference[i4 + 1] : (row / 47 - .5) * c.sheet.height;
			const ez = reference ? reference[i4 + 2] : 0;
			maxError = Math.max(maxError, Math.abs(at0[i4] - ex), Math.abs(at0[i4 + 1] - ey), Math.abs(at0[i4 + 2] - ez));
		}
		results.push({
			name: `bias: ${c.name} → ${scales ? "flat at 0" : "ignores bias"}`,
			maxError,
			pass: maxError < PARITY_EPSILON
		});
	}
	return results;
}
/** Run every parity case. Requires a WebGL2 context with float render targets. */
function runParityHarness(canvas) {
	const gl = (canvas ?? document.createElement("canvas")).getContext("webgl2");
	if (!gl) throw new Error("[paperlab parity] WebGL2 unavailable");
	if (!gl.getExtension("EXT_color_buffer_float")) throw new Error("[paperlab parity] EXT_color_buffer_float unavailable");
	const point = new THREE.Vector3();
	return [...parityCases.map((c) => {
		const gpu = runCaseOnGPU(gl, c);
		let maxError = 0;
		for (let row = 0; row < GRID; row++) for (let col = 0; col < GRID; col++) {
			const u = col / 47;
			const v = row / 47;
			point.set((u - .5) * c.sheet.width, (v - .5) * c.sheet.height, 0);
			displacePoint(point, u, v, c.stack, {
				t: c.t,
				sheet: c.sheet
			});
			const i4 = (row * GRID + col) * 4;
			maxError = Math.max(maxError, Math.abs(gpu[i4] - point.x), Math.abs(gpu[i4 + 1] - point.y), Math.abs(gpu[i4 + 2] - point.z));
		}
		return {
			name: c.name,
			maxError,
			pass: maxError < PARITY_EPSILON
		};
	}), ...runBiasCases(gl)];
}
export { AUTO_CEILING, CreaseTracker, DAMAGE_CHANNELS, DAMAGE_LOOK_DEFAULTS, DropZone, FLAT_SEGMENTS, LightRig, MAX_CREASES, MAX_SET, PARITY_EPSILON, Paper, PaperBackdrop, PaperField, PaperFieldMesh, PaperLighting, PaperMesh, SAG_TOL, STICKER_ART, applyMemory, backdropSchema, behaviorConfigSchema, buildAgentPayload, buildFieldAgentPayload, buildFieldComponentSource, buildJsxSnippet, clothConfigSchema, contentNames, contentSchemaFor, coreStateNames, creaseSchema, describeConfig, describeFieldConfig, diffConfig, diffFieldProps, getBehavior, getDeformer, getLayout, getPreset, getStock, idleNames, isBuiltinPreset, lightAngles, lightSchema, lightingNames, listBehaviors, listDeformers, listLayouts, listPresets, maxStripLength, memorySchema, mergeConfig, mergeWithDeletes, mountObjectNames, mountSchema, mountStickerSchema, paperConfigSchema, paperEdges, paperStatesSchema, parityCases, parsePreset, physicsNames, quantizeSegments, recordStateOverride, registerBehavior, registerDeformer, registerLayout, registerPreset, resolveLighting, resolveStateConfig, runParityHarness, sceneSchema, segmentsForArc, segmentsForSine, serializePreset, sheetLayoutSchema, spanAlong, stateDefSchema, stickerArt, stockNames, stocks, stripConfigSchema, supportsWebGL, uniquePresetName, unregisterPreset, usePaperStates, usePrefersReducedMotion, washSchema, wrapLines };
