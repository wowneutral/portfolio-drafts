// Paperlab by Noor Mtir (github.com/NourMtir0722/Paperlab), Apache-2.0. Bundled build, copied unmodified; see NOTICE and LICENSE beside this file.
// packages/paperlab/src/surface/damageContract.ts
/**
* How much of the room's light `source` leaves, 0..1 — the one reading of
* {@link DamageFirelight.room}, so every lighting rig reads it alike. Anything
* that is not a number in range is the room untouched: a firelight is a
* dimmer, and the worst a bad one may do is nothing.
*/
function roomLight(source) {
	const room = source?.firelight?.room;
	if (room === void 0 || !(room >= 0)) return 1;
	return Math.min(1, room);
}
/**
* What every burn is drawn with unless told otherwise — the tune made in the
* lab's sidebar, and the source of truth for how a burn looks:
* the lab starts from it, `/hands` inherits it, and a user changes it through
* `look`. The values it replaced, and why each of those had moved, are in the
* history of this file.
*/
const DAMAGE_LOOK_DEFAULTS = {
	emberWidth: 1.25,
	emberIntensity: 1.05,
	emberCoverage: .6,
	emberFlicker: 1.65,
	emberGlow: 1.25,
	sparkle: .5,
	lipWidth: 3.5,
	charWidth: 3.5,
	lipBrightness: .76,
	charWarmth: .32,
	charCracks: .45,
	scorchReach: 9,
	scorchDarkness: .86,
	fingers: 1.95,
	edgeWave: 13,
	edgeBite: 6
};
/**
* Which byte of a texel means what.
*
* char — scorch colour, the brown halo; on cloth, shrinkage and a curl toward the front.
* saturation — wet darkening and smoothing; on cloth, added mass.
* heat — how hot the paper is. Drawn only where it burns: the ember line, not the sheet.
* presence — how much paper is there at all; below half, none is drawn.
*/
const DAMAGE_CHANNELS = {
	char: 0,
	saturation: 1,
	heat: 2,
	presence: 3
};
export { DAMAGE_LOOK_DEFAULTS as n, roomLight as r, DAMAGE_CHANNELS as t };
