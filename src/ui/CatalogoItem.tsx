import type { ReactNode } from 'react';
import { BadgeRareza, type Rareza } from './BadgeRareza';

export interface CatalogoItemProps {
  nombre: string;
  descripcion?: string;
  icono?: ReactNode;
  costo?: string;
  rareza?: Rareza;
  seleccionado?: boolean;
  disabled?: boolean;
  onClick?: () => void;
}

export function CatalogoItem({
  nombre,
  descripcion,
  icono,
  costo,
  rareza,
  seleccionado = false,
  disabled = false,
  onClick,
}: CatalogoItemProps) {
  const estado = seleccionado
    ? 'border-rarity-legendary/70 bg-bg-panel-hover'
    : 'border-transparent hover:border-border-subtle hover:bg-bg-panel-hover';

  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-pressed={seleccionado}
      className={`flex w-full items-center gap-3 rounded-md border px-2 py-2 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-border-focus disabled:pointer-events-none disabled:opacity-50 ${estado}`}
    >
      {icono && (
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded bg-bg-deep/60 text-text-secondary">
          {icono}
        </span>
      )}
      <span className="min-w-0 flex-1">
        <span className="flex items-center gap-2">
          <span className="truncate text-xs font-medium text-text-primary">{nombre}</span>
          {rareza && <BadgeRareza rareza={rareza} />}
        </span>
        {descripcion && (
          <span className="mt-0.5 block truncate text-[11px] text-text-muted">{descripcion}</span>
        )}
      </span>
      {costo && (
        <span className="shrink-0 font-mono text-[11px] text-text-secondary">{costo}</span>
      )}
    </button>
  );
}
