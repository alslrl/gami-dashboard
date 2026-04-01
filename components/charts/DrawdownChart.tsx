'use client';

import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import type { EquityPoint } from '@/lib/types';
import { formatDate } from '@/lib/utils';

interface Props {
  data: EquityPoint[];
}

function CustomTooltip({
  active,
  payload,
  label,
}: {
  active?: boolean;
  payload?: Array<{ value: number }>;
  label?: string;
}) {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-[#141414] border border-[#2a2a2a] rounded p-3 text-xs font-mono">
      <p className="text-[#555] mb-1">{label}</p>
      <p className="text-[#ff3366]">{payload[0].value.toFixed(2)}%</p>
    </div>
  );
}

export function DrawdownChart({ data }: Props) {
  if (!data.length) {
    return (
      <div className="h-48 flex items-center justify-center text-[#333] text-sm font-mono">
        NO DATA
      </div>
    );
  }

  const formatted = data.map((d) => ({
    ...d,
    date: formatDate(d.timestamp),
    drawdown_pct: -(d.drawdown * 100),
  }));

  return (
    <ResponsiveContainer width="100%" height={180}>
      <AreaChart data={formatted} margin={{ top: 4, right: 4, left: 0, bottom: 0 }}>
        <defs>
          <linearGradient id="ddGradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#ff3366" stopOpacity={0.2} />
            <stop offset="95%" stopColor="#ff3366" stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" stroke="#1a1a1a" />
        <XAxis
          dataKey="date"
          tick={{ fill: '#444', fontSize: 10, fontFamily: 'monospace' }}
          axisLine={false}
          tickLine={false}
          interval="preserveStartEnd"
        />
        <YAxis
          tick={{ fill: '#444', fontSize: 10, fontFamily: 'monospace' }}
          axisLine={false}
          tickLine={false}
          tickFormatter={(v) => `${v.toFixed(0)}%`}
          width={40}
        />
        <Tooltip content={<CustomTooltip />} />
        <Area
          type="monotone"
          dataKey="drawdown_pct"
          stroke="#ff3366"
          strokeWidth={1.5}
          fill="url(#ddGradient)"
          dot={false}
          activeDot={{ r: 3, fill: '#ff3366', strokeWidth: 0 }}
        />
      </AreaChart>
    </ResponsiveContainer>
  );
}
