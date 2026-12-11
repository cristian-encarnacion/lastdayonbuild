import { ArrowUpCircle, RotateCw, Trash2 } from 'lucide-react';
import { t } from '../datos/i18n';
import { GRID_COLS_DEFAULT, GRID_ROWS_DEFAULT, type ObjetoColocado } from '../datos/tipos';
import { calcularCostoObjeto, ordenarYClasificarMateriales } from '../dominio/costos';
import { validarMejoraObjeto } from '../dominio/validaciones';
import { useBaseStore } from '../estado/useBaseStore';

interface Props {
  objetoSel: ObjetoColocado;
}

export function PanelPropiedadObjeto({ objetoSel }: Props) {
  const idioma = useBaseStore((s) => s.idioma);
  const tr = t(idioma);
  const base = useBaseStore((s) => s.baseActiva);
  const objetosCatalogo = useBaseStore((s) => s.objetosCatalogo);
  const materiales = useBaseStore((s) => s.materiales);
  const rotarObjeto = useBaseStore((s) => s.rotarObjeto);
  const mejorarObjeto = useBaseStore((s) => s.mejorarObjeto);
  const eliminarPorId = useBaseStore((s) => s.eliminarPorId);

  const def = objetosCatalogo.find((o) => o.id === objetoSel.objetoId);
  if (!def) return null;

  const { mapa, tienePendientes } = calcularCostoObjeto(def.id, objetosCatalogo);
  const resumen = ordenarYClasificarMateriales(mapa, materiales, tienePendientes);
  const listaMats = [...resumen.basicos, ...resumen.especiales];
  const rot = objetoSel.rotacion ?? 0;
  const ancho = rot === 90 ? def.tamano.alto : def.tamano.ancho;
  const alto = rot === 90 ? def.tamano.ancho : def.tamano.alto;

  const cols = base.gridCols ?? GRID_COLS_DEFAULT;
  const rows = base.gridRows ?? GRID_ROWS_DEFAULT;
  const { siguienteDef, validacion } = def.mejoraSiguienteId
    ? validarMejoraObjeto(objetoSel, cols, rows, base.piezas, base.objetos, objetosCatalogo)
    : { siguienteDef: undefined, validacion: { valido: false } };

  const motivoBloqueo =
    validacion.motivo === 'piso_minimo'
      ? `${tr.errorPisoMin} ${validacion.nivelRequerido}`
      : validacion.motivo === 'pared_minima'
      ? `${tr.errorParedMin} ${validacion.nivelRequerido}`
      : null;

  return (
    <div className="space-y-4">
      <div className="flex items-start justify-between gap-2">
        <div>
          <h3 className="text-sm font-semibold text-[#F1EFEA]">
            {idioma === 'es' ? def.nombre : def.nombreEn}
          </h3>
          <p className="font-mono text-xs text-[#9AA0A6] tabular-nums">
            X:{objetoSel.gx} Y:{objetoSel.gy} · {ancho}×{alto}
            {def.capacidad
              ? ` · ${idioma === 'es' ? def.capacidad : (def.capacidadEn ?? def.capacidad)}`
              : ''}
          </p>
        </div>
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => rotarObjeto(objetoSel.id)}
            className="rounded p-1.5 text-[#9AA0A6] hover:bg-[#252A31] hover:text-[#F1EFEA]"
            title={tr.rotar}
          >
            <RotateCw className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => eliminarPorId('objeto', objetoSel.id)}
            className="rounded p-1.5 text-[#9AA0A6] hover:bg-red-950/50 hover:text-red-400"
            title={tr.borrar}
          >
            <Trash2 className="h-4 w-4" />
          </button>
        </div>
      </div>

      {siguienteDef && (
        <div className="space-y-1.5">
          <button
            type="button"
            disabled={!validacion.valido}
            onClick={() => mejorarObjeto(objetoSel.id)}
            className="flex w-full items-center justify-center gap-1.5 rounded border border-amber-500/70 bg-amber-600/20 px-3 py-1.5 text-xs font-semibold text-amber-300 hover:bg-amber-600/30 disabled:border-[#2E343D] disabled:bg-[#141619] disabled:text-[#6B7280] disabled:cursor-not-allowed transition-colors"
          >
            <ArrowUpCircle className="h-3.5 w-3.5" />
            <span>
              {tr.mejorarObjetoBtn}{' '}
              {idioma === 'es' ? siguienteDef.nombre : siguienteDef.nombreEn}
            </span>
          </button>
          {motivoBloqueo && (
            <p className="text-[11px] text-red-400">{motivoBloqueo}</p>
          )}
        </div>
      )}

      <div className="rounded border border-[#2E343D] bg-[#141619] p-3 text-xs space-y-1">
        <div className="font-medium text-[#9AA0A6]">{tr.requisitosMinimos}</div>
        <div className="flex justify-between text-[#F1EFEA]">
          <span>{tr.pisoMin}</span>
          <span className="font-mono tabular-nums">
            {def.nivelMinimo.pisoMinimo > 0 ? `Nv. ${def.nivelMinimo.pisoMinimo}` : tr.sinRequisito}
          </span>
        </div>
        <div className="flex justify-between text-[#F1EFEA]">
          <span>{tr.paredMin}</span>
          <span className="font-mono tabular-nums">
            {def.nivelMinimo.paredMinimo > 0 ? `Nv. ${def.nivelMinimo.paredMinimo}` : tr.sinRequisito}
          </span>
        </div>
      </div>

      <div>
        <div className="mb-2 text-xs font-medium text-[#9AA0A6]">{tr.costoObjeto}</div>
        {listaMats.length > 0 ? (
          <div className="divide-y divide-[#2E343D] rounded border border-[#2E343D] bg-[#141619]">
            {listaMats.map((item) => (
              <div key={item.material.id} className="flex items-center justify-between px-3 py-1.5 text-xs">
                <div className="flex items-center gap-2 min-w-0">
                  <span className="h-2.5 w-2.5 shrink-0 rounded-sm" style={{ backgroundColor: item.material.color }} />
                  <span className="text-[#F1EFEA] truncate">
                    {idioma === 'es' ? item.material.nombre : item.material.nombreEn}
                  </span>
                </div>
                <span className="font-mono font-semibold text-[#F1EFEA] tabular-nums">{item.cantidad}</span>
              </div>
            ))}
          </div>
        ) : def.esAlmacenEspecial ? (
          <p className="text-xs text-[#9AA0A6]">{tr.almacenEspecialNota}</p>
        ) : (
          <p className="text-xs text-[#9AA0A6]">{tr.pendienteNota}</p>
        )}
      </div>
    </div>
  );
}
