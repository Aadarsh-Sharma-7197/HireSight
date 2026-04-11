import { RadarChart, PolarGrid, PolarAngleAxis, Radar, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Cell } from "recharts";

const DIMENSION_LABELS = {
  technical: "Technical",
  communication: "Communication",
  problemSolving: "Problem Solving",
  attitude: "Attitude",
};

const SCORE_COLORS = {
  technical: "#3b82f6",
  communication: "#8b5cf6",
  problemSolving: "#f59e0b",
  attitude: "#10b981",
};

export default function FailurePatternCharts({ dimensionScores }) {
  if (!dimensionScores) return null;

  const barData = Object.entries(dimensionScores).map(([key, value]) => ({
    name: DIMENSION_LABELS[key],
    score: value,
    fill: SCORE_COLORS[key],
  }));

  const radarData = Object.entries(dimensionScores).map(([key, value]) => ({
    subject: DIMENSION_LABELS[key],
    score: value,
    fullMark: 5,
  }));

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
      <div className="bg-surface border border-border rounded-xl p-6 shadow-sm">
        <p className="text-xs font-semibold text-text-lighter uppercase tracking-wide mb-4">Average Scores by Dimension</p>
        <ResponsiveContainer width="100%" height={220}>
          <BarChart data={barData} margin={{ top: 5, right: 10, left: -20, bottom: 5 }}>
            <XAxis dataKey="name" tick={{ fontSize: 11, fill: "var(--color-text-lighter)" }} />
            <YAxis domain={[0, 5]} tick={{ fontSize: 11, fill: "var(--color-text-lighter)" }} />
            <Tooltip
              formatter={(val) => [`${val}/5`, "Score"]}
              contentStyle={{ borderRadius: "8px", border: "1px solid var(--color-border)", fontSize: "0.8rem" }}
            />
            <Bar dataKey="score" radius={[4, 4, 0, 0]}>
              {barData.map((entry, i) => <Cell key={i} fill={entry.fill} />)}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="bg-surface border border-border rounded-xl p-6 shadow-sm">
        <p className="text-xs font-semibold text-text-lighter uppercase tracking-wide mb-4">Skill Radar Overview</p>
        <ResponsiveContainer width="100%" height={220}>
          <RadarChart data={radarData}>
            <PolarGrid stroke="var(--color-border)" />
            <PolarAngleAxis dataKey="subject" tick={{ fontSize: 11, fill: "var(--color-text-lighter)" }} />
            <Radar name="Score" dataKey="score" stroke="#0d9373" fill="#0d9373" fillOpacity={0.2} strokeWidth={2} />
          </RadarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
