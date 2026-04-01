interface StatCardProps {
  label: string;
  value: string | React.ReactNode;
  sub?: string;
  valueClass?: string;
}

export function StatCard({ label, value, sub, valueClass }: StatCardProps) {
  return (
    <div className="bg-[#111111] border border-[#1e1e1e] rounded-lg p-4">
      <p className="text-xs font-mono text-[#555] uppercase tracking-wider mb-2">{label}</p>
      <div className={`text-2xl font-mono font-medium ${valueClass ?? 'text-[#e8e8e8]'}`}>
        {value}
      </div>
      {sub && (
        <p className="text-xs font-mono text-[#444] mt-1">{sub}</p>
      )}
    </div>
  );
}
