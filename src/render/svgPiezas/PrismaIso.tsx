import {
  CAMARA_DEFAULT,
  gridToScreen,
  puntosPoligono,
  type CamaraIso,
} from '../../dominio/isometria';
import { subirPunto } from '../paletasNivel';

interface PrismaProps {
  gx: number;
  gy: number;
  w?: number;
  d?: number;
  spanX?: number;
  spanY?: number;
  rotacion?: 0 | 90;
  camara?: CamaraIso;
  h: number;
  zOffset?: number;
  colorTecho: string;
  colorIzq: string;
  colorDer: string;
  borde: string;
  seleccionado?: boolean;
}

export function PrismaIso({
  gx,
  gy,
  w = 0.56,
  d = 0.56,
  spanX = 1,
  spanY = 1,
  rotacion = 0,
  camara = CAMARA_DEFAULT,
  h,
  zOffset = 0,
  colorTecho,
  colorIzq,
  colorDer,
  borde,
  seleccionado = false,
}: PrismaProps) {
  const realSpanX = rotacion === 90 ? spanY : spanX;
  const realSpanY = rotacion === 90 ? spanX : spanY;
  const realW = rotacion === 90 ? d : w;
  const realD = rotacion === 90 ? w : d;
  const padX = (realSpanX - realW) / 2;
  const padY = (realSpanY - realD) / 2;

  const p = [
    subirPunto(gridToScreen(gx + padX, gy + padY, camara), zOffset),
    subirPunto(gridToScreen(gx + realSpanX - padX, gy + padY, camara), zOffset),
    subirPunto(gridToScreen(gx + realSpanX - padX, gy + realSpanY - padY, camara), zOffset),
    subirPunto(gridToScreen(gx + padX, gy + realSpanY - padY, camara), zOffset),
  ];

  const t = p.map((pt) => subirPunto(pt, h));
  let f = 0;
  for (let i = 1; i < 4; i++) {
    if (p[i].y > p[f].y) f = i;
  }
  const adjA = (f + 1) % 4;
  const adjB = (f + 3) % 4;
  const l = p[adjA].x <= p[adjB].x ? adjA : adjB;
  const r = l === adjA ? adjB : adjA;

  const stroke = seleccionado ? '#F59E0B' : borde;
  const sw = seleccionado ? 1.8 : 0.9;

  return (
    <g>
      <polygon points={puntosPoligono([p[l], p[f], t[f], t[l]])} fill={colorIzq} stroke={stroke} strokeWidth={sw} />
      <polygon points={puntosPoligono([p[r], p[f], t[f], t[r]])} fill={colorDer} stroke={stroke} strokeWidth={sw} />
      <polygon points={puntosPoligono([t[0], t[1], t[2], t[3]])} fill={colorTecho} stroke={stroke} strokeWidth={sw} />
    </g>
  );
}
