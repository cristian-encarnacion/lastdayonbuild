import type { ReactNode } from 'react';

export type Rareza = 'common' | 'uncommon' | 'rare' | 'epic' | 'legendary';

export const RAREZA_LABEL: Record<Rareza, string> = {
  common: 'Común',
  uncommon: 'Poco común',
  rare: 'Raro',
  epic: 'Épico',
  legendary: 'Legendario',
};

const ESTILO: Record<Rareza, string> = {
  common: 'border-rarity-common/40 bg-rarity-common/10 text-rarity-common',
  uncommon: 'border-rarity-uncommon/40 bg-rarity-uncommon/10 text-rarity-uncommon',
  rare: 'border-rarity-rare/40 bg-rarity-rare/10 text-rarity-rare',
  epic: 'border-rarity-epic/40 bg-rarity-epic/10 text-rarity-epic',
  legendary: 'border-rarity-legendary/40 bg-rarity-legendary/10 text-rarity-legendary',
};

export interface BadgeRarezaProps {
  rareza: Rareza;
  children?: ReactNode;
  className?: string;
}

export function BadgeRareza({ rareza, children, className = '' }: BadgeRarezaProps) {
  return (
    <span
      className={`inline-flex items-center gap-1 rounded border px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide ${ESTILO[rareza]} ${className}`}
    >
      {children ?? RAREZA_LABEL[rareza]}
    </span>
  );
}
