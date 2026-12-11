import { useMemo } from 'react';
import { t } from '../datos/i18n';
import { calcularCostoTotalBase } from '../dominio/costos';
import { useBaseStore } from '../estado/useBaseStore';

interface Props {
  modo: 'costo_total' | 'especiales';
}

export function PanelCostosBase({ modo }: Props) {
  const idioma = useBaseStore((s) => s.idioma);
  const tr = t(idioma);
  const piezas = useBaseStore((s) => s.baseActiva.piezas);
  const objetos = useBaseStore((s) => s.baseActiva.objetos);
  const piezasCatalogo = useBaseStore((s) => s.piezasCatalogo);
  const objetosCatalogo = useBaseStore((s) => s.objetosCatalogo);
  const materiales = useBaseStore((s) => s.materiales);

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

  if (modo === 'especiales') {
    return (
      <div className="space-y-4">
        <div className="flex items-center justify-between text-xs text-[#9AA0A6]">
          <span>{tr.materialesEspeciales}</span>
          <span className="font-mono tabular-nums">{resumen.especiales.length}</span>
        </div>

        {resumen.especiales.length === 0 ? (
          <p className="text-xs leading-relaxed text-[#9AA0A6]">{tr.sinEspeciales}</p>
        ) : (
          <div className="divide-y divide-[#2E343D] rounded border border-amber-700/40 bg-[#141619]">
            {resumen.especiales.map((item) => (
              <div
                key={item.material.id}
                className="flex items-center justify-between px-3 py-2 text-xs"
              >
                <div className="flex items-center gap-2 min-w-0">
                  <span
                    className="h-2.5 w-2.5 shrink-0 rounded-sm"
                    style={{ backgroundColor: item.material.color }}
                  />
                  <span className="text-[#F1EFEA] truncate">
                    {idioma === 'es' ? item.material.nombre : item.material.nombreEn}
                  </span>
                </div>
                <span className="font-mono font-semibold text-amber-300 tabular-nums">
                  {item.cantidad.toLocaleString()}
                </span>
              </div>
            ))}
          </div>
        )}

        {resumen.tienePendientes && (
          <p className="text-[11px] leading-relaxed text-amber-400">{tr.pendienteNota}</p>
        )}
      </div>
    );
  }

  const hayCostos = resumen.basicos.length > 0 || resumen.especiales.length > 0;

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between rounded border border-[#2E343D] bg-[#141619] px-3 py-2 text-xs">
        <span className="text-[#9AA0A6]">{tr.costoTotalBase}</span>
        <span className="font-mono text-[#F1EFEA] tabular-nums">
          {piezas.length} {tr.piezas} · {objetos.length} {tr.objetosCount}
        </span>
      </div>

      {!hayCostos ? (
        <p className="text-xs leading-relaxed text-[#9AA0A6]">{tr.sinCostoCalculado}</p>
      ) : (
        <>
          {resumen.basicos.length > 0 && (
            <div className="space-y-1.5">
              <div className="text-xs font-medium text-[#9AA0A6]">{tr.materialesBasicos}</div>
              <div className="divide-y divide-[#2E343D] rounded border border-[#2E343D] bg-[#141619]">
                {resumen.basicos.map((item) => (
                  <div
                    key={item.material.id}
                    className="flex items-center justify-between px-3 py-1.5 text-xs"
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <span
                        className="h-2.5 w-2.5 shrink-0 rounded-sm"
                        style={{ backgroundColor: item.material.color }}
                      />
                      <span className="text-[#F1EFEA] truncate">
                        {idioma === 'es' ? item.material.nombre : item.material.nombreEn}
                      </span>
                    </div>
                    <span className="font-mono font-semibold text-[#F1EFEA] tabular-nums">
                      {item.cantidad.toLocaleString()}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {resumen.especiales.length > 0 && (
            <div className="space-y-1.5">
              <div className="text-xs font-medium text-amber-400">
                {tr.materialesEspeciales}
              </div>
              <div className="divide-y divide-[#2E343D] rounded border border-amber-700/40 bg-[#141619]">
                {resumen.especiales.map((item) => (
                  <div
                    key={item.material.id}
                    className="flex items-center justify-between px-3 py-1.5 text-xs"
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <span
                        className="h-2.5 w-2.5 shrink-0 rounded-sm"
                        style={{ backgroundColor: item.material.color }}
                      />
                      <span className="text-[#F1EFEA] truncate">
                        {idioma === 'es' ? item.material.nombre : item.material.nombreEn}
                      </span>
                    </div>
                    <span className="font-mono font-semibold text-amber-300 tabular-nums">
                      {item.cantidad.toLocaleString()}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </>
      )}

      {resumen.tienePendientes && (
        <p className="text-[11px] leading-relaxed text-amber-400">{tr.pendienteNota}</p>
      )}
    </div>
  );
}
