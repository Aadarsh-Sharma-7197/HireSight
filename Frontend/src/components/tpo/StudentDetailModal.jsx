import { X, Dna, Trophy, Map, Brain, ExternalLink, BadgeCheck } from "lucide-react";
import { clsx } from "clsx";

function SectionHeader({ icon: Icon, label, color }) {
  return (
    <div className="flex items-center gap-2 mb-3">
      <div className={clsx("w-6 h-6 rounded-[var(--radius-sm)] flex items-center justify-center", `bg-current/10`)}>
        <Icon className={clsx("w-3.5 h-3.5", color)} />
      </div>
      <p className={clsx("text-[10px] font-bold uppercase tracking-widest", color)}>{label}</p>
    </div>
  );
}

export default function StudentDetailModal({ student, detail, loading, onClose }) {
  if (!student) return null;

  return (
    <div className="fixed inset-0 flex items-center justify-end p-4 sm:p-0" style={{ zIndex: 300 }}>
      <div className="absolute inset-0 bg-surface-dark/50 backdrop-blur-sm" onClick={onClose} />

      <div className="relative bg-surface h-full sm:h-[calc(100vh-0px)] w-full max-w-[420px] flex flex-col shadow-[var(--shadow-2xl)] border-l border-border animate-[slide-down_0.35s_ease-out]">

        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-border bg-surface shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-linear-to-br from-feat-purple/20 to-accent/20 flex items-center justify-center border border-border shrink-0">
              <span className="text-sm font-bold font-display text-feat-purple">{student.name?.charAt(0)?.toUpperCase()}</span>
            </div>
            <div>
              <h2 className="font-bold text-text font-display text-sm tracking-tight">{student.name}</h2>
              <p className="text-[11px] text-text-lighter">{student.email}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-[var(--radius-md)] flex items-center justify-center hover:bg-surface-raised text-text-lighter hover:text-text transition-all duration-150 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-6 py-6 space-y-6">
          {loading ? (
            <div className="space-y-4">
              {[...Array(4)].map((_, i) => <div key={i} className="h-14 skeleton rounded-[var(--radius-lg)]" />)}
            </div>
          ) : !detail ? (
            <div className="flex flex-col items-center justify-center py-16 text-center">
              <div className="w-14 h-14 rounded-[var(--radius-xl)] bg-surface-raised border border-border flex items-center justify-center mb-4">
                <Dna className="w-6 h-6 text-text-lighter" />
              </div>
              <p className="text-sm font-semibold text-text mb-1">No Career DNA report</p>
              <p className="text-xs text-text-lighter max-w-[200px]">This student hasn't completed the Career DNA assessment yet.</p>
            </div>
          ) : (
            <>
              {/* Domain fit */}
              <div className="rounded-[var(--radius-xl)] border border-accent/20 bg-accent-lighter overflow-hidden">
                <div className="px-5 py-4">
                  <p className="text-[10px] font-bold text-accent uppercase tracking-widest mb-1.5">Top Domain Match</p>
                  <p className="text-lg font-bold font-display text-text tracking-tight">
                    {detail.report.domainFit?.primaryDomain}
                  </p>
                  <div className="flex items-center gap-2.5 mt-3">
                    <div className="flex-1 h-1.5 bg-surface-tertiary rounded-full overflow-hidden">
                      <div
                        className="h-full bg-accent rounded-full transition-all duration-700"
                        style={{ width: `${detail.report.domainFit?.confidence}%` }}
                      />
                    </div>
                    <span className="text-xs font-mono font-semibold text-accent tabular-nums">
                      {detail.report.domainFit?.confidence}%
                    </span>
                  </div>
                </div>
                {detail.report.domainFit?.secondaryDomains?.length > 0 && (
                  <div className="px-5 pb-4 flex flex-wrap gap-1.5">
                    {detail.report.domainFit.secondaryDomains.map((d, i) => (
                      <span key={i} className="px-2.5 py-0.5 text-[10px] font-semibold bg-surface border border-border text-text-lighter rounded-full">
                        {d}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              {/* Social Links */}
              {student.socialLinks && (Object.values(student.socialLinks).some(link => !!link)) && (
                <div>
                  <SectionHeader icon={ExternalLink} label="Professional Profiles" color="text-text" />
                  <div className="grid grid-cols-3 gap-2">
                    {student.socialLinks.github && (
                      <a 
                        href={student.socialLinks.github.startsWith("http") ? student.socialLinks.github : `https://github.com/${student.socialLinks.github.replace(/^\/+/, "")}`}
                        target="_blank" rel="noreferrer"
                        className="flex flex-col items-center gap-1.5 p-2.5 rounded-[var(--radius-lg)] border border-border bg-surface-raised hover:bg-surface hover:border-text transition-all group"
                      >
                        <Trophy className="w-4 h-4 text-text-lighter group-hover:text-text" />
                        <span className="text-[10px] font-bold text-text-lighter uppercase">GitHub</span>
                      </a>
                    )}
                    {student.socialLinks.leetcode && (
                      <a 
                        href={student.socialLinks.leetcode.startsWith("http") ? student.socialLinks.leetcode : `https://leetcode.com/${student.socialLinks.leetcode.replace(/^\/+/, "")}`}
                        target="_blank" rel="noreferrer"
                        className="flex flex-col items-center gap-1.5 p-2.5 rounded-[var(--radius-lg)] border border-border bg-surface-raised hover:bg-surface hover:border-[#FFA116] transition-all group"
                      >
                        <Brain className="w-4 h-4 text-text-lighter group-hover:text-[#FFA116]" />
                        <span className="text-[10px] font-bold text-text-lighter uppercase">LeetCode</span>
                      </a>
                    )}
                    {student.socialLinks.linkedin && (
                      <a 
                        href={student.socialLinks.linkedin.startsWith("http") ? student.socialLinks.linkedin : `https://linkedin.com/in/${student.socialLinks.linkedin.replace(/^\/+/, "").replace(/^in\//, "")}`}
                        target="_blank" rel="noreferrer"
                        className="flex flex-col items-center gap-1.5 p-2.5 rounded-[var(--radius-lg)] border border-border bg-surface-raised hover:bg-surface hover:border-[#0A66C2] transition-all group"
                      >
                        <BadgeCheck className="w-4 h-4 text-text-lighter group-hover:text-[#0A66C2]" />
                        <span className="text-[10px] font-bold text-text-lighter uppercase">LinkedIn</span>
                      </a>
                    )}
                  </div>
                </div>
              )}

              {/* Thinking style */}
              <div>
                <SectionHeader icon={Brain} label="Thinking Style" color="text-feat-purple" />
                <p className="text-sm text-text leading-relaxed">{detail.report.thinkingStyle}</p>
              </div>

              {/* Strengths */}
              {detail.report.strengths?.length > 0 && (
                <div>
                  <SectionHeader icon={Trophy} label="Key Strengths" color="text-feat-amber" />
                  <div className="flex flex-wrap gap-2">
                    {detail.report.strengths.map((s, i) => (
                      <span key={i} className="px-3 py-1.5 bg-warning-subtle text-feat-amber rounded-[var(--radius-md)] text-xs font-semibold border border-feat-amber/20">
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Roadmap */}
              {detail.report.roadmap?.length > 0 && (
                <div>
                  <SectionHeader icon={Map} label="Roadmap" color="text-feat-blue" />
                  <div className="space-y-3">
                    {detail.report.roadmap.map((step, i) => (
                      <div key={i} className="flex gap-3">
                        <div className="w-5 h-5 rounded-full bg-feat-blue/10 text-feat-blue text-[10px] font-bold flex items-center justify-center shrink-0 mt-0.5 border border-feat-blue/20">
                          {i + 1}
                        </div>
                        <div>
                          <p className="text-sm font-semibold text-text">{step.title}</p>
                          <p className="text-xs text-text-lighter mt-0.5 leading-relaxed">{step.description}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}