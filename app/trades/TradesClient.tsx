'use client';

import { useState, useMemo } from 'react';
import type { Trade, RegimeType } from '@/lib/types';
import { formatCurrency, formatDateTime, pnlColor, regimeBg, regimeLabel } from '@/lib/utils';

interface Props {
  initialTrades: Trade[];
}

type SortKey = 'timestamp' | 'pnl' | 'price' | 'symbol';
type SortDir = 'asc' | 'desc';

const REGIME_OPTIONS: Array<{ value: '' | RegimeType; label: string }> = [
  { value: '', label: 'All Regimes' },
  { value: 'TRENDING', label: 'Trending' },
  { value: 'MEAN_REVERTING', label: 'Mean Rev' },
  { value: 'HIGH_VOL', label: 'High Vol' },
];

const SIDE_OPTIONS = [
  { value: '', label: 'All Sides' },
  { value: 'BUY', label: 'Buy' },
  { value: 'SELL', label: 'Sell' },
];

export function TradesClient({ initialTrades }: Props) {
  const [search, setSearch] = useState('');
  const [regimeFilter, setRegimeFilter] = useState<'' | RegimeType>('');
  const [sideFilter, setSideFilter] = useState<'' | 'BUY' | 'SELL'>('');
  const [sortKey, setSortKey] = useState<SortKey>('timestamp');
  const [sortDir, setSortDir] = useState<SortDir>('desc');

  const filtered = useMemo(() => {
    let data = [...initialTrades];
    if (search) {
      data = data.filter((t) => t.symbol.toLowerCase().includes(search.toLowerCase()));
    }
    if (regimeFilter) {
      data = data.filter((t) => t.regime === regimeFilter);
    }
    if (sideFilter) {
      data = data.filter((t) => t.side === sideFilter);
    }
    data.sort((a, b) => {
      let va: number | string;
      let vb: number | string;
      if (sortKey === 'timestamp') {
        va = a.timestamp;
        vb = b.timestamp;
      } else if (sortKey === 'pnl') {
        va = a.pnl;
        vb = b.pnl;
      } else if (sortKey === 'price') {
        va = a.price;
        vb = b.price;
      } else {
        va = a.symbol;
        vb = b.symbol;
      }
      if (va < vb) return sortDir === 'asc' ? -1 : 1;
      if (va > vb) return sortDir === 'asc' ? 1 : -1;
      return 0;
    });
    return data;
  }, [initialTrades, search, regimeFilter, sideFilter, sortKey, sortDir]);

  const totalPnl = useMemo(() => filtered.reduce((s, t) => s + t.pnl, 0), [filtered]);
  const winCount = useMemo(() => filtered.filter((t) => t.pnl > 0).length, [filtered]);
  const winRate = filtered.length ? (winCount / filtered.length) * 100 : 0;

  function toggleSort(key: SortKey) {
    if (sortKey === key) {
      setSortDir((d) => (d === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortKey(key);
      setSortDir('desc');
    }
  }

  function SortIcon({ col }: { col: SortKey }) {
    if (sortKey !== col) return <span className="text-[#333] ml-1">↕</span>;
    return <span className="text-[#00ff88] ml-1">{sortDir === 'asc' ? '↑' : '↓'}</span>;
  }

  return (
    <div>
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-lg font-mono font-medium text-[#e8e8e8]">Trade History</h1>
          <p className="text-xs font-mono text-[#444] mt-0.5">{initialTrades.length} trades</p>
        </div>
        {/* Summary */}
        <div className="flex items-center gap-4 text-xs font-mono">
          <div className="text-center">
            <p className="text-[#444]">Total P&L</p>
            <p className={pnlColor(totalPnl)}>
              {totalPnl >= 0 ? '+' : ''}{formatCurrency(totalPnl)}
            </p>
          </div>
          <div className="text-center">
            <p className="text-[#444]">Win Rate</p>
            <p className={winRate >= 50 ? 'text-[#00ff88]' : 'text-[#ff3366]'}>
              {winRate.toFixed(1)}%
            </p>
          </div>
          <div className="text-center">
            <p className="text-[#444]">Showing</p>
            <p className="text-[#aaa]">{filtered.length}</p>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-2 mb-4">
        <input
          type="text"
          placeholder="Search symbol..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="bg-[#111] border border-[#222] rounded px-3 py-1.5 text-xs font-mono text-[#aaa] placeholder-[#333] focus:outline-none focus:border-[#333] w-36"
        />
        <select
          value={regimeFilter}
          onChange={(e) => setRegimeFilter(e.target.value as '' | RegimeType)}
          className="bg-[#111] border border-[#222] rounded px-3 py-1.5 text-xs font-mono text-[#aaa] focus:outline-none focus:border-[#333]"
        >
          {REGIME_OPTIONS.map((o) => (
            <option key={o.value} value={o.value}>{o.label}</option>
          ))}
        </select>
        <select
          value={sideFilter}
          onChange={(e) => setSideFilter(e.target.value as '' | 'BUY' | 'SELL')}
          className="bg-[#111] border border-[#222] rounded px-3 py-1.5 text-xs font-mono text-[#aaa] focus:outline-none focus:border-[#333]"
        >
          {SIDE_OPTIONS.map((o) => (
            <option key={o.value} value={o.value}>{o.label}</option>
          ))}
        </select>
      </div>

      {/* Table */}
      <div className="bg-[#111111] border border-[#1e1e1e] rounded-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-xs font-mono">
            <thead className="border-b border-[#1a1a1a] bg-[#0d0d0d]">
              <tr className="text-[#444]">
                <th
                  className="text-left px-4 py-3 cursor-pointer hover:text-[#888]"
                  onClick={() => toggleSort('timestamp')}
                >
                  Time <SortIcon col="timestamp" />
                </th>
                <th
                  className="text-left px-4 py-3 cursor-pointer hover:text-[#888]"
                  onClick={() => toggleSort('symbol')}
                >
                  Symbol <SortIcon col="symbol" />
                </th>
                <th className="text-left px-4 py-3">Side</th>
                <th className="text-left px-4 py-3">Strategy</th>
                <th className="text-left px-4 py-3">Regime</th>
                <th className="text-right px-4 py-3">Qty</th>
                <th
                  className="text-right px-4 py-3 cursor-pointer hover:text-[#888]"
                  onClick={() => toggleSort('price')}
                >
                  Price <SortIcon col="price" />
                </th>
                <th
                  className="text-right px-4 py-3 cursor-pointer hover:text-[#888]"
                  onClick={() => toggleSort('pnl')}
                >
                  P&L <SortIcon col="pnl" />
                </th>
                <th className="text-right px-4 py-3">P&L %</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((trade, i) => (
                <tr
                  key={trade.id}
                  className={`border-b border-[#141414] hover:bg-[#141414] transition-colors ${
                    i % 2 === 0 ? '' : 'bg-[#0d0d0d]'
                  }`}
                >
                  <td className="px-4 py-2.5 text-[#444]">{formatDateTime(trade.timestamp)}</td>
                  <td className="px-4 py-2.5 text-[#aaa]">{trade.symbol}</td>
                  <td className="px-4 py-2.5">
                    <span
                      className={`px-1.5 py-0.5 rounded text-[10px] ${
                        trade.side === 'BUY'
                          ? 'bg-[#00ff88]/10 text-[#00ff88]'
                          : 'bg-[#ff3366]/10 text-[#ff3366]'
                      }`}
                    >
                      {trade.side}
                    </span>
                  </td>
                  <td className="px-4 py-2.5 text-[#666]">{trade.strategy}</td>
                  <td className="px-4 py-2.5">
                    <span className={`px-1.5 py-0.5 rounded border text-[10px] ${regimeBg(trade.regime)}`}>
                      {regimeLabel(trade.regime)}
                    </span>
                  </td>
                  <td className="px-4 py-2.5 text-right text-[#666]">
                    {trade.quantity.toFixed(4)}
                  </td>
                  <td className="px-4 py-2.5 text-right text-[#aaa]">
                    {formatCurrency(trade.price)}
                  </td>
                  <td className={`px-4 py-2.5 text-right ${pnlColor(trade.pnl)}`}>
                    {trade.pnl >= 0 ? '+' : ''}{formatCurrency(trade.pnl)}
                  </td>
                  <td className={`px-4 py-2.5 text-right ${pnlColor(trade.pnl_pct)}`}>
                    {trade.pnl_pct >= 0 ? '+' : ''}{trade.pnl_pct.toFixed(2)}%
                  </td>
                </tr>
              ))}
              {!filtered.length && (
                <tr>
                  <td colSpan={9} className="px-4 py-12 text-center text-[#333]">
                    NO TRADES FOUND
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
