import { Globe2, Star, BarChart3, Handshake } from "lucide-react";

const sections = [
  { key: "overview", label: "Overview", icon: Globe2, color: "text-feat-blue", border: "border-feat-blue/30", bg: "bg-feat-blue/5" },
  { key: "domainStrengths", label: "Domain Strengths", icon: Star, color: "text-feat-amber", border: "border-feat-amber/30", bg: "bg-feat-amber/5" },
  { key: "readinessInsight", label: "Readiness Insight", icon: BarChart3, color: "text-success", border: "border-success/30", bg: "bg-success-subtle" },
  { key: "callToAction", label: "Invitation", icon: Handshake, color: "text-feat-purple", border: "border-feat-purple/30", bg: "bg-feat-purple/5" },
];

export default function NarrativeSections({ narrative }) {
  if (!narrative) return null;
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {sections.map(({ key, label, icon: Icon, color, border, bg }) => (
        <div key={key} className={`rounded-xl border ${border} ${bg} p-5`}>
          <div className="flex items-center gap-2 mb-3">
            <Icon className={`w-4 h-4 ${color}`} />
            <p className={`text-xs font-semibold uppercase tracking-wide ${color}`}>{label}</p>
          </div>
          <p className="text-sm text-text leading-relaxed">{narrative[key]}</p>
        </div>
      ))}
    </div>
  );
}
