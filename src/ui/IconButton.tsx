import type { ButtonHTMLAttributes, ReactNode } from 'react';

export interface IconButtonProps
  extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'aria-label'> {
  icon: ReactNode;
  label: string;
  active?: boolean;
  size?: 'sm' | 'md';
}

export function IconButton({
  icon,
  label,
  active = false,
  size = 'md',
  className = '',
  type = 'button',
  ...props
}: IconButtonProps) {
  const dimension = size === 'sm' ? 'h-8 w-8' : 'h-10 w-10';
  const estado = active
    ? 'border-border-focus bg-bg-panel-hover text-text-primary'
    : 'border-transparent text-text-secondary hover:bg-bg-panel-hover hover:text-text-primary';

  return (
    <button
      type={type}
      aria-label={label}
      title={label}
      aria-pressed={active}
      className={`inline-flex items-center justify-center rounded-md border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-border-focus ${dimension} ${estado} ${className}`}
      {...props}
    >
      {icon}
    </button>
  );
}
