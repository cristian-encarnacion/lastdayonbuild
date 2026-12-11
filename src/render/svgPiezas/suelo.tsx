import type { PiezaColocada } from '../../datos/tipos';
import {
  CAMARA_DEFAULT,
  obtenerVerticesCelda,
  puntosPoligono,
  type CamaraIso,
} from '../../dominio/isometria';
import { lerpPunto, paletaPorNivel } from '../paletasNivel';

interface Props {
  pieza: PiezaColocada;
  seleccionada: boolean;
  camara?: CamaraIso;
}

export function SueloSvg({ pieza, seleccionada, camara = CAMARA_DEFAULT }: Props) {
  const [top, right, bottom, left] = obtenerVerticesCelda(pieza.gx, pieza.gy, camara);
  const pal = paletaPorNivel(pieza.nivel);

  const l1a = lerpPunto(top, left, 0.33);
  const l1b = lerpPunto(right, bottom, 0.33);
  const l2a = lerpPunto(top, left, 0.66);
  const l2b = lerpPunto(right, bottom, 0.66);
  const c1a = lerpPunto(top, right, 0.33);
  const c1b = lerpPunto(left, bottom, 0.33);
  const c2a = lerpPunto(top, right, 0.66);
  const c2b = lerpPunto(left, bottom, 0.66);

  return (
    <g>
      <polygon
        points={puntosPoligono([top, right, bottom, left])}
        fill={pal.cara}
        stroke={seleccionada ? '#F59E0B' : pal.borde}
        strokeWidth={seleccionada ? 2 : 1}
      />
      {pieza.nivel === 1 && (
        <g stroke={pal.detalle} strokeWidth={0.9} opacity={0.7}>
          <line x1={l1a.x} y1={l1a.y} x2={l1b.x} y2={l1b.y} />
          <line x1={l2a.x} y1={l2a.y} x2={l2b.x} y2={l2b.y} />
          <line x1={c1a.x} y1={c1a.y} x2={c1b.x} y2={c1b.y} />
          <line x1={c2a.x} y1={c2a.y} x2={c2b.x} y2={c2b.y} />
        </g>
      )}
      {pieza.nivel === 2 && (
        <g stroke={pal.detalle} strokeWidth={1.1} opacity={0.85}>
          <line x1={l1a.x} y1={l1a.y} x2={l1b.x} y2={l1b.y} />
          <line x1={l2a.x} y1={l2a.y} x2={l2b.x} y2={l2b.y} />
        </g>
      )}
      {pieza.nivel === 3 && (
        <g stroke={pal.borde} strokeWidth={0.9} opacity={0.7}>
          <line x1={l1a.x} y1={l1a.y} x2={l1b.x} y2={l1b.y} />
          <line x1={l2a.x} y1={l2a.y} x2={l2b.x} y2={l2b.y} />
          <line x1={c1a.x} y1={c1a.y} x2={c1b.x} y2={c1b.y} />
          <polygon
            points={puntosPoligono([
              lerpPunto(top, bottom, 0.28),
              lerpPunto(right, left, 0.28),
              lerpPunto(top, bottom, 0.55),
              lerpPunto(right, left, 0.55),
            ])}
            fill={pal.techo}
            opacity={0.45}
          />
        </g>
      )}
      {pieza.nivel === 4 && (
        <g>
          <polygon
            points={puntosPoligono([
              lerpPunto(top, bottom, 0.14),
              lerpPunto(right, left, 0.14),
              lerpPunto(bottom, top, 0.14),
              lerpPunto(left, right, 0.14),
            ])}
            fill="none"
            stroke={pal.acento}
            strokeWidth={0.9}
            opacity={0.6}
          />
          <line
            x1={lerpPunto(top, left, 0.5).x}
            y1={lerpPunto(top, left, 0.5).y}
            x2={lerpPunto(right, bottom, 0.5).x}
            y2={lerpPunto(right, bottom, 0.5).y}
            stroke={pal.detalle}
            strokeWidth={1.2}
          />
        </g>
      )}
      {pieza.nivel === 5 && (
        <g>
          <polygon points={puntosPoligono([top, right, bottom, left])} fill="#475569" opacity={0.9} />
          <polygon
            points={puntosPoligono([
              lerpPunto(top, bottom, 0.16),
              lerpPunto(right, left, 0.16),
              lerpPunto(bottom, top, 0.16),
              lerpPunto(left, right, 0.16),
            ])}
            fill="#64748B"
            stroke="#1E293B"
            strokeWidth={1}
          />
          <line x1={top.x} y1={top.y} x2={bottom.x} y2={bottom.y} stroke="#1E293B" strokeWidth={0.8} opacity={0.5} />
        </g>
      )}
    </g>
  );
}
