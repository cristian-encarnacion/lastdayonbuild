import { useMemo } from 'react';
import { t } from '../datos/i18n';
import {
  GRID_BASE_ROWS,
  GRID_COLS_DEFAULT,
  GRID_ROWS_DEFAULT,
  PICKUP_OBSTACLE,
} from '../datos/tipos';
import { calcularCostoTotalBase } from '../dominio/costos';
import { useBaseStore } from '../estado/useBaseStore';

export function BarraCostos() {
  const idioma = useBaseStore((s) => s.idioma);
  const tr = t(idioma);
  const baseActiva = useBaseStore((s) => s.baseActiva);
  const piezas = baseActiva.piezas;
  const objetos = baseActiva.objetos;
  const piezasCatalogo = useBaseStore((s) => s.piezasCatalogo);
  const objetosCatalogo = useBaseStore((s) => s.objetosCatalogo);
  const materiales = useBaseStore((s) => s.materiales);
  const setTabDerecho = useBaseStore((s) => s.setTabDerecho);

  const cols = baseActiva.gridCols ?? GRID_COLS_DEFAULT;
  const rows = baseActiva.gridRows ?? GRID_ROWS_DEFAULT;
  const overlapW = Math.max(
    0,
    Math.min(cols, PICKUP_OBSTACLE.gx + PICKUP_OBSTACLE.ancho) - Math.max(0, PICKUP_OBSTACLE.gx)
  );
  const overlapH = Math.max(
    0,
    Math.min(rows, PICKUP_OBSTACLE.gy + PICKUP_OBSTACLE.alto) - Math.max(0, PICKUP_OBSTACLE.gy)
  );
  const edificables = cols * rows - overlapW * overlapH;

  const resumen = useMemo(
    () =>
      calcularCostoTotalBase(
        piezas,
        objetos,
        piezasCatalogo,
        objetosCatalogo,
        materiales
      ),
    [piezas, objetos, piezasCatalogo, objetosCatalogo, materiales]
  );

  const totalBasicos = resumen.basicos.reduce((acc, item) => acc + item.cantidad, 0);
  const totalEspeciales = resumen.especiales.reduce((acc, item) => acc + item.cantidad, 0);

  return (
    <footer className="flex h-10 shrink-0 items-center justify-between border-t border-[#2E343D] bg-[#1C1F24] px-4 text-xs">
      <div className="flex items-center gap-4">
        <span className="font-mono text-[#9AA0A6] tabular-nums">
          {piezas.length} {tr.piezas} · {objetos.length} {tr.objetosCount}
        </span>
        <span className="hidden sm:inline font-mono text-[11px] text-[#6B7280] tabular-nums">
          {rows > GRID_BASE_ROWS
            ? `${cols}×${GRID_BASE_ROWS} + ${rows - GRID_BASE_ROWS}`
            : `${cols}×${rows}`}{' '}
          ({edificables} {idioma === 'es' ? 'edificables' : 'buildable'})
        </span>
      </div>

      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => setTabDerecho('costo_total')}
          className="inline-flex items-center gap-1.5 rounded border border-[#2E343D] bg-[#141619] px-2.5 py-1 text-[#D4D1CA] hover:border-amber-500 hover:text-[#F1EFEA] transition-colors"
        >
          <span>{tr.materialesBasicos}:</span>
          <span className="font-mono font-semibold text-[#F1EFEA] tabular-nums">
            {totalBasicos.toLocaleString()}
          </span>
        </button>

        <button
          type="button"
          onClick={() => setTabDerecho('especiales')}
          className="inline-flex items-center gap-1.5 rounded border border-[#2E343D] bg-[#141619] px-2.5 py-1 text-amber-400 hover:border-amber-500 transition-colors"
        >
          <span>{tr.materialesEspeciales}:</span>
          <span className="font-mono font-semibold text-amber-300 tabular-nums">
            {totalEspeciales.toLocaleString()}
          </span>
        </button>
      </div>
    </footer>
  );
}
