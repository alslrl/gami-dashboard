'use client';

import { useDashboardStore } from '@/lib/store';

export function LiveIndicator() {
  const isConnected = useDashboardStore((s) => s.isConnected);
  const lastUpdate = useDashboardStore((s) => s.lastUpdate);

  return (
    <div className="flex items-center gap-2">
      <span
        className={`inline-block w-2 h-2 rounded-full ${
          isConnected ? 'bg-[#00ff88] animate-pulse' : 'bg-[#444]'
        }`}
      />
      <span className="text-xs font-mono text-[#555]">
        {isConnected ? 'LIVE' : 'OFFLINE'}
      </span>
      {lastUpdate && (
        <span className="hidden md:inline text-xs font-mono text-[#333]">
          {new Date(lastUpdate).toLocaleTimeString('ko-KR', {
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit',
            hour12: false,
          })}
        </span>
      )}
    </div>
  );
}
