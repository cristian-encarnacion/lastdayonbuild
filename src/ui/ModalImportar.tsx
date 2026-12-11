import { Upload, X } from 'lucide-react';
import { useState } from 'react';
import { t } from '../datos/i18n';
import { validarEImportarDiseno } from '../dominio/exportacion';
import { useBaseStore } from '../estado/useBaseStore';

interface Props {
  abierto: boolean;
  onCerrar: () => void;
}

export function ModalImportar({ abierto, onCerrar }: Props) {
  const [texto, setTexto] = useState('');
  const [error, setError] = useState<string | null>(null);
  const idioma = useBaseStore((s) => s.idioma);
  const importarBaseNueva = useBaseStore((s) => s.importarBaseNueva);
  const tr = t(idioma);

  if (!abierto) return null;

  const procesarTexto = (contenido: string) => {
    const res = validarEImportarDiseno(contenido);
    if (!res.ok) {
      setError(res.error || tr.importarError);
      return;
    }
    setError(null);
    importarBaseNueva({
      version: res.datos.version,
      nombre: res.datos.nombre,
      gridSize: res.datos.gridSize ?? 16,
      piezas: res.datos.piezas,
      objetos: res.datos.objetos,
      zonas: res.datos.zonas,
    });
    setTexto('');
    onCerrar();
  };

  const handleFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const raw = await file.text();
    setTexto(raw);
    procesarTexto(raw);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
      <div className="w-full max-w-lg rounded-lg border border-[#2E343D] bg-[#1C1F24] p-5 space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="font-display text-base font-semibold text-[#F1EFEA]">
            {tr.importar}
          </h3>
          <button
            type="button"
            onClick={onCerrar}
            className="rounded p-1 text-[#9AA0A6] hover:text-[#F1EFEA]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <label className="flex cursor-pointer items-center justify-center gap-2 rounded-md border border-dashed border-[#424A56] bg-[#141619] px-4 py-3 text-xs font-medium text-[#D4D1CA] hover:border-amber-500">
          <Upload className="h-4 w-4 text-amber-500" />
          <span>{tr.seleccionarJson}</span>
          <input type="file" accept=".json,application/json" onChange={handleFile} className="hidden" />
        </label>

        <textarea
          value={texto}
          onChange={(e) => {
            setTexto(e.target.value);
            setError(null);
          }}
          rows={7}
          placeholder='{"version": 1, "nombre": "Mi Base", "piezas": [...], "objetos": [], "zonas": []}'
          className="w-full rounded border border-[#2E343D] bg-[#141619] p-3 font-mono text-xs text-[#F1EFEA] placeholder:text-[#6B7280] focus:border-amber-500 focus:outline-none"
        />

        {error && (
          <div className="rounded border border-red-800/70 bg-red-950/40 px-3 py-2 text-xs text-red-300">
            {error}
          </div>
        )}

        <div className="flex justify-end gap-2">
          <button
            type="button"
            onClick={onCerrar}
            className="rounded border border-[#2E343D] px-3 py-1.5 text-xs font-medium text-[#9AA0A6] hover:text-[#F1EFEA]"
          >
            {tr.zonaCancelar}
          </button>
          <button
            type="button"
            disabled={!texto.trim()}
            onClick={() => procesarTexto(texto)}
            className="rounded bg-amber-600 px-3.5 py-1.5 text-xs font-semibold text-white disabled:opacity-40 hover:bg-amber-500"
          >
            {tr.importar}
          </button>
        </div>
      </div>
    </div>
  );
}
