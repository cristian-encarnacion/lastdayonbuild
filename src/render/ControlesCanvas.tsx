import { Eye, EyeOff, Keyboard, RotateCcw, RotateCw, ZoomIn, ZoomOut } from 'lucide-react';
import { memo, useState } from 'react';
import { t } from '../datos/i18n';
import type { CeldaCoord } from '../datos/tipos';
import type { AristaCoord } from '../dominio/isometria';
import { useBaseStore } from '../estado/useBaseStore';

interface Props {
  zoom: number;
  anguloCamara: number;
  rotandoConZ: boolean;
  mostrarZonas: boolean;
  onToggleZonas: () => void;
  onRotarCamara: () => void;
  onZoomIn: () => void;
  onZoomOut: () => void;
  onReset: () => void;
  hoverCelda: CeldaCoord | null;
  hoverArista: AristaCoord | null;
  modoArista: boolean;
  avisoHover: string | null;
}

export const ControlesCanvas = memo(function ControlesCanvas({
  zoom,
  anguloCamara,
  rotandoConZ,
  mostrarZonas,
  onToggleZonas,
  onRotarCamara,
  onZoomIn,
  onZoomOut,
  onReset,
  hoverCelda,
  hoverArista,
  modoArista,
  avisoHover,
}: Props) {
  const [mostrarAtajos, setMostrarAtajos] = useState(false);
  const idioma = useBaseStore((s) => s.idioma);
  const tr = t(idioma);

  const atajos =
    idioma === 'es'
      ? [
          ['Z + Ratón', 'Rotar en círculo'],
          ['V / Q', 'Seleccionar'],
          ['B', 'Colocar'],
          ['U', 'Mejorar'],
          ['G', 'Zona'],
          ['E / X', 'Borrar'],
          ['R', 'Rotar objeto'],
          ['1 – 5', 'Nivel'],
          ['Ctrl + Z', 'Deshacer'],
          ['Supr', 'Eliminar selección'],
        ]
      : [
          ['Z + Mouse', 'Circle-rotate camera'],
          ['V / Q', 'Select'],
          ['B', 'Place'],
          ['U', 'Upgrade'],
          ['G', 'Zone'],
          ['E / X', 'Erase'],
          ['R', 'Rotate object'],
          ['1 – 5', 'Tier level'],
          ['Ctrl + Z', 'Undo'],
          ['Del', 'Delete selection'],
        ];

  return (
    <>
      {rotandoConZ && (
        <div className="pointer-events-none absolute top-4 left-1/2 -translate-x-1/2 inline-flex items-center gap-2 rounded border border-amber-500/60 bg-[#1C1F24]/95 px-3 py-1.5 text-xs font-medium text-amber-300">
          <RotateCw className="h-3.5 w-3.5" />
          <span>{tr.rotandoCamara}</span>
          <span className="font-mono tabular-nums">{Math.round(anguloCamara)}°</span>
        </div>
      )}

      {!rotandoConZ && avisoHover && (
        <div className="pointer-events-none absolute top-4 left-1/2 -translate-x-1/2 rounded border border-red-800/70 bg-[#1C1F24]/95 px-3 py-1.5 text-xs font-medium text-red-300">
          {avisoHover}
        </div>
      )}

      {mostrarAtajos && (
        <div className="absolute right-4 bottom-16 z-20 w-60 rounded-md border border-[#2E343D] bg-[#1C1F24]/95 p-3 shadow-lg">
          <div className="mb-2 text-xs font-semibold text-[#F1EFEA]">{tr.atajosTitulo}</div>
          <div className="space-y-1 text-[11px]">
            {atajos.map(([tecla, desc]) => (
              <div key={tecla} className="flex items-center justify-between gap-2">
                <span className="text-[#9AA0A6]">{desc}</span>
                <kbd className="rounded border border-[#2E343D] bg-[#141619] px-1.5 py-0.5 font-mono text-[10px] text-[#F1EFEA]">
                  {tecla}
                </kbd>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="absolute right-4 bottom-4 flex items-center gap-1 rounded-md border border-[#2E343D] bg-[#1C1F24]/95 p-1">
        <button
          type="button"
          onClick={onRotarCamara}
          className={`inline-flex items-center gap-1 rounded px-2 py-1.5 text-xs font-mono transition-colors ${
            rotandoConZ
              ? 'bg-amber-600/25 text-amber-300'
              : 'text-[#D4D1CA] hover:bg-[#252A31] hover:text-amber-400'
          }`}
          title={tr.rotarCamara}
        >
          <RotateCw className="h-3.5 w-3.5" />
          <span className="tabular-nums">{Math.round(anguloCamara)}°</span>
        </button>
        <div className="h-4 w-px bg-[#2E343D]" />
        <button
          type="button"
          onClick={onZoomOut}
          className="rounded p-1.5 text-[#9AA0A6] hover:bg-[#252A31] hover:text-[#F1EFEA]"
          title={tr.zoomOut}
        >
          <ZoomOut className="h-4 w-4" />
        </button>
        <span className="px-1.5 font-mono text-xs text-[#9AA0A6] tabular-nums">
          {Math.round(zoom * 100)}%
        </span>
        <button
          type="button"
          onClick={onZoomIn}
          className="rounded p-1.5 text-[#9AA0A6] hover:bg-[#252A31] hover:text-[#F1EFEA]"
          title={tr.zoomIn}
        >
          <ZoomIn className="h-4 w-4" />
        </button>
        <button
          type="button"
          onClick={onReset}
          className="rounded p-1.5 text-[#9AA0A6] hover:bg-[#252A31] hover:text-[#F1EFEA]"
          title={tr.centrarVista}
        >
          <RotateCcw className="h-4 w-4" />
        </button>
        <div className="h-4 w-px bg-[#2E343D]" />
        <button
          type="button"
          onClick={onToggleZonas}
          className={`inline-flex items-center gap-1 rounded px-2 py-1.5 text-xs font-medium transition-colors ${
            mostrarZonas
              ? 'bg-amber-600/20 text-amber-300 hover:bg-amber-600/30'
              : 'text-[#6E7580] hover:bg-[#252A31] hover:text-[#F1EFEA]'
          }`}
          title={mostrarZonas ? tr.ocultarZonas : tr.mostrarZonas}
        >
          {mostrarZonas ? <Eye className="h-3.5 w-3.5" /> : <EyeOff className="h-3.5 w-3.5" />}
          <span>{tr.zonasBtn}</span>
        </button>
        <div className="h-4 w-px bg-[#2E343D]" />
        <button
          type="button"
          onClick={() => setMostrarAtajos((v) => !v)}
          className={`rounded p-1.5 transition-colors ${
            mostrarAtajos ? 'bg-amber-600 text-white' : 'text-[#9AA0A6] hover:bg-[#252A31] hover:text-[#F1EFEA]'
          }`}
          title={tr.atajosTitulo}
        >
          <Keyboard className="h-4 w-4" />
        </button>
      </div>

      {hoverCelda && (
        <div className="pointer-events-none absolute bottom-4 left-4 rounded border border-[#2E343D] bg-[#1C1F24]/90 px-2.5 py-1 font-mono text-xs text-[#9AA0A6] tabular-nums">
          X:{hoverCelda.gx} Y:{hoverCelda.gy}
          {modoArista && hoverArista ? ` · ${hoverArista.orientacion}` : ''}
        </div>
      )}
    </>
  );
});
