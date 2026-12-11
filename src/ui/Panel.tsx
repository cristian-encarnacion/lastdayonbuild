import type { ReactNode } from 'react';

type PanelAs = 'div' | 'section' | 'aside';
type PanelPadding = 'none' | 'sm' | 'md' | 'lg';

const PADDING: Record<PanelPadding, string> = {
  none: '',
  sm: 'p-2',
  md: 'p-4',
  lg: 'p-6',
};

export interface PanelProps {
  children: ReactNode;
  className?: string;
  as?: PanelAs;
  padding?: PanelPadding;
}

export function Panel({ children, className = '', as = 'div', padding = 'md' }: PanelProps) {
  const Tag = as;

  return (
    <Tag
      className={`rounded-lg border border-border-subtle bg-bg-panel text-text-primary shadow-panel ${PADDING[padding]} ${className}`}
    >
      {children}
    </Tag>
  );
}
