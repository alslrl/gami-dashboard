'use client';

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from 'recharts';
import type { DailyReturn } from '@/lib/types';

interface Props {
  data: DailyReturn[];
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
  const v = payload[0].value;
  return (
    <div className="bg-[#141414] border border-[#2a2a2a] rounded p-3 text-xs font-mono">
      <p className="text-[#555] mb-1">{label}</p>
      <p className={v >= 0 ? 'text-[#00ff88]' : 'text-[#ff3366]'}>
        {v >= 0 ? '+' : ''}{v.toFixed(2)}%
      </p>
    </div>
  );
}

export function ReturnsChart({ data }: Props) {
  if (!data.length) {
    return (
      <div className="h-48 flex items-center justify-center text-[#333] text-sm font-mono">
        NO DATA
      </div>
    );
  }

  return (
    <ResponsiveContainer width="100%" height={180}>
      <BarChart data={data} margin={{ top: 4, right: 4, left: 0, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#1a1a1a" vertical={false} />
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
          tickFormatter={(v) => `${v}%`}
          width={40}
        />
        <Tooltip content={<CustomTooltip />} />
        <Bar dataKey="return_pct" radius={[2, 2, 0, 0]} maxBarSize={12}>
          {data.map((entry, i) => (
            <Cell
              key={i}
              fill={entry.return_pct >= 0 ? '#00ff88' : '#ff3366'}
              fillOpacity={0.8}
            />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
}
