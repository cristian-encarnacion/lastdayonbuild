import { Download, Pencil, Play, Plus } from 'lucide-react';
import { t } from '../datos/i18n';
import { exportarDisenoJson } from '../dominio/exportacion';
import { useBaseStore } from '../estado/useBaseStore';

export function BarraSuperior() {
  const idioma = useBaseStore((s) => s.idioma);
  const pantalla = useBaseStore((s) => s.pantalla);
  const setPantalla = useBaseStore((s) => s.setPantalla);
  const crearNuevaBase = useBaseStore((s) => s.crearNuevaBase);

  const tr = t(idioma);

  const handleExportarActiva = () => {
    const baseActiva = useBaseStore.getState().baseActiva;
    const json = exportarDisenoJson(baseActiva);
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${baseActiva.nombre.toLowerCase().replace(/\s+/g, '-')}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <header className="flex h-14 shrink-0 items-center justify-between gap-8 border-b border-[#2E343D] bg-[#1C1F24] px-6">
      <button
        type="button"
        onClick={() => setPantalla('principal')}
        className="font-display text-lg font-semibold tracking-tight text-[#F1EFEA] whitespace-nowrap shrink-0 hover:text-amber-400 transition-colors"
      >
        {tr.appNombre}
      </button>

      <nav className="flex items-center gap-6 text-sm font-medium">
        <button
          type="button"
          onClick={() => setPantalla('principal')}
          className={`whitespace-nowrap shrink-0 py-1 transition-colors ${
            pantalla === 'principal'
              ? 'text-amber-400 underline underline-offset-8 decoration-2'
              : 'text-[#9AA0A6] hover:text-[#F1EFEA]'
          }`}
        >
          {tr.navBases}
        </button>
        <button
          type="button"
          onClick={() => setPantalla('constructor')}
          className={`whitespace-nowrap shrink-0 py-1 transition-colors ${
            pantalla === 'constructor' || pantalla === 'juego'
              ? 'text-amber-400 underline underline-offset-8 decoration-2'
              : 'text-[#9AA0A6] hover:text-[#F1EFEA]'
          }`}
        >
          {tr.navConstructor}
        </button>
        <button
          type="button"
          onClick={() => setPantalla('settings')}
          className={`whitespace-nowrap shrink-0 py-1 transition-colors ${
            pantalla === 'settings'
              ? 'text-amber-400 underline underline-offset-8 decoration-2'
              : 'text-[#9AA0A6] hover:text-[#F1EFEA]'
          }`}
        >
          {tr.navAjustes}
        </button>
        <button
          type="button"
          onClick={() => setPantalla('ayudar')}
          className={`whitespace-nowrap shrink-0 py-1 transition-colors ${
            pantalla === 'ayudar'
              ? 'text-amber-400 underline underline-offset-8 decoration-2'
              : 'text-[#9AA0A6] hover:text-[#F1EFEA]'
          }`}
        >
          {tr.navAyudar}
        </button>
      </nav>

      <div className="flex items-center gap-2 shrink-0">
        {pantalla === 'constructor' || pantalla === 'juego' ? (
          <>
            {pantalla === 'constructor' ? (
              <button
                type="button"
                onClick={() => setPantalla('juego')}
                className="inline-flex items-center gap-1.5 rounded-md border border-emerald-600/70 bg-emerald-600/20 px-3.5 py-1.5 text-xs font-semibold text-emerald-300 hover:bg-emerald-600/35 transition-colors whitespace-nowrap shrink-0"
              >
                <Play className="h-3.5 w-3.5 fill-current" />
                <span>{tr.jugarBtn}</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setPantalla('constructor')}
                className="inline-flex items-center gap-1.5 rounded-md border border-[#2E343D] bg-[#252A31] px-3.5 py-1.5 text-xs font-semibold text-[#F1EFEA] hover:border-amber-500 transition-colors whitespace-nowrap shrink-0"
              >
                <Pencil className="h-3.5 w-3.5" />
                <span>{tr.volverEditorBtn}</span>
              </button>
            )}
            <button
              type="button"
              onClick={handleExportarActiva}
              className="inline-flex items-center gap-2 rounded-md bg-amber-600 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-amber-500 transition-colors whitespace-nowrap shrink-0"
            >
              <Download className="h-3.5 w-3.5" />
              <span>{tr.exportar}</span>
            </button>
          </>
        ) : (
          <button
            type="button"
            onClick={() => crearNuevaBase()}
            className="inline-flex items-center gap-2 rounded-md bg-amber-600 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-amber-500 transition-colors whitespace-nowrap shrink-0"
          >
            <Plus className="h-3.5 w-3.5" />
            <span>{tr.nuevaBase}</span>
          </button>
        )}
      </div>
    </header>
  );
}
