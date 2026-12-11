import { memo, useMemo } from 'react';
import { GRID_BASE_ROWS, PICKUP_OBSTACLE } from '../datos/tipos';
import {
  gridToScreen,
  obtenerVerticesCelda,
  puntosPoligono,
  type CamaraIso,
} from '../dominio/isometria';
import { PrismaIso } from './svgPiezas/PrismaIso';

interface Props {
  camara: CamaraIso;
}

export const CapaGrid = memo(function CapaGrid({ camara }: Props) {
  const { pathLineas, pathPickup, pathPuntos, bordeBase, expansionPoligono, divisorExpansion } = useMemo(() => {
    const segsLineas: string[] = [];
    for (let gx = 0; gx <= camara.cols; gx++) {
      const a = gridToScreen(gx, 0, camara);
      const b = gridToScreen(gx, camara.rows, camara);
      segsLineas.push(`M${a.x.toFixed(1)} ${a.y.toFixed(1)}L${b.x.toFixed(1)} ${b.y.toFixed(1)}`);
    }
    for (let gy = 0; gy <= camara.rows; gy++) {
      const a = gridToScreen(0, gy, camara);
      const b = gridToScreen(camara.cols, gy, camara);
      segsLineas.push(`M${a.x.toFixed(1)} ${a.y.toFixed(1)}L${b.x.toFixed(1)} ${b.y.toFixed(1)}`);
    }

    const segsPickup: string[] = [];
    for (let dx = 0; dx < PICKUP_OBSTACLE.ancho; dx++) {
      for (let dy = 0; dy < PICKUP_OBSTACLE.alto; dy++) {
        const gx = PICKUP_OBSTACLE.gx + dx;
        const gy = PICKUP_OBSTACLE.gy + dy;
        const [p0, p1, p2, p3] = obtenerVerticesCelda(gx, gy, camara);
        segsPickup.push(
          `M${p0.x.toFixed(1)} ${p0.y.toFixed(1)}L${p1.x.toFixed(1)} ${p1.y.toFixed(1)}L${p2.x.toFixed(1)} ${p2.y.toFixed(1)}L${p3.x.toFixed(1)} ${p3.y.toFixed(1)}Z`
        );
      }
    }

    const segs: string[] = [];
    for (let gx = 0; gx <= camara.cols; gx++) {
      for (let gy = 0; gy <= camara.rows; gy++) {
        const p = gridToScreen(gx, gy, camara);
        segs.push(`M${p.x.toFixed(1)} ${p.y.toFixed(1)}h0.01`);
      }
    }

    const borde = puntosPoligono([
      gridToScreen(0, 0, camara),
      gridToScreen(camara.cols, 0, camara),
      gridToScreen(camara.cols, camara.rows, camara),
      gridToScreen(0, camara.rows, camara),
    ]);

    const expRows = camara.rows - GRID_BASE_ROWS;
    const hayExpansion = expRows > 0;
    const expPoligono = hayExpansion
      ? puntosPoligono([
          gridToScreen(0, 0, camara),
          gridToScreen(camara.cols, 0, camara),
          gridToScreen(camara.cols, expRows, camara),
          gridToScreen(0, expRows, camara),
        ])
      : null;
    const expDiv = hayExpansion
      ? {
          a: gridToScreen(0, expRows, camara),
          b: gridToScreen(camara.cols, expRows, camara),
        }
      : null;

    return {
      pathLineas: segsLineas.join(''),
      pathPickup: segsPickup.join(''),
      pathPuntos: segs.join(''),
      bordeBase: borde,
      expansionPoligono: expPoligono,
      divisorExpansion: expDiv,
    };
  }, [camara]);

  return (
    <g>
      <polygon points={bordeBase} fill="#1A1E24" stroke="#363D47" strokeWidth={1.5} />
      {expansionPoligono && (
        <polygon points={expansionPoligono} fill="#1E2733" fillOpacity={0.75} />
      )}
      <path d={pathLineas} fill="none" stroke="#272C34" strokeWidth={0.8} />
      {divisorExpansion && (
        <line
          x1={divisorExpansion.a.x}
          y1={divisorExpansion.a.y}
          x2={divisorExpansion.b.x}
          y2={divisorExpansion.b.y}
          stroke="#38BDF8"
          strokeOpacity={0.55}
          strokeWidth={1.6}
          strokeDasharray="6 4"
        />
      )}
      <path d={pathPickup} fill="#221E1C" stroke="#4A3830" strokeWidth={0.8} />

      <path
        d={pathPuntos}
        fill="none"
        stroke="#3F4754"
        strokeWidth={2.1}
        strokeLinecap="round"
        opacity={0.75}
      />

      <g opacity={0.9}>
        <PrismaIso
          gx={PICKUP_OBSTACLE.gx}
          gy={PICKUP_OBSTACLE.gy}
          spanX={PICKUP_OBSTACLE.ancho}
          spanY={PICKUP_OBSTACLE.alto}
          camara={camara}
          w={4.2}
          d={2.4}
          h={14}
          colorTecho="#5E493E"
          colorIzq="#4A3930"
          colorDer="#3A2B24"
          borde="#241914"
        />
        <PrismaIso
          gx={PICKUP_OBSTACLE.gx}
          gy={PICKUP_OBSTACLE.gy}
          spanX={PICKUP_OBSTACLE.ancho}
          spanY={PICKUP_OBSTACLE.alto}
          camara={camara}
          w={1.8}
          d={2.2}
          h={10}
          zOffset={14}
          colorTecho="#6E5548"
          colorIzq="#574237"
          colorDer="#423128"
          borde="#241914"
        />
      </g>
    </g>
  );
});
