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
  abierta?: boolean;
}

export function PuertaSvg({
  pieza,
  seleccionada,
  camara = CAMARA_DEFAULT,
  abierta = false,
}: Props) {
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

  const dL = lerpPunto(a, b, 0.24);
  const dR = lerpPunto(a, b, 0.76);
  const dLTop = subirPunto(dL, WALL_H * 0.74);
  const dRTop = subirPunto(dR, WALL_H * 0.74);

  const dSwung = esNorte
    ? gridToScreen(pieza.gx + 0.24, pieza.gy + 0.5, camara)
    : gridToScreen(pieza.gx + 0.5, pieza.gy + 0.24, camara);
  const dSwungTop = subirPunto(dSwung, WALL_H * 0.74);

  const caraOscura = (b.x - a.x) * (b.y - a.y) > 0;
  const cara = caraOscura ? pal.caraOscura : pal.cara;
  const strokeColor = seleccionada ? '#F59E0B' : pal.borde;

  return (
    <g>
      <polygon
        points={puntosPoligono([a, dL, dLTop, dRTop, dR, b, bTop, aTop])}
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
      {abierta ? (
        <g>
          <polygon
            points={puntosPoligono([dL, dSwung, dSwungTop, dLTop])}
            fill={pal.detalle}
            stroke={pal.borde}
            strokeWidth={1.1}
          />
          <line
            x1={dL.x}
            y1={dL.y}
            x2={dSwungTop.x}
            y2={dSwungTop.y}
            stroke={pal.acento}
            strokeWidth={1}
            opacity={0.75}
          />
          <circle
            cx={lerpPunto(dL, dSwungTop, 0.78).x}
            cy={lerpPunto(dL, dSwungTop, 0.52).y}
            r={1.6}
            fill="#E5A93B"
          />
        </g>
      ) : (
        <g>
          <polygon
            points={puntosPoligono([dL, dR, dRTop, dLTop])}
            fill={pal.detalle}
            stroke={pal.borde}
            strokeWidth={1.1}
          />
          <line x1={dL.x} y1={dL.y} x2={dRTop.x} y2={dRTop.y} stroke={pal.acento} strokeWidth={1} opacity={0.75} />
          <circle
            cx={lerpPunto(dL, dRTop, 0.78).x}
            cy={lerpPunto(dL, dRTop, 0.52).y}
            r={1.6}
            fill="#E5A93B"
          />
        </g>
      )}
    </g>
  );
}
