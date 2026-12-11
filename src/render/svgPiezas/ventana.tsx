import type { PiezaColocada } from '../../datos/tipos';
import {
  CAMARA_DEFAULT,
  WALL_H,
  gridToScreen,
  puntosPoligono,
  type CamaraIso,
} from '../../dominio/isometria';
import { lerpPunto, paletaPorNivel, subirPunto } from '../paletasNivel';

interface Props {
  pieza: PiezaColocada;
  seleccionada: boolean;
  camara?: CamaraIso;
}

export function VentanaSvg({ pieza, seleccionada, camara = CAMARA_DEFAULT }: Props) {
  const pal = paletaPorNivel(pieza.nivel);
  const esNorte = pieza.orientacion !== 'W';
  const a = gridToScreen(pieza.gx, pieza.gy, camara);
  const b = esNorte
    ? gridToScreen(pieza.gx + 1, pieza.gy, camara)
    : gridToScreen(pieza.gx, pieza.gy + 1, camara);

  const aIn = esNorte
    ? gridToScreen(pieza.gx, pieza.gy + 0.09, camara)
    : gridToScreen(pieza.gx + 0.09, pieza.gy, camara);
  const bIn = esNorte
    ? gridToScreen(pieza.gx + 1, pieza.gy + 0.09, camara)
    : gridToScreen(pieza.gx + 0.09, pieza.gy + 1, camara);

  const aTop = subirPunto(a, WALL_H);
  const bTop = subirPunto(b, WALL_H);
  const aTopIn = subirPunto(aIn, WALL_H);
  const bTopIn = subirPunto(bIn, WALL_H);

  const wL = lerpPunto(a, b, 0.28);
  const wR = lerpPunto(a, b, 0.72);
  const wLBot = subirPunto(wL, WALL_H * 0.34);
  const wRBot = subirPunto(wR, WALL_H * 0.34);
  const wLTop = subirPunto(wL, WALL_H * 0.76);
  const wRTop = subirPunto(wR, WALL_H * 0.76);

  const caraOscura = (b.x - a.x) * (b.y - a.y) > 0;
  const cara = caraOscura ? pal.caraOscura : pal.cara;
  const strokeColor = seleccionada ? '#F59E0B' : pal.borde;

  return (
    <g>
      <polygon
        points={puntosPoligono([a, b, bTop, aTop])}
        fill={cara}
        stroke={strokeColor}
        strokeWidth={seleccionada ? 1.8 : 0.9}
      />
      <polygon
        points={puntosPoligono([aTop, bTop, bTopIn, aTopIn])}
        fill={pal.techo}
        stroke={strokeColor}
        strokeWidth={0.8}
      />
      <polygon
        points={puntosPoligono([wLBot, wRBot, wRTop, wLTop])}
        fill="#1E293B"
        stroke={pal.borde}
        strokeWidth={1.1}
      />
      <line
        x1={lerpPunto(wLBot, wRBot, 0.5).x}
        y1={lerpPunto(wLBot, wRBot, 0.5).y}
        x2={lerpPunto(wLTop, wRTop, 0.5).x}
        y2={lerpPunto(wLTop, wRTop, 0.5).y}
        stroke={pal.acento}
        strokeWidth={1.2}
      />
      {pieza.nivel >= 3 && (
        <line
          x1={lerpPunto(wLBot, wLTop, 0.5).x}
          y1={lerpPunto(wLBot, wLTop, 0.5).y}
          x2={lerpPunto(wRBot, wRTop, 0.5).x}
          y2={lerpPunto(wRBot, wRTop, 0.5).y}
          stroke={pal.acento}
          strokeWidth={1.1}
        />
      )}
    </g>
  );
}
