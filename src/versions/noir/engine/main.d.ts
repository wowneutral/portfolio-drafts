export type Stage = {
  setWords(line1: string, line2: string): void;
  setFrame(value: number): void;
  setFeel(name: string): void;
  setEnd(on: boolean): void;
  throwAll(): void;
  pulse(count: number): void;
  dispose(): void;
};
export function mount(
  el: HTMLElement,
  opts: {
    assets: string;
    font: string;
    env: string;
    look: string;
    feel: string;
    restFeel: string;
    linger: number;
    quality: string;
    stage: Record<string, number | string | boolean | number[]>;
    ground: string | null;
    camera: [number, number, number];
    rest: [number, number, number];
    restBand: [number, number, number];
    fill: [number, number];
    maxScale: number;
    attract?: () => boolean;
    endKey?: number;
    line1: string;
    line2: string;
    onReady?: () => void;
  },
): Promise<Stage | null>;
