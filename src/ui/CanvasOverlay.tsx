import { Panel } from './Panel';

export interface CanvasOverlayProps {
  coordenadas?: { x: number; y: number } | null;
  zoom?: number;
  piso?: number;
  mostrarGrid?: boolean;
  onToggleGrid?: () => void;
  className?: string;
}

export function CanvasOverlay({
  coordenadas,
  zoom,
  piso,
  mostrarGrid,
  onToggleGrid,
  className = '',
}: CanvasOverlayProps) {
  return (
    <Panel
      padding="sm"
      className={`pointer-events-auto fixed bottom-4 right-4 z-40 flex items-center gap-3 font-mono text-[11px] text-text-secondary ${className}`}
    >
      {coordenadas && (
        <span>
          X {coordenadas.x} · Y {coordenadas.y}
        </span>
      )}
      {typeof piso === 'number' && <span>Piso {piso}</span>}
      {typeof zoom === 'number' && <span>{Math.round(zoom * 100)}%</span>}
      {onToggleGrid && (
        <button
          type="button"
          onClick={onToggleGrid}
          aria-pressed={mostrarGrid}
          className="rounded border border-border-subtle px-2 py-0.5 text-text-primary transition-colors hover:bg-bg-panel-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-border-focus"
        >
          {mostrarGrid ? 'Grid ON' : 'Grid OFF'}
        </button>
      )}
    </Panel>
  );
}
