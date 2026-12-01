// The five bands: one word behind one glass ampersand. Shared by the page and the glass scene.
// `em` is the word's width in ems (Anton 400), used to fit it to the stage.
export type Chapter = {
  id: string;
  word: string;
  em: number;
  /** Nav label. */
  label: string;
  /** Height of the ampersand in scene units, and where it floats (x, y). */
  h: number;
  at: [number, number];
  /** The ending: two small words, one either side of the glass. */
  pair?: [string, string];
  pairEm?: [number, number];
};

export const CHAPTERS: Chapter[] = [
  { id: 'champion', word: 'CHAMPION', em: 3.888, label: 'Champion', h: 9.5, at: [0, -0.4] },
  { id: 'coach', word: 'COACH', em: 2.419, label: 'Coach', h: 10.5, at: [0, -0.2] },
  { id: 'author', word: 'AUTHOR', em: 2.816, label: 'Author', h: 10.5, at: [0, -0.2] },
  { id: 'builder', word: 'BUILDER', em: 2.958, label: 'Builder', h: 10.5, at: [0, -0.2] },
  { id: 'seth', word: 'ARMAAN SETH', em: 5.2, label: 'Contact', h: 6.5, at: [0, 0], pair: ['ARMAAN', 'SETH'], pairEm: [3.177, 1.768] },
];
