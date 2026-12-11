import {
  ArrowUpCircle,
  Check,
  Eraser,
  Hammer,
  MousePointer,
  PaintBucket,
  Undo2,
  X,
} from 'lucide-react';
import { useState } from 'react';
import { t } from '../datos/i18n';
import type { HerramientaActiva } from '../datos/tipos';
import { COLORES_ZONA } from '../dominio/zonas';
import { useBaseStore } from '../estado/useBaseStore';

export function ToolbarHerramientas() {
  const idioma = useBaseStore((s) => s.idioma);
  const tr = t(idioma);
  const baseNombre = useBaseStore((s) => s.baseActiva.nombre);
  const setNombreBase = useBaseStore((s) => s.setNombreBase);
  const herramienta = useBaseStore((s) => s.herramienta);
  const setHerramienta = useBaseStore((s) => s.setHerramienta);
  const nivelColocacion = useBaseStore((s) => s.nivelColocacion);
  const setNivelColocacion = useBaseStore((s) => s.setNivelColocacion);
  const zonaBorradorCeldas = useBaseStore((s) => s.zonaBorradorCeldas);
  const zonaColorActivo = useBaseStore((s) => s.zonaColorActivo);
  const setZonaColorActivo = useBaseStore((s) => s.setZonaColorActivo);
  const confirmarZona = useBaseStore((s) => s.confirmarZona);
  const limpiarZonaBorrador = useBaseStore((s) => s.limpiarZonaBorrador);
  const historialLen = useBaseStore((s) => s.historial.length);
  const deshacer = useBaseStore((s) => s.deshacer);

  const [etiquetaZona, setEtiquetaZona] = useState('');

  const herramientas: { id: HerramientaActiva; label: string; atajo: string; icon: typeof MousePointer }[] = [
    { id: 'seleccionar', label: tr.toolSeleccionar, atajo: 'V', icon: MousePointer },
    { id: 'colocar_pieza', label: tr.toolColocar, atajo: 'B', icon: Hammer },
    { id: 'mejorar', label: tr.toolMejorar, atajo: 'U', icon: ArrowUpCircle },
    { id: 'zona', label: tr.toolZona, atajo: 'G', icon: PaintBucket },
    { id: 'borrar', label: tr.toolBorrar, atajo: 'E', icon: Eraser },
  ];

  const handleGuardarZona = () => {
    if (zonaBorradorCeldas.length === 0) return;
    confirmarZona(etiquetaZona || 'Zona', zonaColorActivo, zonaBorradorCeldas);
    setEtiquetaZona('');
    limpiarZonaBorrador();
  };

  return (
    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#2E343D] bg-[#181B20] px-4 py-2">
      <div className="flex items-center gap-2.5 min-w-0">
        <input
          type="text"
          value={baseNombre}
          onChange={(e) => setNombreBase(e.target.value)}
          aria-label={tr.nombreBase}
          className="w-40 rounded border border-[#2E343D] bg-[#141619] px-2.5 py-1 text-sm font-medium text-[#F1EFEA] focus:border-amber-500 focus:outline-none"
        />

        <div className="flex items-center gap-1 rounded-md border border-[#2E343D] bg-[#141619] p-0.5">
          {herramientas.map((item) => {
            const Icon = item.icon;
            const activa =
              herramienta === item.id ||
              (item.id === 'colocar_pieza' && herramienta === 'colocar_objeto');
            return (
              <button
                key={item.id}
                type="button"
                title={`${item.label} (${item.atajo})`}
                onClick={() => setHerramienta(item.id)}
                className={`inline-flex items-center gap-1.5 rounded px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  activa
                    ? 'bg-amber-600 text-white'
                    : 'text-[#9AA0A6] hover:bg-[#252A31] hover:text-[#F1EFEA]'
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                <span>{item.label}</span>
                <kbd
                  className={`rounded px-1 font-mono text-[10px] leading-4 ${
                    activa ? 'bg-black/25 text-white' : 'bg-[#1C1F24] text-[#9AA0A6]'
                  }`}
                >
                  {item.atajo}
                </kbd>
              </button>
            );
          })}
        </div>

        <button
          type="button"
          disabled={historialLen === 0}
          onClick={deshacer}
          title={`${tr.deshacer} (Ctrl+Z)`}
          className="inline-flex items-center gap-1 rounded border border-[#2E343D] bg-[#141619] px-2.5 py-1 text-xs font-medium text-[#9AA0A6] hover:text-[#F1EFEA] disabled:opacity-40 whitespace-nowrap shrink-0"
        >
          <Undo2 className="h-3.5 w-3.5" />
          <span>{tr.deshacer}</span>
        </button>
      </div>

      {herramienta === 'colocar_pieza' && (
        <div className="flex items-center gap-2">
          <span className="text-xs text-[#9AA0A6]">{tr.nivelObjetivo}:</span>
          <div className="flex items-center gap-1">
            {[1, 2, 3, 4, 5].map((nv) => (
              <button
                key={nv}
                type="button"
                onClick={() => setNivelColocacion(nv)}
                className={`h-7 w-7 rounded font-mono text-xs font-semibold tabular-nums transition-colors ${
                  nivelColocacion === nv
                    ? 'bg-amber-600 text-white'
                    : 'border border-[#2E343D] bg-[#141619] text-[#9AA0A6] hover:text-[#F1EFEA]'
                }`}
              >
                {nv}
              </button>
            ))}
          </div>
        </div>
      )}

      {herramienta === 'zona' && (
        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center gap-1">
            {COLORES_ZONA.map((col) => (
              <button
                key={col.id}
                type="button"
                onClick={() => setZonaColorActivo(col.hex)}
                title={col.nombre}
                className={`h-5 w-5 rounded border ${
                  zonaColorActivo === col.hex ? 'border-white scale-110' : 'border-transparent opacity-75'
                }`}
                style={{ backgroundColor: col.hex }}
              />
            ))}
          </div>
          <input
            type="text"
            value={etiquetaZona}
            onChange={(e) => setEtiquetaZona(e.target.value)}
            placeholder={tr.zonaEtiqueta}
            className="w-36 rounded border border-[#2E343D] bg-[#141619] px-2 py-1 text-xs text-[#F1EFEA] placeholder:text-[#6B7280] focus:border-amber-500 focus:outline-none"
          />
          <span className="font-mono text-xs text-[#9AA0A6] tabular-nums">
            {zonaBorradorCeldas.length} {tr.zonaCeldas}
          </span>
          <button
            type="button"
            disabled={zonaBorradorCeldas.length === 0}
            onClick={handleGuardarZona}
            className="inline-flex items-center gap-1 rounded bg-amber-600 px-2.5 py-1 text-xs font-medium text-white disabled:opacity-40 hover:bg-amber-500 whitespace-nowrap"
          >
            <Check className="h-3.5 w-3.5" />
            <span>{tr.zonaGuardar}</span>
          </button>
          {zonaBorradorCeldas.length > 0 && (
            <button
              type="button"
              onClick={limpiarZonaBorrador}
              className="inline-flex items-center gap-1 rounded border border-[#2E343D] px-2 py-1 text-xs text-[#9AA0A6] hover:text-[#F1EFEA]"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      )}
    </div>
  );
}
