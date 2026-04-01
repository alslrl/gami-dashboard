import type { RegimeType } from './types';

export function formatPnl(value: number): string {
  const sign = value >= 0 ? '+' : '';
  return `${sign}${value.toFixed(2)}`;
}

export function formatPct(value: number): string {
  const sign = value >= 0 ? '+' : '';
  return `${sign}${value.toFixed(2)}%`;
}

export function formatCurrency(value: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value);
}

export function formatNumber(value: number, decimals = 4): string {
  return value.toFixed(decimals);
}

export function formatTime(iso: string): string {
  return new Date(iso).toLocaleTimeString('ko-KR', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  });
}

export function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString('ko-KR', {
    month: '2-digit',
    day: '2-digit',
  });
}

export function formatDateTime(iso: string): string {
  return new Date(iso).toLocaleString('ko-KR', {
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  });
}

export function pnlColor(value: number): string {
  if (value > 0) return 'text-[#00ff88]';
  if (value < 0) return 'text-[#ff3366]';
  return 'text-[#888888]';
}

export function regimeColor(regime: RegimeType): string {
  switch (regime) {
    case 'TRENDING': return '#4488ff';
    case 'MEAN_REVERTING':
    case 'RANGING': return '#00ff88';
    case 'HIGH_VOL': return '#ffcc00';
    default: return '#888888';
  }
}

export function regimeBg(regime: RegimeType): string {
  switch (regime) {
    case 'TRENDING': return 'bg-blue-500/10 text-blue-400 border-blue-500/20';
    case 'MEAN_REVERTING':
    case 'RANGING': return 'bg-green-500/10 text-green-400 border-green-500/20';
    case 'HIGH_VOL': return 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20';
    default: return 'bg-gray-500/10 text-gray-400 border-gray-500/20';
  }
}

export function regimeLabel(regime: RegimeType): string {
  switch (regime) {
    case 'TRENDING': return 'TRENDING';
    case 'MEAN_REVERTING': return 'MEAN REV';
    case 'RANGING': return 'RANGING';
    case 'HIGH_VOL': return 'HIGH VOL';
    default: return regime;
  }
}
