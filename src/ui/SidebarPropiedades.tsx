import { ArrowLeft, MinusSquare, PlusSquare, Trash2 } from 'lucide-react';
import { t } from '../datos/i18n';
import {
  calcularCostoAcumuladoPieza,
  ordenarYClasificarMateriales,
} from '../dominio/costos';
import { obtenerNivelMinimoPermitidoPieza } from '../dominio/validaciones';
import { COLORES_ZONA } from '../dominio/zonas';
import { useBaseStore } from '../estado/useBaseStore';
import { PanelCostosBase } from './PanelCostosBase';
import { PanelPropiedadObjeto } from './PanelPropiedadObjeto';
import { SidebarMejoraMasiva } from './SidebarMejoraMasiva';

export function SidebarPropiedades() {
  const idioma = useBaseStore((s) => s.idioma);
  const tr = t(idioma);
  const tabDerecho = useBaseStore((s) => s.tabDerecho);
  const setTabDerecho = useBaseStore((s) => s.setTabDerecho);
  const seleccion = useBaseStore((s) => s.seleccion);
  const setSeleccion = useBaseStore((s) => s.setSeleccion);
  const modoEdicionZona = useBaseStore((s) => s.modoEdicionZona);
  const setModoEdicionZona = useBaseStore((s) => s.setModoEdicionZona);
  const base = useBaseStore((s) => s.baseActiva);
  const piezasCatalogo = useBaseStore((s) => s.piezasCatalogo);
  const objetosCatalogo = useBaseStore((s) => s.objetosCatalogo);
  const materiales = useBaseStore((s) => s.materiales);
  const cambiarNivelPieza = useBaseStore((s) => s.cambiarNivelPieza);
  const eliminarPorId = useBaseStore((s) => s.eliminarPorId);
  const actualizarZona = useBaseStore((s) => s.actualizarZona);

  const piezaSel =
    seleccion?.tipo === 'pieza' ? base.piezas.find((p) => p.id === seleccion.id) : undefined;
  const objetoSel =
    seleccion?.tipo === 'objeto' ? base.objetos.find((o) => o.id === seleccion.id) : undefined;
  const zonaSel =
    seleccion?.tipo === 'zona' ? base.zonas.find((z) => z.id === seleccion.id) : undefined;

  const tabs = [
    { id: 'propiedades' as const, label: tr.tabPropiedades },
    { id: 'costo_total' as const, label: tr.tabCostoTotal },
    { id: 'especiales' as const, label: tr.tabEspeciales },
  ];

  return (
    <aside className="flex w-[376px] shrink-0 flex-col border-l border-[#2E343D] bg-[#1C1F24]">
      <div className="flex items-center gap-1 border-b border-[#2E343D] bg-[#181B20] px-2 pt-2">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setTabDerecho(tab.id)}
            className={`rounded-t border-b-2 px-2.5 py-1.5 text-[11px] font-semibold whitespace-nowrap transition-colors ${
              tabDerecho === tab.id
                ? 'border-amber-500 bg-[#1C1F24] text-[#F1EFEA]'
                : 'border-transparent text-[#9AA0A6] hover:text-[#F1EFEA]'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-5">
        {tabDerecho !== 'propiedades' ? (
          <PanelCostosBase modo={tabDerecho} />
        ) : (
          <>
            {!piezaSel && !objetoSel && !zonaSel && (
              <>
                <p className="text-xs leading-relaxed text-[#9AA0A6]">{tr.seleccionVacia}</p>
                {base.zonas.length > 0 && (
                  <div className="space-y-2 border-t border-[#2E343D] pt-4">
                    <h3 className="text-xs font-semibold text-[#F1EFEA]">{tr.zonasTitulo}</h3>
                    <div className="space-y-1.5">
                      {base.zonas.map((z) => (
                        <button
                          key={z.id}
                          type="button"
                          onClick={() => {
                            setSeleccion({ tipo: 'zona', id: z.id });
                            setModoEdicionZona('agregar');
                          }}
                          className="flex w-full items-center justify-between rounded border border-[#2E343D] bg-[#141619] px-2.5 py-1.5 text-xs hover:border-amber-500 transition-colors"
                        >
                          <span className="flex items-center gap-2 min-w-0">
                            <span className="h-2.5 w-2.5 rounded-sm shrink-0" style={{ backgroundColor: z.color }} />
                            <span className="text-[#F1EFEA] truncate">{z.etiqueta}</span>
                          </span>
                          <span className="font-mono text-[11px] text-[#9AA0A6] tabular-nums">
                            {z.celdas.length}
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </>
            )}

            {piezaSel && (() => {
              const def = piezasCatalogo.find((p) => p.tipo === piezaSel.tipo);
              const lvlDef = def?.niveles.find((n) => n.nivel === piezaSel.nivel);
              const { mapa, tienePendientes } = calcularCostoAcumuladoPieza(piezaSel.tipo, piezaSel.nivel, piezasCatalogo);
              const resumen = ordenarYClasificarMateriales(mapa, materiales, tienePendientes);
              const listaMats = [...resumen.basicos, ...resumen.especiales];

              const { nivelMinimo, objetosBloqueantes } = obtenerNivelMinimoPermitidoPieza(
                piezaSel,
                base.piezas,
                base.objetos,
                objetosCatalogo
              );

              return (
                <div className="space-y-4">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h3 className="text-sm font-semibold text-[#F1EFEA]">
                        {idioma === 'es' ? lvlDef?.nombreMaterial : lvlDef?.nombreMaterialEn}
                      </h3>
                      <p className="font-mono text-xs text-[#9AA0A6] tabular-nums">
                        X:{piezaSel.gx} Y:{piezaSel.gy}{piezaSel.orientacion ? ` · ${piezaSel.orientacion}` : ''}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => eliminarPorId('pieza', piezaSel.id)}
                      className="rounded p-1.5 text-[#9AA0A6] hover:bg-red-950/50 hover:text-red-400"
                      title={tr.borrar}
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>

                  <div>
                    <div className="mb-1.5 text-xs text-[#9AA0A6]">{tr.nivelActual}</div>
                    <div className="grid grid-cols-5 gap-1">
                      {[1, 2, 3, 4, 5].map((nv) => {
                        const bloqueado = nv < nivelMinimo;
                        return (
                          <button
                            key={nv}
                            type="button"
                            disabled={bloqueado}
                            onClick={() => cambiarNivelPieza(piezaSel.id, nv)}
                            title={
                              bloqueado
                                ? `${tr.errorBajarNivelPieza} ${nivelMinimo}`
                                : undefined
                            }
                            className={`rounded py-1.5 font-mono text-xs font-semibold tabular-nums transition-colors ${
                              piezaSel.nivel === nv
                                ? 'bg-amber-600 text-white'
                                : bloqueado
                                ? 'border border-[#252A31] bg-[#141619] text-[#4E5661] opacity-45 cursor-not-allowed'
                                : 'border border-[#2E343D] bg-[#141619] text-[#9AA0A6] hover:text-[#F1EFEA]'
                            }`}
                          >
                            {nv}
                          </button>
                        );
                      })}
                    </div>
                    {nivelMinimo > 1 && objetosBloqueantes.length > 0 && (
                      <p className="mt-2 rounded border border-amber-800/50 bg-amber-950/30 px-2.5 py-1.5 text-[11px] leading-snug text-amber-300">
                        {tr.errorBajarNivelPieza} {nivelMinimo} ({tr.elementosEncimaLabel}:{' '}
                        {objetosBloqueantes
                          .map((d) => (idioma === 'es' ? d.nombre : d.nombreEn))
                          .join(', ')}
                        ).
                      </p>
                    )}
                  </div>

                  <div>
                    <div className="mb-2 text-xs font-medium text-[#9AA0A6]">{tr.costoAcumulado}</div>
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
                  </div>
                </div>
              );
            })()}

            {objetoSel && <PanelPropiedadObjeto objetoSel={objetoSel} />}

            {zonaSel && (
              <div className="space-y-4">
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <button
                      type="button"
                      onClick={() => {
                        setModoEdicionZona(null);
                        setSeleccion(null);
                      }}
                      className="mb-1 inline-flex items-center gap-1 text-[11px] text-[#9AA0A6] hover:text-[#F1EFEA] transition-colors"
                    >
                      <ArrowLeft className="h-3 w-3" />
                      <span>{tr.volverAZonas}</span>
                    </button>
                    <h3 className="text-sm font-semibold text-[#F1EFEA] truncate">{zonaSel.etiqueta}</h3>
                    <p className="font-mono text-xs text-[#9AA0A6] tabular-nums">
                      {zonaSel.celdas.length} {tr.zonaCeldas}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => eliminarPorId('zona', zonaSel.id)}
                    className="rounded p-1.5 text-[#9AA0A6] hover:bg-red-950/50 hover:text-red-400"
                    title={tr.borrar}
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>

                <div className="rounded-md border border-[#2E343D] bg-[#141619] p-2.5 space-y-2">
                  <div className="text-xs font-medium text-[#D4D1CA]">{tr.zonaEditarCeldas}</div>
                  <div className="grid grid-cols-2 gap-1.5">
                    <button
                      type="button"
                      onClick={() =>
                        setModoEdicionZona(modoEdicionZona === 'agregar' ? null : 'agregar')
                      }
                      className={`inline-flex items-center justify-center gap-1.5 rounded border px-2.5 py-1.5 text-xs font-semibold transition-colors ${
                        modoEdicionZona === 'agregar'
                          ? 'border-emerald-500 bg-emerald-600/20 text-emerald-300'
                          : 'border-[#2E343D] bg-[#1C1F24] text-[#9AA0A6] hover:text-[#F1EFEA]'
                      }`}
                    >
                      <PlusSquare className="h-3.5 w-3.5" />
                      <span>{tr.zonaExpandir}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setModoEdicionZona(modoEdicionZona === 'quitar' ? null : 'quitar')
                      }
                      className={`inline-flex items-center justify-center gap-1.5 rounded border px-2.5 py-1.5 text-xs font-semibold transition-colors ${
                        modoEdicionZona === 'quitar'
                          ? 'border-red-500 bg-red-600/20 text-red-300'
                          : 'border-[#2E343D] bg-[#1C1F24] text-[#9AA0A6] hover:text-[#F1EFEA]'
                      }`}
                    >
                      <MinusSquare className="h-3.5 w-3.5" />
                      <span>{tr.zonaQuitarCeldas}</span>
                    </button>
                  </div>
                  {modoEdicionZona && (
                    <p className="text-[11px] leading-snug text-[#9AA0A6]">
                      {modoEdicionZona === 'agregar'
                        ? tr.zonaEdicionHintAgregar
                        : tr.zonaEdicionHintQuitar}
                    </p>
                  )}
                </div>

                <div>
                  <label className="mb-1 block text-xs text-[#9AA0A6]">{tr.zonaEtiqueta}</label>
                  <input
                    type="text"
                    value={zonaSel.etiqueta}
                    onChange={(e) => actualizarZona(zonaSel.id, e.target.value, zonaSel.color)}
                    className="w-full rounded border border-[#2E343D] bg-[#141619] px-2.5 py-1.5 text-xs text-[#F1EFEA] focus:border-amber-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-xs text-[#9AA0A6]">{tr.zonaColor}</label>
                  <div className="flex items-center gap-2">
                    {COLORES_ZONA.map((col) => (
                      <button
                        key={col.id}
                        type="button"
                        onClick={() => actualizarZona(zonaSel.id, zonaSel.etiqueta, col.hex)}
                        className={`h-6 w-6 rounded border ${
                          zonaSel.color === col.hex ? 'border-white scale-110' : 'border-transparent opacity-75'
                        }`}
                        style={{ backgroundColor: col.hex }}
                      />
                    ))}
                  </div>
                </div>
              </div>
            )}
          </>
        )}
      </div>

      <SidebarMejoraMasiva />
    </aside>
  );
}
