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

export function ParedSvg({ pieza, seleccionada, camara = CAMARA_DEFAULT }: Props) {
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

  const caraOscura = (b.x - a.x) * (b.y - a.y) > 0;
  const caraPrincipal = caraOscura ? pal.caraOscura : pal.cara;
  const strokeColor = seleccionada ? '#F59E0B' : pal.borde;

  return (
    <g>
      <polygon
        points={puntosPoligono([a, b, bTop, aTop])}
        fill={caraPrincipal}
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
        points={puntosPoligono([b, bIn, bTopIn, bTop])}
        fill={pal.detalle}
        stroke={strokeColor}
        strokeWidth={0.7}
      />
      {pieza.nivel === 1 && (
        <g stroke={pal.detalle} strokeWidth={1.1} opacity={0.8}>
          <line x1={lerpPunto(a, b, 0.25).x} y1={lerpPunto(a, b, 0.25).y} x2={lerpPunto(aTop, bTop, 0.25).x} y2={lerpPunto(aTop, bTop, 0.25).y} />
          <line x1={lerpPunto(a, b, 0.75).x} y1={lerpPunto(a, b, 0.75).y} x2={lerpPunto(aTop, bTop, 0.75).x} y2={lerpPunto(aTop, bTop, 0.75).y} />
          <line x1={lerpPunto(a, aTop, 0.5).x} y1={lerpPunto(a, aTop, 0.5).y} x2={lerpPunto(b, bTop, 0.5).x} y2={lerpPunto(b, bTop, 0.5).y} />
        </g>
      )}
      {pieza.nivel === 2 && (
        <g stroke={pal.detalle} strokeWidth={1} opacity={0.9}>
          {[0.25, 0.5, 0.75].map((t) => {
            const p1 = lerpPunto(a, aTop, t);
            const p2 = lerpPunto(b, bTop, t);
            return <line key={t} x1={p1.x} y1={p1.y} x2={p2.x} y2={p2.y} />;
          })}
        </g>
      )}
      {pieza.nivel === 3 && (
        <g stroke={pal.borde} strokeWidth={0.8} opacity={0.65}>
          {[0.33, 0.66].map((t) => {
            const p1 = lerpPunto(a, aTop, t);
            const p2 = lerpPunto(b, bTop, t);
            return <line key={t} x1={p1.x} y1={p1.y} x2={p2.x} y2={p2.y} />;
          })}
          <line x1={lerpPunto(a, b, 0.5).x} y1={lerpPunto(a, b, 0.5).y} x2={lerpPunto(aTop, bTop, 0.5).x} y2={lerpPunto(aTop, bTop, 0.5).y} />
        </g>
      )}
      {pieza.nivel === 4 && (
        <g stroke={pal.acento} strokeWidth={1.3} opacity={0.8}>
          <line x1={lerpPunto(a, b, 0.5).x} y1={lerpPunto(a, b, 0.5).y} x2={lerpPunto(aTop, bTop, 0.5).x} y2={lerpPunto(aTop, bTop, 0.5).y} />
          <line x1={a.x} y1={a.y} x2={lerpPunto(aTop, bTop, 0.5).x} y2={lerpPunto(aTop, bTop, 0.5).y} strokeWidth={0.9} opacity={0.6} />
        </g>
      )}
      {pieza.nivel === 5 && (
        <g>
          {[0.25, 0.5, 0.75].map((t) => {
            const p1 = lerpPunto(a, aTop, t);
            const p2 = lerpPunto(b, bTop, t);
            return <line key={t} x1={p1.x} y1={p1.y} x2={p2.x} y2={p2.y} stroke={pal.acento} strokeWidth={0.9} opacity={0.75} />;
          })}
          <line x1={lerpPunto(a, b, 0.12).x} y1={lerpPunto(a, b, 0.12).y} x2={lerpPunto(aTop, bTop, 0.12).x} y2={lerpPunto(aTop, bTop, 0.12).y} stroke="#374151" strokeWidth={2.5} />
          <line x1={lerpPunto(a, b, 0.88).x} y1={lerpPunto(a, b, 0.88).y} x2={lerpPunto(aTop, bTop, 0.88).x} y2={lerpPunto(aTop, bTop, 0.88).y} stroke="#374151" strokeWidth={2.5} />
        </g>
      )}
    </g>
  );
}
