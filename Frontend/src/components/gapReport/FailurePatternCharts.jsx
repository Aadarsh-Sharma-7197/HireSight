import {
  RadarChart, PolarGrid, PolarAngleAxis, Radar, ResponsiveContainer,
  BarChart, Bar, XAxis, YAxis, Tooltip, Cell,
} from "recharts";

const DIMENSIONS = {
  technical:      { label: "Technical",       color: "#3b82f6" },
  communication:  { label: "Communication",   color: "#8b5cf6" },
  problemSolving: { label: "Problem Solving", color: "#f59e0b" },
  attitude:       { label: "Attitude",        color: "#10b981" },
};

function CustomBarTooltip({ active, payload }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-surface border border-border rounded-[var(--radius-md)] px-3 py-2 shadow-[var(--shadow-lg)]">
      <p className="text-xs font-semibold text-text">{payload[0].payload.name}</p>
      <p className="text-xs text-text-lighter mt-0.5">{payload[0].value} / 5</p>
    </div>
  );
}

function ScoreChip({ label, score, color }) {
  const pct = (score / 5) * 100;
  const level = score >= 4 ? "Strong" : score >= 3 ? "Average" : "Weak";
  const levelColor = score >= 4 ? "text-success" : score >= 3 ? "text-feat-amber" : "text-error";

  return (
    <div className="flex items-center gap-3 p-3 bg-surface-raised rounded-[var(--radius-lg)] border border-border">
      <div className="w-1 h-8 rounded-full shrink-0" style={{ background: color }} />
      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between mb-1.5">
          <span className="text-xs font-semibold text-text">{label}</span>
          <span className={`text-[10px] font-bold uppercase tracking-wide ${levelColor}`}>{level}</span>
        </div>
        <div className="h-1.5 bg-surface-tertiary rounded-full overflow-hidden">
          <div className="h-full rounded-full transition-all duration-700" style={{ width: `${pct}%`, background: color }} />
        </div>
      </div>
      <span className="text-sm font-bold font-mono text-text tabular-nums shrink-0">{score}<span className="text-text-lighter font-normal">/5</span></span>
    </div>
  );
}

export default function FailurePatternCharts({ dimensionScores }) {
  if (!dimensionScores) return null;

  const entries = Object.entries(dimensionScores);
  const barData = entries.map(([key, value]) => ({
    name: DIMENSIONS[key]?.label ?? key,
    score: value,
    color: DIMENSIONS[key]?.color ?? "#0d9373",
  }));
  const radarData = entries.map(([key, value]) => ({
    subject: DIMENSIONS[key]?.label ?? key,
    score: value,
    fullMark: 5,
  }));

  return (
    <div className="space-y-5">
      {/* Score chips */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {entries.map(([key, value]) => (
          <ScoreChip
            key={key}
            label={DIMENSIONS[key]?.label ?? key}
            score={value}
            color={DIMENSIONS[key]?.color ?? "#0d9373"}
          />
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="bg-surface border border-border rounded-[var(--radius-xl)] p-6 shadow-[var(--shadow-sm)]">
          <p className="label-caps text-text-lighter mb-5">Average Score by Dimension</p>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={barData} margin={{ top: 0, right: 8, left: -24, bottom: 0 }} barSize={28}>
              <XAxis
                dataKey="name"
                tick={{ fontSize: 10, fill: "var(--color-text-lighter)", fontWeight: 500 }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                domain={[0, 5]}
                ticks={[0, 1, 2, 3, 4, 5]}
                tick={{ fontSize: 10, fill: "var(--color-text-lighter)" }}
                axisLine={false}
                tickLine={false}
              />
              <Tooltip content={<CustomBarTooltip />} cursor={{ fill: "var(--color-surface-raised)" }} />
              <Bar dataKey="score" radius={[4, 4, 0, 0]}>
                {barData.map((entry, i) => (
                  <Cell key={i} fill={entry.color} fillOpacity={0.85} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-surface border border-border rounded-[var(--radius-xl)] p-6 shadow-[var(--shadow-sm)]">
          <p className="label-caps text-text-lighter mb-5">Skill Radar Overview</p>
          <ResponsiveContainer width="100%" height={200}>
            <RadarChart data={radarData} margin={{ top: 8, right: 24, bottom: 8, left: 24 }}>
              <PolarGrid stroke="var(--color-border)" />
              <PolarAngleAxis
                dataKey="subject"
                tick={{ fontSize: 10, fill: "var(--color-text-lighter)", fontWeight: 500 }}
              />
              <Radar
                name="Score"
                dataKey="score"
                stroke="#0d9373"
                fill="#0d9373"
                fillOpacity={0.15}
                strokeWidth={2}
                dot={{ fill: "#0d9373", r: 3 }}
              />
            </RadarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}