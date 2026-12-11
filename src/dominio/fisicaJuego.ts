import {
  PICKUP_OBSTACLE,
  type ObjetoColocado,
  type ObjetoJuegoDef,
  type PiezaColocada,
  type ZonaBase,
} from '../datos/tipos';
import { screenToGridFloat, type CamaraIso } from './isometria';
import { celdasOcupadasPorObjeto } from './validaciones';

export const RADIO_JUGADOR = 0.22;
export const GROSOR_PARED = 0.07;
export const VELOCIDAD_JUGADOR = 3.6;
export const DISTANCIA_INTERACCION_PUERTA = 1.25;

export interface PosJugador {
  x: number;
  y: number;
}

export interface CajaSolida {
  x0: number;
  y0: number;
  x1: number;
  y1: number;
}

function clamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, v));
}

export function construirCajasSolidas(
  piezas: PiezaColocada[],
  objetos: ObjetoColocado[],
  catalogoObjetos: ObjetoJuegoDef[],
  puertasAbiertas: Set<string>
): CajaSolida[] {
  const cajas: CajaSolida[] = [];

  for (const p of piezas) {
    if (p.tipo === 'suelo' || !p.orientacion) continue;
    const esNorte = p.orientacion === 'N';

    if (p.tipo === 'puerta' && puertasAbiertas.has(p.id)) {
      if (esNorte) {
        cajas.push({
          x0: p.gx,
          y0: p.gy - GROSOR_PARED,
          x1: p.gx + 0.22,
          y1: p.gy + GROSOR_PARED,
        });
        cajas.push({
          x0: p.gx + 0.78,
          y0: p.gy - GROSOR_PARED,
          x1: p.gx + 1,
          y1: p.gy + GROSOR_PARED,
        });
      } else {
        cajas.push({
          x0: p.gx - GROSOR_PARED,
          y0: p.gy,
          x1: p.gx + GROSOR_PARED,
          y1: p.gy + 0.22,
        });
        cajas.push({
          x0: p.gx - GROSOR_PARED,
          y0: p.gy + 0.78,
          x1: p.gx + GROSOR_PARED,
          y1: p.gy + 1,
        });
      }
      continue;
    }

    if (esNorte) {
      cajas.push({
        x0: p.gx,
        y0: p.gy - GROSOR_PARED,
        x1: p.gx + 1,
        y1: p.gy + GROSOR_PARED,
      });
    } else {
      cajas.push({
        x0: p.gx - GROSOR_PARED,
        y0: p.gy,
        x1: p.gx + GROSOR_PARED,
        y1: p.gy + 1,
      });
    }
  }

  cajas.push({
    x0: PICKUP_OBSTACLE.gx + 0.08,
    y0: PICKUP_OBSTACLE.gy + 0.08,
    x1: PICKUP_OBSTACLE.gx + PICKUP_OBSTACLE.ancho - 0.08,
    y1: PICKUP_OBSTACLE.gy + PICKUP_OBSTACLE.alto - 0.08,
  });

  for (const obj of objetos) {
    const def = catalogoObjetos.find((d) => d.id === obj.objetoId);
    const celdas = def
      ? celdasOcupadasPorObjeto(obj.gx, obj.gy, def, obj.rotacion ?? 0)
      : [{ gx: obj.gx, gy: obj.gy }];
    let minX = Infinity;
    let minY = Infinity;
    let maxX = -Infinity;
    let maxY = -Infinity;
    for (const c of celdas) {
      if (c.gx < minX) minX = c.gx;
      if (c.gy < minY) minY = c.gy;
      if (c.gx + 1 > maxX) maxX = c.gx + 1;
      if (c.gy + 1 > maxY) maxY = c.gy + 1;
    }
    cajas.push({
      x0: minX + 0.16,
      y0: minY + 0.16,
      x1: maxX - 0.16,
      y1: maxY - 0.16,
    });
  }

  return cajas;
}

function resolverColisionCajas(
  pos: PosJugador,
  cajas: CajaSolida[],
  cols: number,
  rows: number,
  radio: number
): PosJugador {
  let x = clamp(pos.x, radio, cols - radio);
  let y = clamp(pos.y, radio, rows - radio);

  for (let iter = 0; iter < 3; iter++) {
    for (const c of cajas) {
      const cx = clamp(x, c.x0, c.x1);
      const cy = clamp(y, c.y0, c.y1);
      const dx = x - cx;
      const dy = y - cy;
      const distSq = dx * dx + dy * dy;

      if (distSq < radio * radio) {
        if (distSq > 1e-9) {
          const dist = Math.sqrt(distSq);
          const empujar = radio - dist;
          x += (dx / dist) * empujar;
          y += (dy / dist) * empujar;
        } else {
          const left = x - c.x0;
          const right = c.x1 - x;
          const top = y - c.y0;
          const bottom = c.y1 - y;
          const minPen = Math.min(left, right, top, bottom);
          if (minPen === left) x = c.x0 - radio;
          else if (minPen === right) x = c.x1 + radio;
          else if (minPen === top) y = c.y0 - radio;
          else y = c.y1 + radio;
        }
      }
    }
    x = clamp(x, radio, cols - radio);
    y = clamp(y, radio, rows - radio);
  }

  return { x, y };
}

export function moverJugadorConColisiones(
  posActual: PosJugador,
  dx: number,
  dy: number,
  piezas: PiezaColocada[],
  objetos: ObjetoColocado[],
  catalogoObjetos: ObjetoJuegoDef[],
  puertasAbiertas: Set<string>,
  cols: number,
  rows: number,
  cajasPrecalculadas?: CajaSolida[]
): PosJugador {
  const cajas =
    cajasPrecalculadas ??
    construirCajasSolidas(piezas, objetos, catalogoObjetos, puertasAbiertas);
  const pasos = Math.max(1, Math.ceil(Math.hypot(dx, dy) / 0.12));
  let actual = { ...posActual };

  for (let i = 0; i < pasos; i++) {
    actual = resolverColisionCajas(
      { x: actual.x + dx / pasos, y: actual.y + dy / pasos },
      cajas,
      cols,
      rows,
      RADIO_JUGADOR
    );
  }

  return actual;
}

export function centroPuerta(puerta: PiezaColocada): PosJugador {
  return puerta.orientacion === 'W'
    ? { x: puerta.gx, y: puerta.gy + 0.5 }
    : { x: puerta.gx + 0.5, y: puerta.gy };
}

export function encontrarPuertaCercana(
  pos: PosJugador,
  piezas: PiezaColocada[],
  maxDist: number = DISTANCIA_INTERACCION_PUERTA
): PiezaColocada | null {
  let mejor: PiezaColocada | null = null;
  let mejorDist = maxDist;

  for (const p of piezas) {
    if (p.tipo !== 'puerta') continue;
    const c = centroPuerta(p);
    const d = Math.hypot(pos.x - c.x, pos.y - c.y);
    if (d < mejorDist) {
      mejorDist = d;
      mejor = p;
    }
  }
  return mejor;
}

export function puedeCerrarPuerta(pos: PosJugador, puerta: PiezaColocada): boolean {
  const esNorte = puerta.orientacion !== 'W';
  const caja: CajaSolida = esNorte
    ? {
        x0: puerta.gx,
        y0: puerta.gy - GROSOR_PARED,
        x1: puerta.gx + 1,
        y1: puerta.gy + GROSOR_PARED,
      }
    : {
        x0: puerta.gx - GROSOR_PARED,
        y0: puerta.gy,
        x1: puerta.gx + GROSOR_PARED,
        y1: puerta.gy + 1,
      };
  const cx = clamp(pos.x, caja.x0, caja.x1);
  const cy = clamp(pos.y, caja.y0, caja.y1);
  return Math.hypot(pos.x - cx, pos.y - cy) >= RADIO_JUGADOR - 0.02;
}

export function encontrarSpawnSeguro(
  piezas: PiezaColocada[],
  objetos: ObjetoColocado[],
  catalogoObjetos: ObjetoJuegoDef[],
  cols: number,
  rows: number
): PosJugador {
  const cajas = construirCajasSolidas(piezas, objetos, catalogoObjetos, new Set());
  const estaLibre = (x: number, y: number) => {
    for (const c of cajas) {
      const cx = clamp(x, c.x0, c.x1);
      const cy = clamp(y, c.y0, c.y1);
      if (Math.hypot(x - cx, y - cy) < RADIO_JUGADOR + 0.05) return false;
    }
    return true;
  };

  const suelos = piezas.filter((p) => p.tipo === 'suelo');
  if (suelos.length > 0) {
    const mediaX = suelos.reduce((s, p) => s + p.gx + 0.5, 0) / suelos.length;
    const mediaY = suelos.reduce((s, p) => s + p.gy + 0.5, 0) / suelos.length;
    const ordenados = [...suelos].sort(
      (a, b) =>
        Math.hypot(a.gx + 0.5 - mediaX, a.gy + 0.5 - mediaY) -
        Math.hypot(b.gx + 0.5 - mediaX, b.gy + 0.5 - mediaY)
    );
    for (const s of ordenados) {
      if (estaLibre(s.gx + 0.5, s.gy + 0.5)) {
        return { x: s.gx + 0.5, y: s.gy + 0.5 };
      }
    }
  }

  for (let gx = 1; gx < cols - 1; gx++) {
    for (let gy = 1; gy < rows - 1; gy++) {
      if (estaLibre(gx + 0.5, gy + 0.5)) {
        return { x: gx + 0.5, y: gy + 0.5 };
      }
    }
  }

  return { x: 1.5, y: 1.5 };
}

export function screenDeltaAGridDelta(
  svx: number,
  svy: number,
  camara: CamaraIso
): { gx: number; gy: number } {
  const origen = screenToGridFloat(0, 0, camara);
  const dest = screenToGridFloat(svx, svy, camara);
  const gx = dest.gx - origen.gx;
  const gy = dest.gy - origen.gy;
  const mag = Math.hypot(gx, gy);
  if (mag < 1e-6) return { gx: 0, gy: 0 };
  return { gx: gx / mag, gy: gy / mag };
}

export function zonaEnPosicion(pos: PosJugador, zonas: ZonaBase[]): ZonaBase | null {
  const gx = Math.floor(pos.x);
  const gy = Math.floor(pos.y);
  return zonas.find((z) => z.celdas.some((c) => c.gx === gx && c.gy === gy)) ?? null;
}
