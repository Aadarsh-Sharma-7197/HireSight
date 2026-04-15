import {
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  Radar,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Cell,
} from "recharts";
import Card, { CardHeader, CardTitle, CardContent } from "../ui/Card";

const DIMENSIONS = {
  technical: { label: "Technical", color: "#3b82f6", bgColor: "bg-blue-500" },
  communication: {
    label: "Communication",
    color: "#8b5cf6",
    bgColor: "bg-purple-500",
  },
  problemSolving: {
    label: "Problem Solving",
    color: "#f59e0b",
    bgColor: "bg-amber-500",
  },
  attitude: { label: "Attitude", color: "#10b981", bgColor: "bg-emerald-500" },
};

function CustomBarTooltip({ active, payload }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-white border border-border rounded-xl px-3 py-2 shadow-lg">
      <p className="text-xs font-bold text-text">{payload[0].payload.name}</p>
      <p className="text-xs text-text-muted mt-0.5 font-semibold">
        {payload[0].value} / 5
      </p>
    </div>
  );
}

function ScoreChip({ label, score, color }) {
  const pct = (score / 5) * 100;
  const level = score >= 4 ? "Strong" : score >= 3 ? "Average" : "Weak";

  return (
    <div className="flex items-center gap-3 p-4 bg-white rounded-xl border border-border shadow-sm hover:shadow-md transition-shadow h-full">
      <div
        className="w-1 h-full min-h-[48px] rounded-full shrink-0 self-stretch"
        style={{ backgroundColor: color }}
      />
      <div className="flex-1 min-w-0 overflow-hidden">
        <div className="flex flex-col gap-1 mb-2">
          <span className="text-sm font-bold text-text truncate">{label}</span>
          <span className="text-[10px] font-bold uppercase tracking-wide px-1.5 py-0.5 rounded bg-surface-muted w-fit">
            {level}
          </span>
        </div>
        <div className="h-2 bg-surface-muted rounded-full overflow-hidden">
          <div
            className="h-full rounded-full transition-all duration-700"
            style={{ width: `${pct}%`, backgroundColor: color }}
          />
        </div>
      </div>
      <div className="shrink-0 pl-2">
        <span className="text-lg font-bold font-tabular text-text">
          {score}
        </span>
        <span className="text-xs text-text-muted">/5</span>
      </div>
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
    <div className="space-y-8">
      {/* Score chips */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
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
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="border-none shadow-xl bg-white">
          <CardHeader border={true} className="pb-4">
            <CardTitle className="text-sm">
              Average Score by Dimension
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-2">
            <ResponsiveContainer width="100%" height={220}>
              <BarChart
                data={barData}
                margin={{ top: 10, right: 16, left: -16, bottom: 0 }}
                barSize={32}
              >
                <XAxis
                  dataKey="name"
                  tick={{ fontSize: 11, fill: "#64748b", fontWeight: 600 }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis
                  domain={[0, 5]}
                  ticks={[0, 1, 2, 3, 4, 5]}
                  tick={{ fontSize: 11, fill: "#64748b", fontWeight: 600 }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip
                  content={<CustomBarTooltip />}
                  cursor={{ fill: "#f1f5f9" }}
                />
                <Bar dataKey="score" radius={[6, 6, 0, 0]}>
                  {barData.map((entry, i) => (
                    <Cell key={i} fill={entry.color} fillOpacity={0.85} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="border-none shadow-xl bg-white">
          <CardHeader border={true} className="pb-4">
            <CardTitle className="text-sm">Skill Radar Overview</CardTitle>
          </CardHeader>
          <CardContent className="pt-2">
            <ResponsiveContainer width="100%" height={220}>
              <RadarChart
                data={radarData}
                margin={{ top: 16, right: 32, bottom: 16, left: 32 }}
              >
                <PolarGrid stroke="#e2e8f0" />
                <PolarAngleAxis
                  dataKey="subject"
                  tick={{ fontSize: 11, fill: "#64748b", fontWeight: 600 }}
                />
                <Radar
                  name="Score"
                  dataKey="score"
                  stroke="#0d9373"
                  fill="#0d9373"
                  fillOpacity={0.15}
                  strokeWidth={2}
                  dot={{ fill: "#0d9373", r: 4 }}
                />
              </RadarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
