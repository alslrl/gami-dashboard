'use client';

import type { Position } from '@/lib/types';
import { formatCurrency, formatPct, pnlColor } from '@/lib/utils';

interface Props {
  position: Position;
}

export function PositionCard({ position }: Props) {
  const isLong = position.side === 'long';

  return (
    <div className="bg-[#111111] border border-[#1e1e1e] rounded-lg p-4 hover:border-[#2a2a2a] transition-colors">
      <div className="flex items-start justify-between mb-3">
        <div>
          <span className="font-mono font-medium text-[#e8e8e8]">{position.symbol}</span>
          <span
            className={`ml-2 text-xs font-mono px-1.5 py-0.5 rounded ${
              isLong
                ? 'bg-[#00ff88]/10 text-[#00ff88]'
                : 'bg-[#ff3366]/10 text-[#ff3366]'
            }`}
          >
            {position.side.toUpperCase()}
          </span>
        </div>
        <span className={`text-sm font-mono font-medium ${pnlColor(position.unrealized_pnl)}`}>
          {position.unrealized_pnl >= 0 ? '+' : ''}{formatCurrency(position.unrealized_pnl)}
        </span>
      </div>

      <div className="grid grid-cols-2 gap-y-1.5 text-xs font-mono">
        <span className="text-[#444]">Qty</span>
        <span className="text-right text-[#aaa]">{position.quantity.toFixed(4)}</span>

        <span className="text-[#444]">Entry</span>
        <span className="text-right text-[#aaa]">{formatCurrency(position.entry_price)}</span>

        <span className="text-[#444]">Current</span>
        <span className="text-right text-[#aaa]">{formatCurrency(position.current_price)}</span>

        <span className="text-[#444]">P&L %</span>
        <span className={`text-right ${pnlColor(position.unrealized_pnl_pct)}`}>
          {formatPct(position.unrealized_pnl_pct)}
        </span>
      </div>
    </div>
  );
}
