import type { RegimeType } from '@/lib/types';
import { regimeBg, regimeLabel } from '@/lib/utils';

interface RegimeBadgeProps {
  regime: RegimeType;
  size?: 'sm' | 'md' | 'lg';
}

export function RegimeBadge({ regime, size = 'md' }: RegimeBadgeProps) {
  const sizeClass = {
    sm: 'text-xs px-2 py-0.5',
    md: 'text-sm px-3 py-1',
    lg: 'text-base px-4 py-1.5',
  }[size];

  return (
    <span
      className={`inline-flex items-center border rounded font-mono font-medium tracking-wider ${sizeClass} ${regimeBg(regime)}`}
    >
      {regimeLabel(regime)}
    </span>
  );
}
