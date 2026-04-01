'use client';

import { RegimeBadge } from '@/components/ui/RegimeBadge';
import type { RegimeState } from '@/lib/types';
import { formatNumber } from '@/lib/utils';

interface Props {
  regime: RegimeState;
}

export function RegimeCard({ regime }: Props) {
  const signalWidth = (v: number) => {
    const pct = Math.min(Math.abs(v) * 100, 100);
    return `${pct}%`;
  };

  const signalColor = (v: number) =>
    v > 0 ? 'bg-[#00ff88]' : v < 0 ? 'bg-[#ff3366]' : 'bg-[#333]';

  return (
    <div className="bg-[#111111] border border-[#1e1e1e] rounded-lg p-4">
      <div className="flex items-center justify-between mb-4">
        <p className="text-xs font-mono text-[#555] uppercase tracking-wider">Regime</p>
        <RegimeBadge regime={regime.current} size="sm" />
      </div>

      {/* Signals */}
      <div className="space-y-2 mb-4">
        {[
          { label: 'MeanRev', value: regime.signal.meanrev },
          { label: 'Momentum', value: regime.signal.momentum },
          { label: 'Combined', value: regime.signal.combined },
        ].map(({ label, value }) => (
          <div key={label} className="flex items-center gap-2">
            <span className="text-xs font-mono text-[#555] w-20">{label}</span>
            <div className="flex-1 h-1 bg-[#1a1a1a] rounded-full overflow-hidden">
              <div
                className={`h-full rounded-full transition-all ${signalColor(value)}`}
                style={{ width: signalWidth(value) }}
              />
            </div>
            <span
              className={`text-xs font-mono w-14 text-right ${
                value > 0 ? 'text-[#00ff88]' : value < 0 ? 'text-[#ff3366]' : 'text-[#555]'
              }`}
            >
              {value > 0 ? '+' : ''}{formatNumber(value, 3)}
            </span>
          </div>
        ))}
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-2 pt-3 border-t border-[#1a1a1a]">
        <div className="text-center">
          <p className="text-xs font-mono text-[#444]">ADX</p>
          <p className="text-sm font-mono text-[#aaa]">{formatNumber(regime.adx, 1)}</p>
        </div>
        <div className="text-center">
          <p className="text-xs font-mono text-[#444]">ATR%</p>
          <p className="text-sm font-mono text-[#aaa]">{formatNumber(regime.atr_pct * 100, 2)}%</p>
        </div>
        <div className="text-center">
          <p className="text-xs font-mono text-[#444]">Scale</p>
          <p className={`text-sm font-mono ${regime.signal.position_scale < 1 ? 'text-[#ffcc00]' : 'text-[#aaa]'}`}>
            {regime.signal.position_scale}x
          </p>
        </div>
      </div>
    </div>
  );
}
