'use client';

import { create } from 'zustand';
import type { PortfolioState, RegimeState, Trade, LiveUpdate } from './types';

interface DashboardStore {
  portfolio: PortfolioState | null;
  regime: RegimeState | null;
  recentTrades: Trade[];
  isConnected: boolean;
  lastUpdate: string | null;

  setPortfolio: (p: PortfolioState) => void;
  setRegime: (r: RegimeState) => void;
  addTrade: (t: Trade) => void;
  setConnected: (v: boolean) => void;
  handleLiveUpdate: (update: LiveUpdate) => void;
}

export const useDashboardStore = create<DashboardStore>((set) => ({
  portfolio: null,
  regime: null,
  recentTrades: [],
  isConnected: false,
  lastUpdate: null,

  setPortfolio: (portfolio) => set({ portfolio, lastUpdate: new Date().toISOString() }),
  setRegime: (regime) => set({ regime }),
  addTrade: (trade) =>
    set((state) => ({
      recentTrades: [trade, ...state.recentTrades].slice(0, 100),
    })),
  setConnected: (isConnected) => set({ isConnected }),

  handleLiveUpdate: (update) => {
    set((state) => {
      const next: Partial<DashboardStore> = { lastUpdate: update.timestamp };
      if (update.type === 'pnl' || update.type === 'position') {
        next.portfolio = update.data as PortfolioState;
      } else if (update.type === 'regime') {
        next.regime = update.data as RegimeState;
      } else if (update.type === 'trade') {
        const trade = update.data as Trade;
        next.recentTrades = [trade, ...state.recentTrades].slice(0, 100);
      }
      return next;
    });
  },
}));
