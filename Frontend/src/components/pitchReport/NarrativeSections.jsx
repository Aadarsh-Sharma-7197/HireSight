import { Globe2, Star, BarChart3, Handshake } from "lucide-react";

const SECTIONS = [
  { key: "overview",        label: "Overview",          icon: Globe2,    accent: "border-feat-blue",   iconBg: "bg-feat-blue/10",   iconColor: "text-feat-blue"   },
  { key: "domainStrengths", label: "Domain Strengths",  icon: Star,      accent: "border-feat-amber",  iconBg: "bg-warning-subtle", iconColor: "text-feat-amber"  },
  { key: "readinessInsight",label: "Readiness Insight", icon: BarChart3, accent: "border-success",     iconBg: "bg-success-subtle", iconColor: "text-success"     },
  { key: "callToAction",    label: "Invitation",        icon: Handshake, accent: "border-feat-purple", iconBg: "bg-feat-purple/10", iconColor: "text-feat-purple" },
];

export default function NarrativeSections({ narrative }) {
  if (!narrative) return null;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {SECTIONS.map(({ key, label, icon: Icon, accent, iconBg, iconColor }) => (
        <div
          key={key}
          className={`bg-surface rounded-[var(--radius-xl)] border border-border border-l-2 ${accent} p-5 hover:shadow-[var(--shadow-md)] transition-all duration-200`}
        >
          <div className="flex items-center gap-2.5 mb-3">
            <div className={`w-7 h-7 rounded-[var(--radius-sm)] ${iconBg} flex items-center justify-center shrink-0`}>
              <Icon className={`w-3.5 h-3.5 ${iconColor}`} />
            </div>
            <p className={`text-[10px] font-bold uppercase tracking-widest ${iconColor}`}>{label}</p>
          </div>
          <p className="text-sm text-text leading-relaxed">{narrative[key]}</p>
        </div>
      ))}
    </div>
  );
}