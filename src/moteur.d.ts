// Contrats partagés par les scripts classiques du moteur. Coordonnées en pixels,
// sauf les points entiers de Clipper et les dimensions physiques en millimètres.
type Trace = number[]; // suite aplatie de commandes et coordonnées
interface PoliceMoteur {
  upem: number; ascender: number; descender: number; lineGap: number;
  fixSpace: number; defaultFeatures?: string[]; readonly hasColorLayers: boolean;
  shape(text: string, rtl: boolean, features?: string[]): {
    g: Uint32Array; cl: Uint32Array; ax: Int32Array; ay: Int32Array; dx: Int32Array; dy: Int32Array;
  };
  outline(gid: number): Trace;
  glyphClass(gid: number): number;
  colorLayers(gid: number): {glyph: number; color: string | null; m?: number[]; paint?: PeintureGlyphe}[] | null;
  hasChar(cp: number): boolean;
}
// dégradé propre à un glyphe : c = 3 points (linéaire) ou 2 cercles (circulaire), m = matrice vers les pixels
interface PeintureGlyphe { type: 'linear' | 'radial'; c: number[]; m: number[]; stops: { c: string; p?: number; o?: number }[] }
interface GeomDegrade { radial?: boolean; x1?: number; y1?: number; x2?: number; y2?: number; x0?: number; y0?: number; r0?: number; cx?: number; cy?: number; r?: number; ky?: number; m?: number[] }
interface Boite { x: number; y: number; w: number; h: number }
interface Glyphe { i0: number; i1: number; lb: number; line: number; raised: boolean; gid?: number; mark?: boolean; color?: string; paint?: PeintureGlyphe; over?: boolean; under?: string | null; stack?: number }
interface Peinture {
  type: 'solid' | 'linear' | 'radial' | 'none' | 'image';
  color?: string;
  stops?: { c: string; p?: number; o?: number }[];
  geom?: GeomDegrade; // géométrie imposée (dégradé d'un glyphe)
  angle?: number;
  c1?: string; c2?: string; // anciens dégradés
  veil?: number; veilColor?: 'light' | 'dark';
}
interface Forme {
  type: 'straight' | 'arc' | 'arcInv' | 'bridge' | 'wave' | 'rise' | 'spiral' | 'free'
      | 'circle' | 'oval' | 'seal' | 'heart' | 'polygon' | 'fill' | 'rings' | 'tiles'
      | 'tughra' | 'wings' | 'hilye' | 'flag' | 'bulge' | 'dome' | 'cup' | 'persp' | 'cylinder' | 'fisheye';
  bend?: number; cover?: number; side?: string; spin?: number; ring?: string; ringW?: number;
  height?: number; ratio?: number; amp?: number; waves?: number; intensity?: number;
  gap?: number; sides?: number; round?: number; sep?: string; free?: number[];
  flip?: boolean; width?: number; rotate?: number; rigid?: boolean;
  repeat?: 'none' | 'mirror' | 'rosette' | 'kaleido'; copies?: number; spread?: number; mgap?: number;
  fillShape?: string; face?: 'left' | 'right'; decor?: 'on' | 'off'; wrap?: string;
  fratio?: number; grow?: number; stretch?: number; lead?: number; center?: number;
  rgap?: number; rfill?: string; rlines?: string; tile?: string; palette?: string;
  cols?: number; tgap?: number; title?: string; swash?: string;
}
interface Effet { on: boolean; color?: string }
interface Effets {
  weight?: number;
  hollow?: { on: boolean; width?: number };
  outline?: Effet & { gap?: number; width?: number };
  extrude?: Effet & { angle?: number; depth?: number; shade?: boolean };
  glow?: Effet & { size?: number; strength?: number };
  marks?: Effet; dots?: Effet; counters?: Effet;
  scatter?: Effet & { density?: number; size?: number; alpha?: boolean };
}
interface Cadre {
  type?: string; width?: number; double?: boolean; dash?: boolean; pad?: number;
  color?: string; panel?: string; fit?: 'text' | 'page';
}
interface Reglages {
  size: number; lineHeight?: number; align?: 'left' | 'center' | 'right';
  wordSpace?: number; colorFont?: boolean; lineInk?: string[];
  fill?: Peinture; bg?: Peinture; stroke?: Effet & { width?: number };
  shadow?: Effet & { opacity?: number; dx?: number; dy?: number; blur?: number };
  shape?: Forme; fx?: Effets; frame?: Cadre;
  pattern?: { type: string; color?: string; opacity?: number; scale?: number; width?: number; colorful?: boolean; text?: string };
  caption?: { font: PoliceMoteur; text: string; upper?: boolean; color?: string; gap?: number; size?: number; pos?: string };
  format?: { id: string; margin?: number; w?: number; h?: number };
  phys?: { on: boolean; widthMm?: number };
}
interface Calque {
  role: string; path: Trace; box?: Boite; fill?: Peinture; stroke?: { color: string; width: number };
  grp?: string; under?: string | null; // dégradés superposés d'une même lettre
  opacity?: number; blur?: number; dx?: number; dy?: number; evenodd?: boolean;
  fallback?: 'sharp' | 'skip' | 'rings'; image?: boolean;
  _bb?: Boite; _svg?: string; _pdf?: string; _p2d?: Path2D;
}
interface Scene {
  W: number; H: number; layers: Calque[]; path: Trace; cutPath: Trace;
  box: Boite; content: Boite; overflow: boolean; st: Reglages; mmPerPx: number;
  shapeInfo: object; empty: boolean; pending: boolean; bgSolid: string | null;
}
