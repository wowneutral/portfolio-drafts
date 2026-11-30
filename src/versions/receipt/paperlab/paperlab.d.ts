// Types for the copied Paperlab bundle (Paperlab by Noor Mtir, Apache-2.0): only the parts this draft uses.
import type { ForwardRefExoticComponent, RefAttributes } from 'react';
import type { Group } from 'three';

export type PaperContent = Record<string, unknown> & { type: 'blank' | 'image' | 'text' | 'card' | 'receipt' };
export type PaperConfigInput = {
  sheet?: { width?: number; height?: number; thickness?: number; cornerRadius?: number };
  stock?: 'printer' | 'thermal' | 'kraft' | 'newsprint' | 'vellum' | 'photo-gloss' | 'sticker';
  content?: PaperContent;
  behavior?: Record<string, unknown> & { type: string };
  deformers?: { type: string; options?: Record<string, unknown> }[];
  surface?: Record<string, unknown>;
  memory?: { set?: number; creases?: { angle: number; offset: number; depth: number }[] };
  physics?: string | Record<string, unknown>;
  scene?: { turn?: number; lighting?: string };
};
export interface PaperMeshProps extends PaperConfigInput {
  preset?: string | PaperConfigInput;
  interactive?: boolean;
  autoplay?: boolean;
  reducedMotion?: boolean;
  position?: [number, number, number];
  rotation?: [number, number, number];
}
export interface PaperHandle {
  play(): void;
  pause(): void;
  set(param: string, value: unknown): void;
  getProgress(): number;
}
export const PaperMesh: ForwardRefExoticComponent<PaperMeshProps & RefAttributes<PaperHandle>>;
export interface PaperFieldMeshProps {
  papers?: { preset?: string | PaperConfigInput; content?: PaperContent }[];
  images?: string[];
  preset?: string | PaperConfigInput;
  layout?: string;
  layoutOptions?: Record<string, unknown>;
  motion?: { driver?: 'autoplay' | 'drag' | 'none'; speed?: number };
  entrance?: { type?: 'rise' | 'scatter' | 'none'; stagger?: number; duration?: number };
  reducedMotion?: boolean;
  interactive?: boolean;
  onSelect?(paper: number): void;
}
export const PaperFieldMesh: ForwardRefExoticComponent<PaperFieldMeshProps & RefAttributes<Group>>;
export const PaperLighting: (props: { preset?: string; light?: Record<string, unknown>; floor?: number; scale?: number; reducedMotion?: boolean; contactShadow?: boolean; environment?: boolean; shadowMapSize?: number }) => React.JSX.Element;
export function supportsWebGL(): boolean;
/** One sheet with its own canvas; without WebGL it renders Paperlab's flat DOM fallback. */
export const Paper: ForwardRefExoticComponent<PaperMeshProps & { className?: string; style?: React.CSSProperties } & RefAttributes<PaperHandle>>;
export type PaperPose = { position: [number, number, number]; rotation: [number, number, number]; scale: number; bias?: number };
/** A field layout: a pure function from a sheet's index to where it rests. */
export function getLayout(id: string): { defaults: Record<string, unknown>; pose(i: number, n: number, options: Record<string, unknown>, phase: number, sheet: { width: number; height: number }): PaperPose };
