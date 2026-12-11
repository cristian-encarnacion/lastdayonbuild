import type { Punto2D } from '../dominio/isometria';

export interface PaletaNivel {
  cara: string;
  caraOscura: string;
  techo: string;
  borde: string;
  detalle: string;
  acento: string;
}

export const PALETAS_NIVEL: Record<number, PaletaNivel> = {
  1: {
    cara: '#9A6F42',
    caraOscura: '#7A542D',
    techo: '#B78A58',
    borde: '#4E341A',
    detalle: '#6B4824',
    acento: '#CCA06E',
  },
  2: {
    cara: '#8C5832',
    caraOscura: '#6E4222',
    techo: '#AA6E42',
    borde: '#3F2310',
    detalle: '#593318',
    acento: '#C48A5C',
  },
  3: {
    cara: '#7D848C',
    caraOscura: '#5D636B',
    techo: '#9BA2AB',
    borde: '#3A3F45',
    detalle: '#4C5259',
    acento: '#B4BCC4',
  },
  4: {
    cara: '#4A5568',
    caraOscura: '#333C4B',
    techo: '#64748B',
    borde: '#1E2530',
    detalle: '#2D3748',
    acento: '#94A3B8',
  },
  5: {
    cara: '#7A3B2E',
    caraOscura: '#5A2920',
    techo: '#4B5563',
    borde: '#1F2937',
    detalle: '#374151',
    acento: '#A85443',
  },
};

export function paletaPorNivel(nivel: number): PaletaNivel {
  return PALETAS_NIVEL[Math.max(1, Math.min(5, nivel))] ?? PALETAS_NIVEL[1];
}

export function lerpPunto(a: Punto2D, b: Punto2D, t: number): Punto2D {
  return {
    x: a.x + (b.x - a.x) * t,
    y: a.y + (b.y - a.y) * t,
  };
}

export function subirPunto(p: Punto2D, dy: number): Punto2D {
  return { x: p.x, y: p.y - dy };
}
