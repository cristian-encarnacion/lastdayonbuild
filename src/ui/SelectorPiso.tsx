import { Button } from './Button';
import { Panel } from './Panel';

export interface SelectorPisoProps {
  pisos: number[];
  valor: number;
  onChange: (piso: number) => void;
  label?: string;
  className?: string;
}

export function SelectorPiso({
  pisos,
  valor,
  onChange,
  label = 'Piso',
  className = '',
}: SelectorPisoProps) {
  return (
    <Panel padding="sm" className={`inline-flex items-center gap-2 ${className}`}>
      <span className="px-1 text-[11px] font-semibold uppercase tracking-wide text-text-muted">
        {label}
      </span>
      <span className="flex items-center gap-1" role="group" aria-label={label}>
        {pisos.map((piso) => (
          <Button
            key={piso}
            size="sm"
            variant={piso === valor ? 'primary' : 'ghost'}
            aria-pressed={piso === valor}
            onClick={() => onChange(piso)}
          >
            {piso}
          </Button>
        ))}
      </span>
    </Panel>
  );
}
