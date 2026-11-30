// Paperlab by Noor Mtir (github.com/NourMtir0722/Paperlab), Apache-2.0. Bundled build, copied unmodified; see NOTICE and LICENSE beside this file.
import { jsx, jsxs } from "react/jsx-runtime";
import { Bloom, DepthOfField, EffectComposer, Noise, ToneMapping, Vignette } from "@react-three/postprocessing";
import { BlendFunction, ToneMappingMode } from "postprocessing";
// packages/paperlab/src/stage/Grade.tsx
/**
* The print pass: tone curve, bloom, vignette, grain.
*
* Kept in its own module for one reason — it is the ONLY file in the library
* that imports `@react-three/postprocessing`, and nothing imports it
* statically. `GradeLazy` reaches it through a dynamic import, which is what
* lets the two peers stay genuinely optional; importing this module directly
* from anywhere would put the specifier back into stage's module graph and
* undo that. Adding an import here is fine. Importing this from anywhere but
* `GradeLazy` is not.
*
* **The composer takes the tone curve away from the renderer, so this file
* has to give it back.** `<EffectComposer>` sets `gl.toneMapping =
* NoToneMapping` for as long as it is mounted — it has to, because tone
* mapping belongs at the END of a post chain rather than at the end of the
* scene pass, and a frame mapped twice is wrong twice. What that means here
* is that mounting a composer without a `<ToneMapping>` effect silently
* throws away `light.film` entirely: the stage's own grade would have been
* the one thing capable of un-doing the AgX curve everything else reads.
*
* Why the rest of it is needed, in the order it shows up in a frame:
*
* - **Bloom.** The source at the end of the walk is a `meshBasicMaterial`
*   with `toneMapped: false`, deliberately, because it is light rather than
*   an object. Nothing rolls it off, so without bloom it clips to a flat
*   shape with a boundary — a lit panel hanging in the room. `Surround`
*   already spends a seven-stop alpha ramp fighting that in geometry, which
*   is the wrong layer to fight it in.
* - **Vignette.** A frame with no edge reads as a viewport.
* - **Grain.** The one texture the render and the subject have in common.
*/
/** The rig's film, as a postprocessing mode. Mirrors `toneMappings` in PaperLighting. */
const toneMappingModes = {
	agx: ToneMappingMode.AGX,
	neutral: ToneMappingMode.NEUTRAL,
	filmic: ToneMappingMode.ACES_FILMIC
};
function Grade({ grade, film }) {
	const bloom = grade.bloom > 0;
	const depth = grade.depth > 0;
	const vignette = grade.vignette > 0;
	const grain = grade.grain > 0;
	if (!bloom && !depth && !vignette && !grain) return null;
	return /* @__PURE__ */ jsxs(EffectComposer, { children: [
		bloom ? /* @__PURE__ */ jsx(Bloom, {
			intensity: grade.bloom,
			luminanceThreshold: grade.threshold,
			luminanceSmoothing: .22,
			mipmapBlur: true
		}) : null,
		depth ? /* @__PURE__ */ jsx(DepthOfField, {
			focusDistance: .008,
			focalLength: .02 + grade.depth * .04,
			bokehScale: grade.depth * 2.5
		}) : null,
		/* @__PURE__ */ jsx(ToneMapping, { mode: toneMappingModes[film] }),
		vignette ? /* @__PURE__ */ jsx(Vignette, {
			offset: .32,
			darkness: grade.vignette
		}) : null,
		grain ? /* @__PURE__ */ jsx(Noise, {
			opacity: grade.grain,
			blendFunction: BlendFunction.OVERLAY
		}) : null
	] });
}
export { Grade };
