'use client';

import { useEffect } from 'react';
import { useDashboardStore } from '@/lib/store';
import { StatCard } from '@/components/ui/StatCard';
import { RegimeCard } from '@/components/dashboard/RegimeCard';
import { PositionCard } from '@/components/dashboard/PositionCard';
import { PnLChart } from '@/components/charts/PnLChart';
import { WebSocketProvider } from '@/components/providers/WebSocketProvider';
import type { PortfolioState, PerformanceMetrics, RegimeState, Trade } from '@/lib/types';
import { formatCurrency, formatPct, pnlColor, formatDateTime } from '@/lib/utils';

interface Props {
  initialPortfolio: PortfolioState | null;
  initialPerformance: PerformanceMetrics | null;
  initialRegime: RegimeState | null;
  initialTrades: Trade[];
}

export function DashboardClient({
  initialPortfolio,
  initialPerformance,
  initialRegime,
  initialTrades,
}: Props) {
  const { portfolio, regime, setPortfolio, setRegime, addTrade } = useDashboardStore();

  // Seed store with SSR data
  useEffect(() => {
    if (initialPortfolio) setPortfolio(initialPortfolio);
    if (initialRegime) setRegime(initialRegime);
    initialTrades.forEach(addTrade);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const p = portfolio ?? initialPortfolio;
  const r = regime ?? initialRegime;
  const perf = initialPerformance;

  return (
    <WebSocketProvider>
      {/* Top stats row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
        <StatCard
          label="Total Equity"
          value={p ? formatCurrency(p.total_equity) : '—'}
          sub={p ? `Cash: ${formatCurrency(p.cash)}` : undefined}
        />
        <StatCard
          label="Total Return"
          value={p ? formatPct(p.total_return_pct) : '—'}
          valueClass={p ? pnlColor(p.total_return_pct) : undefined}
          sub={p ? `P&L: ${formatCurrency(p.realized_pnl + p.unrealized_pnl)}` : undefined}
        />
        <StatCard
          label="Sharpe Ratio"
          value={perf ? perf.sharpe_ratio.toFixed(2) : '—'}
          sub={perf ? `30d: ${perf.sharpe_30d.toFixed(2)}` : undefined}
          valueClass={perf && perf.sharpe_ratio > 1 ? 'text-[#00ff88]' : undefined}
        />
        <StatCard
          label="Max Drawdown"
          value={perf ? formatPct(-perf.max_drawdown * 100) : '—'}
          valueClass="text-[#ff3366]"
          sub={perf ? `Win: ${(perf.win_rate * 100).toFixed(1)}%` : undefined}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 mb-4">
        {/* P&L Chart */}
        <div className="lg:col-span-3 bg-[#111111] border border-[#1e1e1e] rounded-lg p-4">
          <div className="flex items-center justify-between mb-4">
            <p className="text-xs font-mono text-[#555] uppercase tracking-wider">P&L Curve</p>
            <div className="flex items-center gap-3 text-xs font-mono">
              {p && (
                <>
                  <span className="text-[#444]">Unrealized</span>
                  <span className={pnlColor(p.unrealized_pnl)}>
                    {p.unrealized_pnl >= 0 ? '+' : ''}{formatCurrency(p.unrealized_pnl)}
                  </span>
                </>
              )}
            </div>
          </div>
          <PnLChart data={perf?.equity_curve ?? []} />
        </div>

        {/* Regime */}
        <div className="lg:col-span-1">
          {r ? (
            <RegimeCard regime={r} />
          ) : (
            <div className="bg-[#111111] border border-[#1e1e1e] rounded-lg p-4 h-full flex items-center justify-center text-[#333] text-sm font-mono">
              NO REGIME
            </div>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Positions */}
        <div className="lg:col-span-1">
          <div className="bg-[#111111] border border-[#1e1e1e] rounded-lg p-4 h-full">
            <p className="text-xs font-mono text-[#555] uppercase tracking-wider mb-3">
              Positions ({p?.positions.length ?? 0})
            </p>
            {p?.positions.length ? (
              <div className="space-y-2">
                {p.positions.map((pos) => (
                  <PositionCard key={pos.symbol} position={pos} />
                ))}
              </div>
            ) : (
              <div className="h-32 flex items-center justify-center text-[#333] text-sm font-mono">
                NO POSITIONS
              </div>
            )}
          </div>
        </div>

        {/* Recent Trades */}
        <div className="lg:col-span-2">
          <div className="bg-[#111111] border border-[#1e1e1e] rounded-lg p-4">
            <p className="text-xs font-mono text-[#555] uppercase tracking-wider mb-3">
              Recent Trades
            </p>
            <div className="overflow-x-auto">
              <table className="w-full text-xs font-mono">
                <thead>
                  <tr className="text-[#444] border-b border-[#1a1a1a]">
                    <th className="text-left py-2 pr-3">Time</th>
                    <th className="text-left py-2 pr-3">Symbol</th>
                    <th className="text-left py-2 pr-3">Side</th>
                    <th className="text-right py-2 pr-3">Price</th>
                    <th className="text-right py-2">P&L</th>
                  </tr>
                </thead>
                <tbody>
                  {initialTrades.slice(0, 10).map((trade) => (
                    <tr
                      key={trade.id}
                      className="border-b border-[#141414] hover:bg-[#141414] transition-colors"
                    >
                      <td className="py-2 pr-3 text-[#444]">{formatDateTime(trade.timestamp)}</td>
                      <td className="py-2 pr-3 text-[#aaa]">{trade.symbol}</td>
                      <td className="py-2 pr-3">
                        <span
                          className={
                            trade.side === 'BUY'
                              ? 'text-[#00ff88]'
                              : 'text-[#ff3366]'
                          }
                        >
                          {trade.side}
                        </span>
                      </td>
                      <td className="py-2 pr-3 text-right text-[#aaa]">
                        {formatCurrency(trade.price)}
                      </td>
                      <td className={`py-2 text-right ${pnlColor(trade.pnl)}`}>
                        {trade.pnl >= 0 ? '+' : ''}{formatCurrency(trade.pnl)}
                      </td>
                    </tr>
                  ))}
                  {!initialTrades.length && (
                    <tr>
                      <td colSpan={5} className="py-8 text-center text-[#333]">
                        NO TRADES
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </WebSocketProvider>
  );
}
