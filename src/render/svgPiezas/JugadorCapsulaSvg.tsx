import { memo } from 'react';
import { gridToScreen, type CamaraIso } from '../../dominio/isometria';

export interface EstadoJugadorRender {
  x: number;
  y: number;
  angulo: number;
  moviendo: boolean;
  fase: number;
}

interface Props {
  jugador: EstadoJugadorRender;
  camara: CamaraIso;
}

export const JugadorCapsulaSvg = memo(function JugadorCapsulaSvg({ jugador, camara }: Props) {
  const base = gridToScreen(jugador.x, jugador.y, camara);
  const dirPt = gridToScreen(
    jugador.x + Math.cos(jugador.angulo) * 0.35,
    jugador.y + Math.sin(jugador.angulo) * 0.35,
    camara
  );
  const dx = dirPt.x - base.x;
  const dy = dirPt.y - base.y;
  const mag = Math.hypot(dx, dy) || 1;
  const ux = dx / mag;
  const uy = dy / mag;

  const bob = jugador.moviendo ? Math.abs(Math.sin(jugador.fase)) * 2.4 : 0;
  const pasoPie = jugador.moviendo ? Math.sin(jugador.fase) * 2.0 : 0;

  return (
    <g transform={`translate(${base.x.toFixed(1)}, ${base.y.toFixed(1)}) scale(0.64)`}>
      <ellipse cx={0} cy={0} rx={10.5} ry={5.8} fill="#000000" fillOpacity={0.42} />

      <ellipse
        cx={-ux * 2 + pasoPie * 0.4}
        cy={-2 - bob * 0.4}
        rx={3}
        ry={2}
        fill="#27303D"
      />
      <ellipse
        cx={ux * 2 - pasoPie * 0.4}
        cy={-2 - bob * 0.4}
        rx={3}
        ry={2}
        fill="#1E2530"
      />

      <g transform={`translate(0, ${(-bob).toFixed(2)})`}>
        <ellipse
          cx={-ux * 4.5}
          cy={-13 - uy * 2.2}
          rx={4.5}
          ry={5.5}
          fill="#785230"
          stroke="#2E1B0E"
          strokeWidth={1.2}
        />

        <rect
          x={-6.5}
          y={-21}
          width={13}
          height={18}
          rx={6.5}
          fill="#4D6B42"
          stroke="#1E2A1A"
          strokeWidth={1.3}
        />

        <rect
          x={-6}
          y={-12}
          width={12}
          height={5}
          rx={2}
          fill="#35465C"
          opacity={0.9}
        />

        <circle
          cx={0}
          cy={-24}
          r={6}
          fill="#E2B996"
          stroke="#3B2414"
          strokeWidth={1.2}
        />

        <path
          d="M -6 -25 C -6 -30.5, 6 -30.5, 6 -25 Z"
          fill="#B45309"
          stroke="#451A03"
          strokeWidth={1.1}
        />

        <circle
          cx={ux * 3.8}
          cy={-23.5 + uy * 2.2}
          r={1.6}
          fill="#1F2937"
        />
      </g>
    </g>
  );
});
