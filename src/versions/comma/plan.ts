// The five chapters: one word, one punctuation mark. Shared by the page and the glass scene.
// `em` is the word's width in ems (Instrument Sans 600), used to fit it to the stage.
export type Chapter = {
  id: string;
  word: string;
  em: number;
  /** The mark as type, for the nav, the flat page and screen readers. */
  flat: string;
  /** Glyphs to extrude: one, or a pair that opens. */
  marks: string[];
  /** Height of one glyph in scene units, and where it floats (x, y). */
  h: number;
  at: [number, number];
  /** Pairs: half the distance between the two glyphs when closed, and how far each moves when they open. */
  gap?: number;
  open?: number;
  /** The last mark sinks and rests on the floor. */
  rests?: boolean;
};

export const CHAPTERS: Chapter[] = [
  { id: 'armaan', word: 'Armaan', em: 3.766, flat: ',', marks: [','], h: 8.4, at: [4.4, -1.5] },
  { id: 'debater', word: 'Debater', em: 3.824, flat: '?', marks: ['?'], h: 10.5, at: [0, 0] },
  { id: 'researcher', word: 'Researcher', em: 5.345, flat: '“”', marks: ['“', '”'], h: 6.4, at: [0, 1.2], gap: 4.3, open: 3.4 },
  { id: 'builder', word: 'Builder', em: 3.332, flat: '{}', marks: ['{', '}'], h: 11, at: [0, 0], gap: 2.6, open: 6.2 },
  { id: 'seth', word: 'Seth', em: 2.213, flat: '.', marks: ['.'], h: 4.4, at: [10.2, 1.4], rests: true },
];
