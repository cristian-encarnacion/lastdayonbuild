import { memo, useMemo, useState } from 'react';
import { t } from '../datos/i18n';
import { useBaseStore } from '../estado/useBaseStore';

export const SidebarMejoraMasiva = memo(function SidebarMejoraMasiva() {
  const [nivel, setNivel] = useState<number>(2);
  const idioma = useBaseStore((s) => s.idioma);
  const tr = t(idioma);
  const mejorarMasivo = useBaseStore((s) => s.mejorarMasivo);
  const piezas = useBaseStore((s) => s.baseActiva.piezas);

  const { totalSuelos, totalParedes, totalPuertas, totalVentanas } = useMemo(() => {
    let s = 0;
    let p = 0;
    let pt = 0;
    let v = 0;
    for (const item of piezas) {
      if (item.tipo === 'suelo') s++;
      else if (item.tipo === 'pared') p++;
      else if (item.tipo === 'puerta') pt++;
      else if (item.tipo === 'ventana') v++;
    }
    return { totalSuelos: s, totalParedes: p, totalPuertas: pt, totalVentanas: v };
  }, [piezas]);

  const botones = [
    { id: 'suelos' as const, label: tr.aplicarSuelos, total: totalSuelos },
    { id: 'paredes' as const, label: tr.aplicarParedes, total: totalParedes },
    { id: 'puertas' as const, label: tr.aplicarPuertas, total: totalPuertas },
    { id: 'ventanas' as const, label: tr.aplicarVentanas, total: totalVentanas },
  ];

  return (
    <div className="border-t border-[#2E343D] bg-[#181B20] p-4 space-y-3">
      <div className="flex items-center justify-between">
        <h3 className="text-xs font-semibold text-[#F1EFEA]">{tr.mejoraMasiva}</h3>
        <span className="font-mono text-[11px] text-[#9AA0A6] tabular-nums">
          {totalSuelos}S · {totalParedes}P · {totalPuertas}Pt · {totalVentanas}V
        </span>
      </div>

      <div className="flex items-center gap-2">
        <label htmlFor="nivel-masivo" className="text-xs text-[#9AA0A6] shrink-0">
          {tr.nivelObjetivo}:
        </label>
        <input
          id="nivel-masivo"
          type="number"
          min={1}
          max={5}
          value={nivel}
          onChange={(e) => {
            const val = Number(e.target.value);
            if (!Number.isNaN(val)) {
              setNivel(Math.max(1, Math.min(5, Math.round(val))));
            }
          }}
          className="w-16 rounded border border-[#2E343D] bg-[#141619] px-2 py-1 font-mono text-xs text-[#F1EFEA] tabular-nums focus:border-amber-500 focus:outline-none"
        />
        <div className="flex flex-1 justify-end gap-1">
          {[1, 2, 3, 4, 5].map((n) => (
            <button
              key={n}
              type="button"
              onClick={() => setNivel(n)}
              className={`h-6 w-6 rounded font-mono text-[11px] tabular-nums ${
                nivel === n
                  ? 'bg-amber-600 text-white'
                  : 'border border-[#2E343D] bg-[#141619] text-[#9AA0A6] hover:text-[#F1EFEA]'
              }`}
            >
              {n}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-1.5">
        {botones.map((b) => (
          <button
            key={b.id}
            type="button"
            disabled={b.total === 0}
            onClick={() => mejorarMasivo(b.id, nivel)}
            className="flex items-center justify-between rounded border border-[#2E343D] bg-[#252A31] px-2.5 py-1.5 text-xs font-medium text-[#F1EFEA] hover:border-amber-500 disabled:opacity-40 transition-colors"
          >
            <span>{b.label}</span>
            <span className="font-mono text-[11px] text-[#9AA0A6] tabular-nums">{b.total}</span>
          </button>
        ))}
      </div>
    </div>
  );
});
