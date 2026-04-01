import type { PortfolioState, Trade, PerformanceMetrics, RegimeState } from './types';

const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';

async function fetchApi<T>(path: string): Promise<T> {
  const res = await fetch(`${API_BASE}${path}`, {
    next: { revalidate: 0 },
    headers: { 'Content-Type': 'application/json' },
  });
  if (!res.ok) {
    throw new Error(`API error ${res.status}: ${path}`);
  }
  return res.json() as Promise<T>;
}

export const api = {
  getPortfolio: () => fetchApi<PortfolioState>('/api/portfolio'),
  getTrades: (limit = 50) => fetchApi<Trade[]>(`/api/trades?limit=${limit}`),
  getPerformance: () => fetchApi<PerformanceMetrics>('/api/performance'),
  getRegime: () => fetchApi<RegimeState>('/api/regime'),
};

export const WS_URL = (process.env.NEXT_PUBLIC_WS_URL || 'ws://localhost:8000') + '/ws/live';
