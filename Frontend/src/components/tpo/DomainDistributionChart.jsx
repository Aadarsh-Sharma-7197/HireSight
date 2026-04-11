import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from "recharts";

const COLORS = ["#0d9373", "#8b5cf6", "#3b82f6", "#f59e0b", "#10b981", "#ef4444", "#ec4899", "#06b6d4", "#f97316", "#84cc16"];

export default function DomainDistributionChart({ data, loading }) {
  if (loading) return <div className="h-64 skeleton rounded-xl" />;
  if (!data?.length) return (
    <div className="h-64 bg-surface rounded-xl border border-border flex items-center justify-center">
      <p className="text-text-lighter text-sm">No domain data available yet.</p>
    </div>
  );

  return (
    <div className="bg-surface rounded-xl border border-border p-6 shadow-sm">
      <h3 className="text-base font-semibold font-display text-text mb-4">Domain Distribution</h3>
      <ResponsiveContainer width="100%" height={260}>
        <PieChart>
          <Pie data={data} dataKey="count" nameKey="name" cx="50%" cy="50%" outerRadius={90} paddingAngle={3}>
            {data.map((_, i) => (
              <Cell key={i} fill={COLORS[i % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip
            formatter={(value, name) => [`${value} students`, name]}
            contentStyle={{ borderRadius: "8px", border: "1px solid var(--color-border)", fontSize: "0.8rem" }}
          />
          <Legend iconType="circle" iconSize={8} wrapperStyle={{ fontSize: "0.8rem", paddingTop: "12px" }} />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}
