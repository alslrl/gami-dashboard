import { api } from '@/lib/api';
import { DashboardClient } from '@/components/dashboard/DashboardClient';
import type { PortfolioState, PerformanceMetrics, RegimeState, Trade } from '@/lib/types';

export const revalidate = 30;

async function getData() {
  const results = await Promise.allSettled([
    api.getPortfolio(),
    api.getPerformance(),
    api.getRegime(),
    api.getTrades(20),
  ]);

  return {
    portfolio: results[0].status === 'fulfilled' ? results[0].value as PortfolioState : null,
    performance: results[1].status === 'fulfilled' ? results[1].value as PerformanceMetrics : null,
    regime: results[2].status === 'fulfilled' ? results[2].value as RegimeState : null,
    trades: results[3].status === 'fulfilled' ? results[3].value as Trade[] : [],
  };
}

export default async function DashboardPage() {
  const { portfolio, performance, regime, trades } = await getData();

  return (
    <DashboardClient
      initialPortfolio={portfolio}
      initialPerformance={performance}
      initialRegime={regime}
      initialTrades={trades}
    />
  );
}
