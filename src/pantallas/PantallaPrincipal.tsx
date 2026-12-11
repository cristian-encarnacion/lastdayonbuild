import { Copy, FolderOpen, Plus, Trash2, Upload } from 'lucide-react';
import { useMemo, useState } from 'react';
import { t } from '../datos/i18n';
import { useBaseStore } from '../estado/useBaseStore';
import { MiniBaseSvg } from '../render/MiniBaseSvg';
import { ModalImportar } from '../ui/ModalImportar';

export function PantallaPrincipal() {
  const [modalImportar, setModalImportar] = useState(false);
  const [nombreNueva, setNombreNueva] = useState('');

  const idioma = useBaseStore((s) => s.idioma);
  const tr = t(idioma);
  const indiceBases = useBaseStore((s) => s.indiceBases);
  const baseActivaId = useBaseStore((s) => s.baseActiva.id);
  const crearNuevaBase = useBaseStore((s) => s.crearNuevaBase);
  const abrirBasePorId = useBaseStore((s) => s.abrirBasePorId);
  const duplicarBasePorId = useBaseStore((s) => s.duplicarBasePorId);
  const borrarBasePorId = useBaseStore((s) => s.borrarBasePorId);
  const obtenerTodasBasesCompletas = useBaseStore((s) => s.obtenerTodasBasesCompletas);

  const basesCompletas = useMemo(
    () => obtenerTodasBasesCompletas(),
    [obtenerTodasBasesCompletas, indiceBases, baseActivaId]
  );

  const handleCrear = (e: React.FormEvent) => {
    e.preventDefault();
    crearNuevaBase(nombreNueva);
    setNombreNueva('');
  };

  return (
    <main className="flex-1 overflow-y-auto bg-[#141619] px-6 py-8">
      <div className="mx-auto max-w-5xl space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#2E343D] pb-5">
          <div>
            <h1 className="font-display text-2xl font-semibold text-[#F1EFEA] text-balance">
              {tr.navBases}
            </h1>
            <p className="mt-1 text-sm text-[#9AA0A6]">{tr.creaPrimeraBase}</p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <form onSubmit={handleCrear} className="flex items-center gap-2">
              <input
                type="text"
                value={nombreNueva}
                onChange={(e) => setNombreNueva(e.target.value)}
                placeholder={tr.nombreBase}
                className="w-44 rounded-md border border-[#2E343D] bg-[#1C1F24] px-3 py-2 text-xs text-[#F1EFEA] placeholder:text-[#6B7280] focus:border-amber-500 focus:outline-none"
              />
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 rounded-md bg-amber-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-amber-500 whitespace-nowrap"
              >
                <Plus className="h-3.5 w-3.5" />
                <span>{tr.nuevaBase}</span>
              </button>
            </form>

            <button
              type="button"
              onClick={() => setModalImportar(true)}
              className="inline-flex items-center gap-1.5 rounded-md border border-[#2E343D] bg-[#1C1F24] px-3.5 py-2 text-xs font-medium text-[#F1EFEA] hover:border-amber-500 whitespace-nowrap"
            >
              <Upload className="h-3.5 w-3.5" />
              <span>{tr.importar}</span>
            </button>
          </div>
        </div>

        {indiceBases.length === 0 ? (
          <div className="rounded-lg border border-[#2E343D] bg-[#1C1F24] p-10 text-center">
            <p className="text-sm font-medium text-[#F1EFEA]">{tr.sinBases}</p>
            <p className="mt-1 text-xs text-[#9AA0A6]">{tr.creaPrimeraBase}</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {indiceBases.map((item) => {
              const esActiva = item.id === baseActivaId;
              const baseCompleta = basesCompletas.find((b) => b.id === item.id);
              const fecha = new Date(item.fechaActualizacion).toLocaleDateString(
                idioma === 'es' ? 'es-ES' : 'en-US',
                { day: '2-digit', month: 'short', year: 'numeric' }
              );

              return (
                <article
                  key={item.id}
                  className={`flex flex-col justify-between rounded-lg border p-4 transition-colors ${
                    esActiva
                      ? 'border-amber-600/80 bg-[#1C1F24]'
                      : 'border-[#2E343D] bg-[#1C1F24] hover:border-[#424A56]'
                  }`}
                >
                  <div className="space-y-3">
                    {baseCompleta && <MiniBaseSvg base={baseCompleta} />}
                    <div>
                      <h2 className="font-display text-base font-semibold text-[#F1EFEA] truncate">
                        {item.nombre}
                      </h2>
                      <div className="mt-1 flex items-center gap-2 text-xs text-[#9AA0A6] tabular-nums">
                        <span>{item.totalPiezas} {tr.piezas}</span>
                        <span aria-hidden="true">·</span>
                        <span>{item.totalObjetos} {tr.objetosCount}</span>
                        <span aria-hidden="true">·</span>
                        <span>{fecha}</span>
                      </div>
                    </div>
                  </div>

                  <div className="mt-4 flex items-center justify-between gap-2 border-t border-[#2E343D] pt-3">
                    <button
                      type="button"
                      onClick={() => abrirBasePorId(item.id)}
                      className="inline-flex items-center gap-1.5 rounded bg-[#252A31] px-3 py-1.5 text-xs font-semibold text-[#F1EFEA] hover:bg-amber-600 hover:text-white transition-colors"
                    >
                      <FolderOpen className="h-3.5 w-3.5" />
                      <span>{tr.abrir}</span>
                    </button>

                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => duplicarBasePorId(item.id)}
                        className="rounded p-1.5 text-[#9AA0A6] hover:bg-[#252A31] hover:text-[#F1EFEA]"
                        title={tr.duplicar}
                      >
                        <Copy className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => borrarBasePorId(item.id)}
                        className="rounded p-1.5 text-[#9AA0A6] hover:bg-red-950/50 hover:text-red-400"
                        title={tr.borrar}
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>

      <ModalImportar abierto={modalImportar} onCerrar={() => setModalImportar(false)} />
    </main>
  );
}
