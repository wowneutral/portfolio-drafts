// What the page and the canvas share. Plain mutable values, read in useFrame.
export type Mark = { id: string; top: number; h: number };

export const stage = {
  /** Sections and work items, measured from the DOM, top to bottom. */
  marks: [] as Mark[],
  works: [] as Mark[],
  /** Which section the reading line is in, and how far through it (0 to 1). */
  scene: 'name',
  p: 0,
  /** The name sheet: where the peel is heading. */
  peel: 0.7,
  /** The name sheet shows its reverse. */
  turned: false,
  /** The pointer is over the stage. */
  over: false,
  /** Today's letter: 1 right after another note is chosen, eased back to 0. */
  refold: { v: 0 },
  /** Pointer over the page, -1 to 1. */
  mx: 0,
  my: 0,
};

/** The name sheet's peel: where it rests, how far a drag must lift it to turn the sheet over, and how tight the curl is (Paperlab's dog-ear end of the range). */
export const PEEL = { rest: 0.7, flip: 0.9, radius: 0.06 };
