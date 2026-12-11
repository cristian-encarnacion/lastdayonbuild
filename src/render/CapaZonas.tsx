import { memo } from 'react';
import { GRID_BASE_ROWS, type CeldaCoord, type ZonaBase } from '../datos/tipos';
import {
  gridToScreen,
  obtenerVerticesCelda,
  puntosPoligono,
  type CamaraIso,
} from '../dominio/isometria';
import { centroideZona } from '../dominio/zonas';

interface Props {
  camara: CamaraIso;
  zonas: ZonaBase[];
  borradorCeldas: CeldaCoord[];
  borradorColor: string;
  zonaSeleccionadaId: string | null;
  mostrarExpansion?: boolean;
}

function celdasAPath(celdas: CeldaCoord[], camara: CamaraIso): string {
  let d = '';
  for (let i = 0; i < celdas.length; i++) {
    const c = celdas[i];
    const [p0, p1, p2, p3] = obtenerVerticesCelda(c.gx, c.gy, camara);
    d += `M${p0.x.toFixed(1)} ${p0.y.toFixed(1)}L${p1.x.toFixed(1)} ${p1.y.toFixed(1)}L${p2.x.toFixed(1)} ${p2.y.toFixed(1)}L${p3.x.toFixed(1)} ${p3.y.toFixed(1)}Z`;
  }
  return d;
}

export const CapaZonas = memo(function CapaZonas({
  camara,
  zonas,
  borradorCeldas,
  borradorColor,
  zonaSeleccionadaId,
  mostrarExpansion = true,
}: Props) {
  const expRows = camara.rows - GRID_BASE_ROWS;
  const hayExpansion = mostrarExpansion && expRows > 0;
  const puntosExpansion = hayExpansion
    ? puntosPoligono([
        gridToScreen(0, 0, camara),
        gridToScreen(camara.cols, 0, camara),
        gridToScreen(camara.cols, expRows, camara),
        gridToScreen(0, expRows, camara),
      ])
    : null;

  const borradorPath =
    borradorCeldas.length > 0 ? celdasAPath(borradorCeldas, camara) : '';

  return (
    <g pointerEvents="none">
      {puntosExpansion && (
        <polygon
          points={puntosExpansion}
          fill="#0EA5E9"
          fillOpacity={0.1}
          stroke="#38BDF8"
          strokeOpacity={0.7}
          strokeWidth={1.5}
          strokeDasharray="6 4"
        />
      )}

      {zonas.map((z) => {
        if (z.celdas.length === 0) return null;
        const esSel = zonaSeleccionadaId === z.id;
        return (
          <path
            key={z.id}
            d={celdasAPath(z.celdas, camara)}
            fill={z.color}
            fillOpacity={esSel ? 0.34 : 0.2}
            stroke={esSel ? '#FBBF24' : z.color}
            strokeOpacity={0.85}
            strokeWidth={esSel ? 1.6 : 1}
          />
        );
      })}

      {borradorPath && (
        <path
          d={borradorPath}
          fill={borradorColor}
          fillOpacity={0.38}
          stroke="#FBBF24"
          strokeWidth={1.4}
        />
      )}
    </g>
  );
});

interface EtiquetasProps {
  camara: CamaraIso;
  zonas: ZonaBase[];
  visible: boolean;
  etiquetaExpansion?: string;
}

export const CapaEtiquetasZonas = memo(function CapaEtiquetasZonas({
  camara,
  zonas,
  visible,
  etiquetaExpansion,
}: EtiquetasProps) {
  if (!visible) return null;

  const expRows = camara.rows - GRID_BASE_ROWS;
  const hayExpansion = Boolean(etiquetaExpansion) && expRows > 0;
  const posExpansion = hayExpansion
    ? gridToScreen(camara.cols / 2, expRows / 2, camara)
    : null;
  const anchoExpansion = etiquetaExpansion ? Math.max(120, etiquetaExpansion.length * 6.8 + 26) : 0;

  return (
    <g pointerEvents="none">
      {posExpansion && etiquetaExpansion && (
        <g transform={`translate(${posExpansion.x}, ${posExpansion.y - 10})`}>
          <rect
            x={-anchoExpansion / 2}
            y={-12}
            width={anchoExpansion}
            height={24}
            rx={5}
            fill="#141619"
            fillOpacity={0.94}
            stroke="#38BDF8"
            strokeWidth={1.3}
          />
          <text
            textAnchor="middle"
            dominantBaseline="central"
            fill="#E0F2FE"
            fontSize={10.5}
            fontWeight={700}
            fontFamily="Plus Jakarta Sans, sans-serif"
          >
            {etiquetaExpansion}
          </text>
        </g>
      )}

      {zonas.map((z) => {
        if (!z.etiqueta || z.celdas.length === 0) return null;
        const centro = centroideZona(z.celdas);
        const posLabel = gridToScreen(centro.gx + 0.5, centro.gy + 0.5, camara);
        const ancho = Math.max(76, z.etiqueta.length * 8.2 + 22);

        return (
          <g key={`lbl:${z.id}`} transform={`translate(${posLabel.x}, ${posLabel.y - 18})`}>
            <rect
              x={-ancho / 2}
              y={-11}
              width={ancho}
              height={22}
              rx={5}
              fill="#141619"
              fillOpacity={0.94}
              stroke={z.color}
              strokeWidth={1.3}
            />
            <text
              textAnchor="middle"
              dominantBaseline="central"
              fill="#F1EFEA"
              fontSize={11}
              fontWeight={700}
              fontFamily="Plus Jakarta Sans, sans-serif"
            >
              {z.etiqueta}
            </text>
          </g>
        );
      })}
    </g>
  );
});
