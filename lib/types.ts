export type RegimeType = 'TRENDING' | 'MEAN_REVERTING' | 'HIGH_VOL' | 'RANGING';

export interface PortfolioState {
  total_equity: number;
  cash: number;
  unrealized_pnl: number;
  realized_pnl: number;
  total_return_pct: number;
  positions: Position[];
  last_updated: string;
}

export interface Position {
  symbol: string;
  quantity: number;
  entry_price: number;
  current_price: number;
  unrealized_pnl: number;
  unrealized_pnl_pct: number;
  side: 'long' | 'short';
}

export interface Trade {
  id: string;
  timestamp: string;
  symbol: string;
  side: 'BUY' | 'SELL';
  quantity: number;
  price: number;
  pnl: number;
  pnl_pct: number;
  regime: RegimeType;
  strategy: 'MeanRev' | 'Momentum';
}

export interface PerformanceMetrics {
  sharpe_ratio: number;
  sharpe_30d: number;
  sharpe_90d: number;
  max_drawdown: number;
  current_drawdown: number;
  total_return_pct: number;
  win_rate: number;
  profit_factor: number;
  total_trades: number;
  equity_curve: EquityPoint[];
  daily_returns: DailyReturn[];
  regime_performance: RegimePerformance[];
}

export interface EquityPoint {
  timestamp: string;
  equity: number;
  drawdown: number;
}

export interface DailyReturn {
  date: string;
  return_pct: number;
  cumulative_pct: number;
}

export interface RegimePerformance {
  regime: RegimeType;
  return_pct: number;
  trade_count: number;
  win_rate: number;
  bar_ratio: number;
}

export interface RegimeState {
  current: RegimeType;
  confidence: number;
  adx: number;
  atr_pct: number;
  signal: {
    meanrev: number;
    momentum: number;
    combined: number;
    position_scale: number;
  };
  last_updated: string;
}

export interface LiveUpdate {
  type: 'pnl' | 'position' | 'trade' | 'regime';
  timestamp: string;
  data: PortfolioState | RegimeState | Trade;
}
