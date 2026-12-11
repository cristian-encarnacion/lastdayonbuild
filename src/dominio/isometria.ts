import {
  GRID_COLS_DEFAULT,
  GRID_ROWS_DEFAULT,
  PICKUP_OBSTACLE,
  type CeldaCoord,
  type OrientacionArista,
} from '../datos/tipos';

export const TILE_W = 60;
export const TILE_H = 34;
export const WALL_H = 34;

export interface Punto2D {
  x: number;
  y: number;
}

export interface AristaCoord {
  gx: number;
  gy: number;
  orientacion: OrientacionArista;
}

export interface CamaraIso {
  angulo: number;
  cols: number;
  rows: number;
}

export const CAMARA_DEFAULT: CamaraIso = {
  angulo: 0,
  cols: GRID_COLS_DEFAULT,
  rows: GRID_ROWS_DEFAULT,
};

let cachedAngulo = Number.NaN;
let cachedCos = 1;
let cachedSin = 0;

function obtenerTrigCamara(angulo: number): { cos: number; sin: number } {
  if (angulo !== cachedAngulo) {
    cachedAngulo = angulo;
    const rad = (angulo * Math.PI) / 180;
    cachedCos = Math.cos(rad);
    cachedSin = Math.sin(rad);
  }
  return { cos: cachedCos, sin: cachedSin };
}

export function rotarCoordGrid(
  gx: number,
  gy: number,
  cam: CamaraIso = CAMARA_DEFAULT
): { rx: number; ry: number } {
  const cx = cam.cols / 2;
  const cy = cam.rows / 2;
  const u = gx - cx;
  const v = gy - cy;
  const { cos, sin } = obtenerTrigCamara(cam.angulo);
  return {
    rx: cx + u * cos - v * sin,
    ry: cy + u * sin + v * cos,
  };
}

export function desrotarCoordGrid(
  rx: number,
  ry: number,
  cam: CamaraIso = CAMARA_DEFAULT
): { gx: number; gy: number } {
  const cx = cam.cols / 2;
  const cy = cam.rows / 2;
  const u = rx - cx;
  const v = ry - cy;
  const { cos, sin } = obtenerTrigCamara(cam.angulo);
  return {
    gx: cx + u * cos + v * sin,
    gy: cy - u * sin + v * cos,
  };
}

export function gridToScreen(
  gx: number,
  gy: number,
  cam: CamaraIso = CAMARA_DEFAULT
): Punto2D {
  const { rx, ry } = rotarCoordGrid(gx, gy, cam);
  return {
    x: (rx - ry) * (TILE_W / 2),
    y: (rx + ry) * (TILE_H / 2),
  };
}

export function screenToGridFloat(
  sx: number,
  sy: number,
  cam: CamaraIso = CAMARA_DEFAULT
): { gx: number; gy: number } {
  const halfW = TILE_W / 2;
  const halfH = TILE_H / 2;
  const rx = (sx / halfW + sy / halfH) / 2;
  const ry = (sy / halfH - sx / halfW) / 2;
  return desrotarCoordGrid(rx, ry, cam);
}

export function screenToCelda(
  sx: number,
  sy: number,
  cam: CamaraIso = CAMARA_DEFAULT
): CeldaCoord | null {
  const { gx, gy } = screenToGridFloat(sx, sy, cam);
  const ix = Math.floor(gx);
  const iy = Math.floor(gy);
  if (ix < 0 || iy < 0 || ix >= cam.cols || iy >= cam.rows) {
    return null;
  }
  return { gx: ix, gy: iy };
}

export function obtenerVerticesCelda(
  gx: number,
  gy: number,
  cam: CamaraIso = CAMARA_DEFAULT
): [Punto2D, Punto2D, Punto2D, Punto2D] {
  return [
    gridToScreen(gx, gy, cam),
    gridToScreen(gx + 1, gy, cam),
    gridToScreen(gx + 1, gy + 1, cam),
    gridToScreen(gx, gy + 1, cam),
  ];
}

export function puntosPoligono(pts: Punto2D[]): string {
  let out = '';
  for (let i = 0; i < pts.length; i++) {
    if (i > 0) out += ' ';
    out += `${pts[i].x.toFixed(1)},${pts[i].y.toFixed(1)}`;
  }
  return out;
}

export function profundidadRotada(
  gx: number,
  gy: number,
  cam: CamaraIso = CAMARA_DEFAULT
): number {
  const { rx, ry } = rotarCoordGrid(gx, gy, cam);
  return rx + ry;
}

export function esCeldaCamioneta(gx: number, gy: number): boolean {
  return (
    gx >= PICKUP_OBSTACLE.gx &&
    gx < PICKUP_OBSTACLE.gx + PICKUP_OBSTACLE.ancho &&
    gy >= PICKUP_OBSTACLE.gy &&
    gy < PICKUP_OBSTACLE.gy + PICKUP_OBSTACLE.alto
  );
}

export function esAristaCamioneta(arista: AristaCoord): boolean {
  if (arista.orientacion === 'N') {
    const arriba = arista.gy > 0 && esCeldaCamioneta(arista.gx, arista.gy - 1);
    const abajo = esCeldaCamioneta(arista.gx, arista.gy);
    return arriba && abajo;
  }
  const izq = arista.gx > 0 && esCeldaCamioneta(arista.gx - 1, arista.gy);
  const der = esCeldaCamioneta(arista.gx, arista.gy);
  return izq && der;
}

function distanciaPuntoSegmento(px: number, py: number, a: Punto2D, b: Punto2D): number {
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const lenSq = dx * dx + dy * dy;
  if (lenSq === 0) return Math.hypot(px - a.x, py - a.y);
  const t = Math.max(0, Math.min(1, ((px - a.x) * dx + (py - a.y) * dy) / lenSq));
  return Math.hypot(px - (a.x + t * dx), py - (a.y + t * dy));
}

export function detectarAristaCercana(
  sx: number,
  sy: number,
  cam: CamaraIso = CAMARA_DEFAULT
): AristaCoord | null {
  const { gx, gy } = screenToGridFloat(sx, sy, cam);
  const baseX = Math.floor(gx);
  const baseY = Math.floor(gy);

  if (baseX < -1 || baseY < -1 || baseX > cam.cols || baseY > cam.rows) {
    return null;
  }

  let mejor: AristaCoord | null = null;
  let mejorDist = 18;

  for (let dx = -1; dx <= 1; dx++) {
    const cx = baseX + dx;
    if (cx < 0 || cx > cam.cols) continue;
    for (let dy = -1; dy <= 1; dy++) {
      const cy = baseY + dy;
      if (cy < 0 || cy > cam.rows) continue;

      const a = gridToScreen(cx, cy, cam);
      if (cx < cam.cols) {
        const bN = gridToScreen(cx + 1, cy, cam);
        const dN = distanciaPuntoSegmento(sx, sy, a, bN);
        if (dN < mejorDist) {
          mejorDist = dN;
          mejor = { gx: cx, gy: cy, orientacion: 'N' };
        }
      }
      if (cy < cam.rows) {
        const bW = gridToScreen(cx, cy + 1, cam);
        const dW = distanciaPuntoSegmento(sx, sy, a, bW);
        if (dW < mejorDist) {
          mejorDist = dW;
          mejor = { gx: cx, gy: cy, orientacion: 'W' };
        }
      }
    }
  }

  return mejor;
}

export function obtenerAristasAdyacentesCelda(gx: number, gy: number): AristaCoord[] {
  return [
    { gx, gy, orientacion: 'N' },
    { gx, gy, orientacion: 'W' },
    { gx, gy: gy + 1, orientacion: 'N' },
    { gx: gx + 1, gy, orientacion: 'W' },
  ];
}

export function clavePieza(
  tipo: string,
  gx: number,
  gy: number,
  orientacion?: OrientacionArista
): string {
  const grupo = tipo === 'suelo' ? 'suelo' : 'arista';
  return `${grupo}:${gx}:${gy}:${orientacion ?? 'C'}`;
}
