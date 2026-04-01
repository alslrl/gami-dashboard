'use client';

import { PnLChart } from '@/components/charts/PnLChart';
import { DrawdownChart } from '@/components/charts/DrawdownChart';
import { ReturnsChart } from '@/components/charts/ReturnsChart';
import type { PerformanceMetrics } from '@/lib/types';
import { regimeColor, regimeLabel } from '@/lib/utils';

interface Props {
  perf: PerformanceMetrics | null;
}

interface MetricRowProps {
  label: string;
  value: string;
  valueClass?: string;
}

function MetricRow({ label, value, valueClass }: MetricRowProps) {
  return (
    <div className="flex items-center justify-between py-2 border-b border-[#141414]">
      <span className="text-xs font-mono text-[#555]">{label}</span>
      <span className={`text-sm font-mono ${valueClass ?? 'text-[#aaa]'}`}>{value}</span>
    </div>
  );
}

export function PerformanceClient({ perf }: Props) {
  if (!perf) {
    return (
      <div className="flex items-center justify-center h-64 text-[#333] text-sm font-mono">
        API UNAVAILABLE — START THE TRADING ENGINE
      </div>
    );
  }

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-lg font-mono font-medium text-[#e8e8e8]">Performance Analysis</h1>
        <p className="text-xs font-mono text-[#444] mt-0.5">{perf.total_trades} total trades</p>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
        {[
          {
            label: 'Sharpe (all)',
            value: perf.sharpe_ratio.toFixed(2),
            cls: perf.sharpe_ratio >= 1 ? 'text-[#00ff88]' : 'text-[#aaa]',
          },
          {
            label: 'Sharpe 30d',
            value: perf.sharpe_30d.toFixed(2),
            cls: perf.sharpe_30d >= 1 ? 'text-[#00ff88]' : 'text-[#aaa]',
          },
          {
            label: 'Max Drawdown',
            value: `-${(perf.max_drawdown * 100).toFixed(2)}%`,
            cls: 'text-[#ff3366]',
          },
          {
            label: 'Win Rate',
            value: `${(perf.win_rate * 100).toFixed(1)}%`,
            cls: perf.win_rate >= 0.5 ? 'text-[#00ff88]' : 'text-[#ff3366]',
          },
        ].map(({ label, value, cls }) => (
          <div key={label} className="bg-[#111111] border border-[#1e1e1e] rounded-lg p-4">
            <p className="text-xs font-mono text-[#555] uppercase tracking-wider mb-2">{label}</p>
            <p className={`text-2xl font-mono font-medium ${cls}`}>{value}</p>
          </div>
        ))}
      </div>

      {/* Equity Curve */}
      <div className="bg-[#111111] border border-[#1e1e1e] rounded-lg p-4 mb-4">
        <p className="text-xs font-mono text-[#555] uppercase tracking-wider mb-4">
          Equity Curve
        </p>
        <PnLChart data={perf.equity_curve} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-4">
        {/* Drawdown */}
        <div className="bg-[#111111] border border-[#1e1e1e] rounded-lg p-4">
          <p className="text-xs font-mono text-[#555] uppercase tracking-wider mb-4">
            Drawdown
          </p>
          <DrawdownChart data={perf.equity_curve} />
        </div>

        {/* Daily Returns */}
        <div className="bg-[#111111] border border-[#1e1e1e] rounded-lg p-4">
          <p className="text-xs font-mono text-[#555] uppercase tracking-wider mb-4">
            Daily Returns
          </p>
          <ReturnsChart data={perf.daily_returns} />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Regime Performance */}
        <div className="bg-[#111111] border border-[#1e1e1e] rounded-lg p-4">
          <p className="text-xs font-mono text-[#555] uppercase tracking-wider mb-4">
            Regime Performance
          </p>
          <div className="space-y-3">
            {perf.regime_performance.map((rp) => {
              const color = regimeColor(rp.regime);
              const barWidth = Math.min(Math.abs(rp.return_pct) * 5, 100);
              return (
                <div key={rp.regime}>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs font-mono" style={{ color }}>
                      {regimeLabel(rp.regime)}
                    </span>
                    <div className="flex items-center gap-3 text-xs font-mono text-[#555]">
                      <span>{rp.trade_count} trades</span>
                      <span
                        className={rp.return_pct >= 0 ? 'text-[#00ff88]' : 'text-[#ff3366]'}
                      >
                        {rp.return_pct >= 0 ? '+' : ''}{rp.return_pct.toFixed(2)}%
                      </span>
                    </div>
                  </div>
                  <div className="h-1.5 bg-[#1a1a1a] rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all"
                      style={{
                        width: `${barWidth}%`,
                        backgroundColor: color,
                        opacity: 0.7,
                      }}
                    />
                  </div>
                  <div className="flex justify-between mt-1 text-[10px] font-mono text-[#333]">
                    <span>Win: {(rp.win_rate * 100).toFixed(0)}%</span>
                    <span>Bars: {(rp.bar_ratio * 100).toFixed(0)}%</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Stats */}
        <div className="bg-[#111111] border border-[#1e1e1e] rounded-lg p-4">
          <p className="text-xs font-mono text-[#555] uppercase tracking-wider mb-4">
            Statistics
          </p>
          <div>
            <MetricRow
              label="Total Return"
              value={`${perf.total_return_pct >= 0 ? '+' : ''}${perf.total_return_pct.toFixed(2)}%`}
              valueClass={perf.total_return_pct >= 0 ? 'text-[#00ff88]' : 'text-[#ff3366]'}
            />
            <MetricRow label="Sharpe Ratio (90d)" value={perf.sharpe_90d.toFixed(2)} />
            <MetricRow
              label="Max Drawdown"
              value={`-${(perf.max_drawdown * 100).toFixed(2)}%`}
              valueClass="text-[#ff3366]"
            />
            <MetricRow
              label="Current Drawdown"
              value={`-${(perf.current_drawdown * 100).toFixed(2)}%`}
              valueClass={perf.current_drawdown > 0.05 ? 'text-[#ff3366]' : 'text-[#aaa]'}
            />
            <MetricRow
              label="Win Rate"
              value={`${(perf.win_rate * 100).toFixed(1)}%`}
              valueClass={perf.win_rate >= 0.5 ? 'text-[#00ff88]' : 'text-[#ff3366]'}
            />
            <MetricRow
              label="Profit Factor"
              value={perf.profit_factor.toFixed(2)}
              valueClass={perf.profit_factor >= 1.5 ? 'text-[#00ff88]' : 'text-[#aaa]'}
            />
            <MetricRow label="Total Trades" value={perf.total_trades.toString()} />
          </div>
        </div>
      </div>
    </div>
  );
}
