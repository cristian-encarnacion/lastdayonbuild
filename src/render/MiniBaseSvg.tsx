import { useMemo } from 'react';
import { GRID_COLS_DEFAULT, GRID_ROWS_DEFAULT, type DisenoBase } from '../datos/tipos';
import {
  gridToScreen,
  obtenerVerticesCelda,
  puntosPoligono,
  type CamaraIso,
} from '../dominio/isometria';
import { paletaPorNivel } from './paletasNivel';

export function MiniBaseSvg({ base }: { base: DisenoBase }) {
  const cols = base.gridCols ?? GRID_COLS_DEFAULT;
  const rows = base.gridRows ?? GRID_ROWS_DEFAULT;
  const cam: CamaraIso = { angulo: 0, cols, rows };

  const { suelos, aristas } = useMemo(() => {
    const s = base.piezas.filter((p) => p.tipo === 'suelo');
    const a = base.piezas.filter((p) => p.tipo !== 'suelo');
    return { suelos: s, aristas: a };
  }, [base.piezas]);

  const borde = puntosPoligono([
    gridToScreen(0, 0, cam),
    gridToScreen(cols, 0, cam),
    gridToScreen(cols, rows, cam),
    gridToScreen(0, rows, cam),
  ]);

  const minX = -rows * 30 - 30;
  const maxX = cols * 30 + 30;
  const minY = -25;
  const maxY = (cols + rows) * 17 + 25;

  return (
    <svg
      viewBox={`${minX} ${minY} ${maxX - minX} ${maxY - minY}`}
      className="h-28 w-full rounded border border-[#2E343D] bg-[#141619]"
      preserveAspectRatio="xMidYMid meet"
    >
      <polygon points={borde} fill="#181C22" stroke="#2E343D" strokeWidth={3} />
      {suelos.map((p) => (
        <polygon
          key={p.id}
          points={puntosPoligono(obtenerVerticesCelda(p.gx, p.gy, cam))}
          fill={paletaPorNivel(p.nivel).cara}
          stroke={paletaPorNivel(p.nivel).borde}
          strokeWidth={1.5}
        />
      ))}
      {aristas.map((p) => {
        const a = gridToScreen(p.gx, p.gy, cam);
        const b =
          p.orientacion === 'N'
            ? gridToScreen(p.gx + 1, p.gy, cam)
            : gridToScreen(p.gx, p.gy + 1, cam);
        return (
          <line
            key={p.id}
            x1={a.x}
            y1={a.y}
            x2={b.x}
            y2={b.y}
            stroke={paletaPorNivel(p.nivel).acento}
            strokeWidth={p.tipo === 'puerta' ? 4 : 6}
            strokeDasharray={p.tipo === 'ventana' ? '6 4' : undefined}
          />
        );
      })}
    </svg>
  );
}
