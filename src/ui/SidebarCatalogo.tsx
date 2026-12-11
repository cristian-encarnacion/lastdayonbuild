import { DoorOpen, Grid, Layers, Package, Search, ShieldAlert, Square, X } from 'lucide-react';
import { memo, useMemo, useState } from 'react';
import { t } from '../datos/i18n';
import type { TipoPieza } from '../datos/tipos';
import type { EstadoLimiteObjeto } from '../dominio/validaciones';
import { useBaseStore } from '../estado/useBaseStore';
import { paletaPorNivel } from '../render/paletasNivel';

const ICONOS_PIEZA: Record<TipoPieza, typeof Grid> = {
  suelo: Grid,
  pared: Square,
  puerta: DoorOpen,
  ventana: Layers,
};

function normalizarTexto(s: string): string {
  return s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}

export const SidebarCatalogo = memo(function SidebarCatalogo() {
  const [tab, setTab] = useState<'edificios' | 'objetos'>('edificios');
  const [categoriaActiva, setCategoriaActiva] = useState<
    'todas' | 'especial' | 'adornos' | 'muebles' | 'bancos_trabajo'
  >('todas');
  const [busqueda, setBusqueda] = useState('');
  const idioma = useBaseStore((s) => s.idioma);
  const tr = t(idioma);

  const piezasCatalogo = useBaseStore((s) => s.piezasCatalogo);
  const objetosCatalogo = useBaseStore((s) => s.objetosCatalogo);
  const objetosColocados = useBaseStore((s) => s.baseActiva.objetos);
  const herramienta = useBaseStore((s) => s.herramienta);
  const piezaActiva = useBaseStore((s) => s.piezaActiva);
  const objetoActivoId = useBaseStore((s) => s.objetoActivoId);
  const nivelColocacion = useBaseStore((s) => s.nivelColocacion);
  const setPiezaActiva = useBaseStore((s) => s.setPiezaActiva);
  const setObjetoActivoId = useBaseStore((s) => s.setObjetoActivoId);

  const categorias = useMemo(
    () =>
      [
        { id: 'especial', titulo: tr.catEspecial },
        { id: 'adornos', titulo: tr.catAdornos },
        { id: 'muebles', titulo: tr.catMuebles },
        { id: 'bancos_trabajo', titulo: tr.catBancosTrabajo },
      ] as const,
    [tr.catAdornos, tr.catBancosTrabajo, tr.catEspecial, tr.catMuebles]
  );

  const conteosPorCategoria = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const o of objetosCatalogo) {
      counts[o.categoria] = (counts[o.categoria] ?? 0) + 1;
    }
    return counts;
  }, [objetosCatalogo]);

  const limitesPorId = useMemo(() => {
    const porObjeto = new Map<string, number>();
    const porGrupo = new Map<string, number>();
    const grupoDeObjeto = new Map<string, string>();
    for (const def of objetosCatalogo) {
      if (def.grupoLimite) grupoDeObjeto.set(def.id, def.grupoLimite);
    }
    for (const col of objetosColocados) {
      porObjeto.set(col.objetoId, (porObjeto.get(col.objetoId) ?? 0) + 1);
      const grupo = grupoDeObjeto.get(col.objetoId);
      if (grupo) porGrupo.set(grupo, (porGrupo.get(grupo) ?? 0) + 1);
    }
    const res = new Map<string, EstadoLimiteObjeto>();
    for (const def of objetosCatalogo) {
      if (def.grupoLimite && def.limiteGrupo != null) {
        const actual = porGrupo.get(def.grupoLimite) ?? 0;
        res.set(def.id, {
          actual,
          maximo: def.limiteGrupo,
          alcanzado: actual >= def.limiteGrupo,
        });
      } else if (def.limitePorBase != null) {
        const actual = porObjeto.get(def.id) ?? 0;
        res.set(def.id, {
          actual,
          maximo: def.limitePorBase,
          alcanzado: actual >= def.limitePorBase,
        });
      } else {
        res.set(def.id, {
          actual: porObjeto.get(def.id) ?? 0,
          maximo: null,
          alcanzado: false,
        });
      }
    }
    return res;
  }, [objetosCatalogo, objetosColocados]);

  const pal = paletaPorNivel(nivelColocacion);
  const q = normalizarTexto(busqueda.trim());
  const objetosFiltrados = useMemo(() => {
    return objetosCatalogo.filter((o) => {
      if (categoriaActiva !== 'todas' && o.categoria !== categoriaActiva) return false;
      if (!q) return true;
      const catTitulo = categorias.find((c) => c.id === o.categoria)?.titulo ?? '';
      return (
        normalizarTexto(o.nombre).includes(q) ||
        normalizarTexto(o.nombreEn).includes(q) ||
        normalizarTexto(catTitulo).includes(q)
      );
    });
  }, [objetosCatalogo, categoriaActiva, q, categorias]);

  return (
    <aside className="flex w-64 shrink-0 flex-col border-r border-[#2E343D] bg-[#1C1F24]">
      <div className="grid grid-cols-2 border-b border-[#2E343D] p-1.5 gap-1 bg-[#181B20]">
        <button
          type="button"
          onClick={() => setTab('edificios')}
          className={`rounded py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
            tab === 'edificios'
              ? 'bg-[#252A31] text-[#F1EFEA]'
              : 'text-[#9AA0A6] hover:text-[#F1EFEA]'
          }`}
        >
          {tr.edificios}
        </button>
        <button
          type="button"
          onClick={() => setTab('objetos')}
          className={`rounded py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
            tab === 'objetos'
              ? 'bg-[#252A31] text-[#F1EFEA]'
              : 'text-[#9AA0A6] hover:text-[#F1EFEA]'
          }`}
        >
          {tr.objetos}
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-3 space-y-4">
        {tab === 'edificios' && (
          <div>
            <p className="mb-2 text-xs font-medium text-[#9AA0A6]">{tr.cimientos}</p>
            <div className="space-y-1.5">
              {piezasCatalogo.map((pieza) => {
                const Icon = ICONOS_PIEZA[pieza.tipo];
                const activa =
                  herramienta === 'colocar_pieza' && piezaActiva === pieza.tipo;
                const nivelInfo = pieza.niveles.find((n) => n.nivel === nivelColocacion);
                const nombre = idioma === 'es' ? pieza.nombre : pieza.nombreEn;
                const nombreMat =
                  idioma === 'es'
                    ? nivelInfo?.nombreMaterial
                    : nivelInfo?.nombreMaterialEn;

                return (
                  <button
                    key={pieza.id}
                    type="button"
                    onClick={() => setPiezaActiva(pieza.tipo)}
                    className={`flex w-full items-center gap-3 rounded-md border px-3 py-2.5 text-left transition-colors ${
                      activa
                        ? 'border-amber-500 bg-[#252A31]'
                        : 'border-[#2E343D] bg-[#181B20] hover:border-[#424A56]'
                    }`}
                  >
                    <div
                      className="flex h-8 w-8 shrink-0 items-center justify-center rounded border border-black/30"
                      style={{ backgroundColor: pal.cara }}
                    >
                      <Icon className="h-4 w-4 text-[#F1EFEA]" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="text-sm font-semibold text-[#F1EFEA] truncate">
                        {nombre}
                      </div>
                      <div className="text-xs text-[#9AA0A6] truncate">
                        {nombreMat}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {tab === 'objetos' && (
          <div className="space-y-3">
            <div className="relative">
              <Search className="pointer-events-none absolute top-1/2 left-2.5 h-3.5 w-3.5 -translate-y-1/2 text-[#9AA0A6]" />
              <input
                type="text"
                value={busqueda}
                onChange={(e) => setBusqueda(e.target.value)}
                placeholder={tr.buscarObjeto}
                className="w-full rounded border border-[#2E343D] bg-[#141619] py-1.5 pr-7 pl-8 text-xs text-[#F1EFEA] placeholder:text-[#6B7280] focus:border-amber-500 focus:outline-none"
              />
              {busqueda && (
                <button
                  type="button"
                  onClick={() => setBusqueda('')}
                  className="absolute top-1/2 right-2 -translate-y-1/2 text-[#9AA0A6] hover:text-[#F1EFEA]"
                  aria-label="Clear search"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>

            <div className="grid grid-cols-2 gap-1">
              <button
                type="button"
                onClick={() => setCategoriaActiva('todas')}
                className={`col-span-2 rounded border px-2 py-1 text-[11px] font-semibold transition-colors ${
                  categoriaActiva === 'todas'
                    ? 'border-amber-500 bg-amber-600/20 text-amber-300'
                    : 'border-[#2E343D] bg-[#141619] text-[#9AA0A6] hover:text-[#F1EFEA]'
                }`}
              >
                {tr.catTodas} ({objetosCatalogo.length})
              </button>
              {categorias.map((cat) => {
                const count = conteosPorCategoria[cat.id] ?? 0;
                const activa = categoriaActiva === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setCategoriaActiva(cat.id)}
                    className={`rounded border px-2 py-1 text-left text-[11px] font-medium transition-colors truncate ${
                      activa
                        ? 'border-amber-500 bg-amber-600/20 text-amber-300'
                        : 'border-[#2E343D] bg-[#141619] text-[#9AA0A6] hover:text-[#F1EFEA]'
                    }`}
                    title={cat.titulo}
                  >
                    {cat.titulo} ({count})
                  </button>
                );
              })}
            </div>

            {objetosFiltrados.length === 0 ? (
              <p className="py-4 text-center text-xs text-[#9AA0A6]">
                {tr.sinResultadosObjeto}
              </p>
            ) : (
              categorias.map((cat) => {
                const items = objetosFiltrados.filter((o) => o.categoria === cat.id);
                if (items.length === 0) return null;
                return (
                  <div key={cat.id}>
                    <p className="mb-2 text-xs font-medium text-[#9AA0A6]">{cat.titulo}</p>
                    <div className="space-y-1.5">
                      {items.map((obj) => {
                        const lim = limitesPorId.get(obj.id) ?? {
                          actual: 0,
                          maximo: null,
                          alcanzado: false,
                        };
                        const activo =
                          herramienta === 'colocar_objeto' && objetoActivoId === obj.id;
                        const nombre = idioma === 'es' ? obj.nombre : obj.nombreEn;
                        const multiCelda = obj.tamano.ancho > 1 || obj.tamano.alto > 1;

                        return (
                          <button
                            key={obj.id}
                            type="button"
                            disabled={lim.alcanzado}
                            onClick={() => setObjetoActivoId(obj.id)}
                            className={`flex w-full items-start gap-2.5 rounded-md border px-2.5 py-2 text-left transition-colors ${
                              lim.alcanzado
                                ? 'border-[#252A31] bg-[#141619] opacity-50 cursor-not-allowed'
                                : activo
                                ? 'border-amber-500 bg-[#252A31]'
                                : 'border-[#2E343D] bg-[#181B20] hover:border-[#424A56]'
                            }`}
                          >
                            <Package className="mt-0.5 h-4 w-4 shrink-0 text-amber-500" />
                            <div className="min-w-0 flex-1">
                              <div className="flex items-center justify-between gap-2">
                                <span className="text-xs font-semibold text-[#F1EFEA] truncate">
                                  {nombre}
                                </span>
                                {lim.maximo !== null && (
                                  <span
                                    className={`font-mono text-[11px] tabular-nums shrink-0 ${
                                      lim.alcanzado ? 'text-red-400' : 'text-[#9AA0A6]'
                                    }`}
                                  >
                                    {lim.actual}/{lim.maximo}
                                  </span>
                                )}
                              </div>
                              <div className="mt-0.5 flex flex-wrap items-center gap-1.5 text-[11px] text-[#9AA0A6]">
                                <span>
                                  {obj.ubicacion === 'tierra'
                                    ? tr.tierraLabel
                                    : obj.nivelMinimo.pisoMinimo > 0
                                    ? `${tr.sueloNvShort}${obj.nivelMinimo.pisoMinimo}`
                                    : obj.ubicacion === 'cualquiera'
                                    ? tr.cualquieraLabel
                                    : tr.sueloLabel}
                                </span>
                                {multiCelda && (
                                  <>
                                    <span>·</span>
                                    <span className="font-mono tabular-nums">
                                      {obj.tamano.ancho}×{obj.tamano.alto}
                                    </span>
                                  </>
                                )}
                                {obj.nivelMinimo.paredMinimo > 0 && (
                                  <>
                                    <span>·</span>
                                    <span>{`${tr.paredNvShort}${obj.nivelMinimo.paredMinimo}`}</span>
                                  </>
                                )}
                                {obj.capacidad && (
                                  <>
                                    <span>·</span>
                                    <span className="text-[#D4D1CA]">
                                      {idioma === 'es' ? obj.capacidad : (obj.capacidadEn ?? obj.capacidad)}
                                    </span>
                                  </>
                                )}
                                {obj.esAlmacenEspecial && (
                                  <>
                                    <span>·</span>
                                    <span className="text-amber-400/90">{tr.almacenEspecialTag}</span>
                                  </>
                                )}
                                {obj.pendiente && (
                                  <>
                                    <span>·</span>
                                    <span className="inline-flex items-center gap-0.5 text-amber-400">
                                      <ShieldAlert className="h-3 w-3" />
                                      {tr.pendienteTag}
                                    </span>
                                  </>
                                )}
                              </div>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                );
              })
            )}
          </div>
        )}
      </div>
    </aside>
  );
});
