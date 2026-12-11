import { Download, ExternalLink, Trash2 } from 'lucide-react';
import { useState } from 'react';
import { t } from '../datos/i18n';
import type { IdiomaApp } from '../datos/tipos';
import { exportarTodasBasesJson } from '../dominio/exportacion';
import { useBaseStore } from '../estado/useBaseStore';

export function PantallaSettings() {
  const [confirmado, setConfirmado] = useState(false);
  const idioma = useBaseStore((s) => s.idioma);
  const setIdioma = useBaseStore((s) => s.setIdioma);
  const piezasCatalogo = useBaseStore((s) => s.piezasCatalogo);
  const objetosCatalogo = useBaseStore((s) => s.objetosCatalogo);
  const obtenerTodasBasesCompletas = useBaseStore((s) => s.obtenerTodasBasesCompletas);
  const borrarTodosDatosLocales = useBaseStore((s) => s.borrarTodosDatosLocales);

  const tr = t(idioma);

  const handleExportarTodo = () => {
    const todas = obtenerTodasBasesCompletas();
    const json = exportarTodasBasesJson(todas);
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `ldoe-bases-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleBorrarTodo = () => {
    if (!confirmado) {
      setConfirmado(true);
      return;
    }
    borrarTodosDatosLocales();
    setConfirmado(false);
  };

  return (
    <main className="flex-1 overflow-y-auto bg-[#141619] px-6 py-8">
      <div className="mx-auto max-w-3xl space-y-6">
        <div className="border-b border-[#2E343D] pb-4">
          <h1 className="font-display text-2xl font-semibold text-[#F1EFEA]">
            {tr.navAjustes}
          </h1>
        </div>

        <section className="rounded-lg border border-[#2E343D] bg-[#1C1F24] p-5 space-y-4">
          <div className="flex items-center justify-between gap-4">
            <div>
              <h2 className="text-sm font-semibold text-[#F1EFEA]">{tr.idioma}</h2>
            </div>
            <div className="flex items-center gap-1 rounded border border-[#2E343D] bg-[#141619] p-1">
              {(['es', 'en'] as IdiomaApp[]).map((lang) => (
                <button
                  key={lang}
                  type="button"
                  onClick={() => setIdioma(lang)}
                  className={`rounded px-3 py-1 text-xs font-semibold transition-colors ${
                    idioma === lang
                      ? 'bg-amber-600 text-white'
                      : 'text-[#9AA0A6] hover:text-[#F1EFEA]'
                  }`}
                >
                  {lang === 'es' ? 'Español' : 'English'}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-between gap-4 border-t border-[#2E343D] pt-4">
            <div>
              <h2 className="text-sm font-semibold text-[#F1EFEA]">{tr.exportarTodo}</h2>
            </div>
            <button
              type="button"
              onClick={handleExportarTodo}
              className="inline-flex items-center gap-2 rounded-md border border-[#2E343D] bg-[#252A31] px-3.5 py-2 text-xs font-semibold text-[#F1EFEA] hover:border-amber-500"
            >
              <Download className="h-3.5 w-3.5" />
              <span>{tr.exportarTodo}</span>
            </button>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#2E343D] pt-4">
            <div>
              <h2 className="text-sm font-semibold text-red-400">{tr.borrarTodo}</h2>
              {confirmado && (
                <p className="mt-1 text-xs text-red-300">{tr.confirmarBorrarTodo}</p>
              )}
            </div>
            <div className="flex items-center gap-2">
              {confirmado && (
                <button
                  type="button"
                  onClick={() => setConfirmado(false)}
                  className="rounded border border-[#2E343D] px-3 py-2 text-xs text-[#9AA0A6] hover:text-[#F1EFEA]"
                >
                  {tr.zonaCancelar}
                </button>
              )}
              <button
                type="button"
                onClick={handleBorrarTodo}
                className="inline-flex items-center gap-2 rounded-md border border-red-900/60 bg-red-950/40 px-3.5 py-2 text-xs font-semibold text-red-300 hover:bg-red-900/50"
              >
                <Trash2 className="h-3.5 w-3.5" />
                <span>{tr.borrarTodo}</span>
              </button>
            </div>
          </div>
        </section>

        <section className="rounded-lg border border-[#2E343D] bg-[#1C1F24] p-5 space-y-3">
          <h2 className="text-sm font-semibold text-[#F1EFEA]">{tr.fuentesWiki}</h2>
          <div className="divide-y divide-[#2E343D] text-xs">
            {[...piezasCatalogo, ...objetosCatalogo].map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between gap-4 py-2"
              >
                <div className="flex items-center gap-2 min-w-0">
                  <span className="font-medium text-[#F1EFEA] truncate">
                    {idioma === 'es' ? item.nombre : item.nombreEn}
                  </span>
                  {'pendiente' in item && item.pendiente && (
                    <span className="text-amber-400">· {tr.pendienteTag}</span>
                  )}
                </div>
                <div className="flex items-center gap-3 shrink-0">
                  <span className="font-mono text-[#9AA0A6] tabular-nums">
                    {item.fechaVerificacion}
                  </span>
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-amber-400 hover:underline"
                  >
                    <span>Wiki</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
