import { api } from '@/lib/api';
import { TradesClient } from './TradesClient';
import type { Trade } from '@/lib/types';

export const revalidate = 10;

export default async function TradesPage() {
  let trades: Trade[] = [];
  try {
    trades = await api.getTrades(200);
  } catch {
    // API not available
  }

  return <TradesClient initialTrades={trades} />;
}
