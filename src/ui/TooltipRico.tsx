import { useId, useState, type ReactNode } from 'react';

export type TooltipLado = 'top' | 'bottom' | 'left' | 'right';

export interface TooltipRicoProps {
  titulo: string;
  contenido: ReactNode;
  children: ReactNode;
  lado?: TooltipLado;
  className?: string;
}

const POSICION: Record<TooltipLado, string> = {
  top: 'bottom-full left-1/2 mb-2 -translate-x-1/2',
  bottom: 'top-full left-1/2 mt-2 -translate-x-1/2',
  left: 'right-full top-1/2 mr-2 -translate-y-1/2',
  right: 'left-full top-1/2 ml-2 -translate-y-1/2',
};

export function TooltipRico({
  titulo,
  contenido,
  children,
  lado = 'top',
  className = '',
}: TooltipRicoProps) {
  const [abierto, setAbierto] = useState(false);
  const id = useId();

  return (
    <span className={`relative inline-flex ${className}`}>
      <span
        tabIndex={0}
        aria-describedby={abierto ? id : undefined}
        onMouseEnter={() => setAbierto(true)}
        onMouseLeave={() => setAbierto(false)}
        onFocus={() => setAbierto(true)}
        onBlur={() => setAbierto(false)}
        className="inline-flex rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-border-focus"
      >
        {children}
      </span>
      {abierto && (
        <span
          role="tooltip"
          id={id}
          className={`pointer-events-none absolute z-50 w-56 rounded-md border border-border-subtle bg-bg-panel p-3 shadow-tooltip ${POSICION[lado]}`}
        >
          <span className="mb-1 block text-xs font-semibold text-text-primary">{titulo}</span>
          <span className="block text-[11px] leading-relaxed text-text-secondary">{contenido}</span>
        </span>
      )}
    </span>
  );
}
