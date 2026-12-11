import { memo } from 'react';
import type { CeldaCoord, HerramientaActiva, TipoPieza } from '../datos/tipos';
import {
  WALL_H,
  gridToScreen,
  obtenerVerticesCelda,
  puntosPoligono,
  type AristaCoord,
  type CamaraIso,
} from '../dominio/isometria';
import type { ModoEdicionZona } from '../estado/tiposStore';
import { lerpPunto, subirPunto } from './paletasNivel';

interface Props {
  camara: CamaraIso;
  herramienta: HerramientaActiva;
  piezaActiva: TipoPieza;
  hoverCelda: CeldaCoord | null;
  hoverArista: AristaCoord | null;
  mostrarArista: boolean;
  esValidoHover: boolean;
  footprintCeldas: CeldaCoord[];
  modoEdicionZona?: ModoEdicionZona;
}

export const CapaPreview = memo(function CapaPreview({
  camara,
  herramienta,
  piezaActiva,
  hoverCelda,
  hoverArista,
  mostrarArista,
  esValidoHover,
  footprintCeldas,
  modoEdicionZona = null,
}: Props) {
  const esBorrar = herramienta === 'borrar' || modoEdicionZona === 'quitar';
  const esExpandirZona = modoEdicionZona === 'agregar';
  const usarRojo = esBorrar || (!esExpandirZona && !esValidoHover);
  const fillColor = usarRojo
    ? 'rgba(220, 38, 38, 0.28)'
    : esExpandirZona
    ? 'rgba(16, 185, 129, 0.28)'
    : 'rgba(245, 158, 11, 0.26)';
  const strokeColor = usarRojo ? '#EF4444' : esExpandirZona ? '#10B981' : '#F59E0B';

  if (mostrarArista && hoverArista) {
    const a = gridToScreen(hoverArista.gx, hoverArista.gy, camara);
    const b =
      hoverArista.orientacion === 'N'
        ? gridToScreen(hoverArista.gx + 1, hoverArista.gy, camara)
        : gridToScreen(hoverArista.gx, hoverArista.gy + 1, camara);
    const aTop = subirPunto(a, WALL_H);
    const bTop = subirPunto(b, WALL_H);

    const esPuerta = herramienta === 'colocar_pieza' && piezaActiva === 'puerta';
    const esVentana = herramienta === 'colocar_pieza' && piezaActiva === 'ventana';
    const dL = lerpPunto(a, b, 0.28);
    const dR = lerpPunto(a, b, 0.72);

    return (
      <g pointerEvents="none">
        <polygon
          points={puntosPoligono([a, b, bTop, aTop])}
          fill={fillColor}
          stroke={strokeColor}
          strokeWidth={1.8}
          strokeDasharray="4 2"
        />
        {esPuerta && (
          <polygon
            points={puntosPoligono([
              dL,
              dR,
              subirPunto(dR, WALL_H * 0.74),
              subirPunto(dL, WALL_H * 0.74),
            ])}
            fill="rgba(20, 22, 25, 0.45)"
            stroke={strokeColor}
            strokeWidth={1.3}
          />
        )}
        {esVentana && (
          <polygon
            points={puntosPoligono([
              subirPunto(dL, WALL_H * 0.34),
              subirPunto(dR, WALL_H * 0.34),
              subirPunto(dR, WALL_H * 0.76),
              subirPunto(dL, WALL_H * 0.76),
            ])}
            fill="rgba(20, 22, 25, 0.55)"
            stroke={strokeColor}
            strokeWidth={1.3}
          />
        )}
        <circle cx={a.x} cy={a.y} r={3.2} fill={strokeColor} />
        <circle cx={b.x} cy={b.y} r={3.2} fill={strokeColor} />
      </g>
    );
  }

  if (footprintCeldas.length > 0) {
    return (
      <g pointerEvents="none">
        {footprintCeldas.map((c) => (
          <polygon
            key={`fp:${c.gx}:${c.gy}`}
            points={puntosPoligono(obtenerVerticesCelda(c.gx, c.gy, camara))}
            fill={fillColor}
            stroke={strokeColor}
            strokeWidth={1.8}
          />
        ))}
      </g>
    );
  }

  if (!hoverCelda) return null;

  return (
    <g pointerEvents="none">
      <polygon
        points={puntosPoligono(obtenerVerticesCelda(hoverCelda.gx, hoverCelda.gy, camara))}
        fill={fillColor}
        stroke={strokeColor}
        strokeWidth={1.8}
      />
    </g>
  );
});
