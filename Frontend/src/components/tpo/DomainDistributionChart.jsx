import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts";

const COLORS = ["#0d9373","#8b5cf6","#3b82f6","#f59e0b","#10b981","#ef4444","#ec4899","#06b6d4","#f97316","#84cc16"];

function CustomTooltip({ active, payload }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-surface border border-border rounded-[var(--radius-md)] px-3 py-2 shadow-[var(--shadow-lg)]">
      <p className="text-xs font-semibold text-text">{payload[0].name}</p>
      <p className="text-xs text-text-lighter mt-0.5">{payload[0].value} students · {payload[0].payload.percentage}%</p>
    </div>
  );
}

export default function DomainDistributionChart({ data, loading }) {
  if (loading) return <div className="h-72 skeleton rounded-[var(--radius-xl)]" />;

  if (!data?.length) return (
    <div className="h-72 bg-surface rounded-[var(--radius-xl)] border border-border flex flex-col items-center justify-center gap-2">
      <div className="w-10 h-10 rounded-full bg-surface-raised border border-border flex items-center justify-center">
        <span className="text-text-lighter text-lg">—</span>
      </div>
      <p className="text-sm text-text-lighter">No domain data yet</p>
      <p className="text-xs text-text-lighter">Students need to complete Career DNA</p>
    </div>
  );

  return (
    <div className="bg-surface rounded-[var(--radius-xl)] border border-border p-6 shadow-[var(--shadow-sm)] h-full">
      <div className="flex items-center justify-between mb-5">
        <div>
          <h3 className="text-sm font-semibold font-display text-text">Domain Split</h3>
          <p className="text-xs text-text-lighter mt-0.5">{data.length} active domains</p>
        </div>
      </div>

      <ResponsiveContainer width="100%" height={180}>
        <PieChart>
          <Pie
            data={data}
            dataKey="count"
            nameKey="name"
            cx="50%"
            cy="50%"
            innerRadius={48}
            outerRadius={80}
            paddingAngle={2}
            strokeWidth={0}
          >
            {data.map((_, i) => (
              <Cell key={i} fill={COLORS[i % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip content={<CustomTooltip />} />
        </PieChart>
      </ResponsiveContainer>

      {/* Custom legend */}
      <div className="mt-4 space-y-1.5 max-h-28 overflow-y-auto pr-1">
        {data.map((d, i) => (
          <div key={d.name} className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full shrink-0" style={{ background: COLORS[i % COLORS.length] }} />
            <span className="text-xs text-text-lighter truncate flex-1">{d.name}</span>
            <span className="text-xs font-mono text-text shrink-0 tabular-nums">{d.count}</span>
          </div>
        ))}
      </div>
    </div>
  );
}