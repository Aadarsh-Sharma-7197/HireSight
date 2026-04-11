import { X, Dna, Trophy, Map, Brain } from "lucide-react";

export default function StudentDetailModal({ student, detail, loading, onClose }) {
  if (!student) return null;

  return (
    <div className="fixed inset-0 z-modal flex items-center justify-center p-4" style={{ zIndex: 300 }}>
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-surface rounded-2xl border border-border shadow-2xl w-full max-w-lg max-h-[85vh] overflow-y-auto animate-[slide-up_0.35s_ease-out]">
        <div className="flex items-center justify-between p-6 border-b border-border sticky top-0 bg-surface z-10">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-surface-tertiary flex items-center justify-center border border-border">
              <span className="text-sm font-bold text-text font-display">{student.name?.charAt(0)?.toUpperCase()}</span>
            </div>
            <div>
              <h2 className="font-semibold text-text font-display">{student.name}</h2>
              <p className="text-xs text-text-lighter">{student.email}</p>
            </div>
          </div>
          <button onClick={onClose} className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-surface-raised transition-colors cursor-pointer">
            <X className="w-4 h-4 text-text-lighter" />
          </button>
        </div>

        <div className="p-6 space-y-5">
          {loading ? (
            <div className="space-y-3">{[...Array(4)].map((_, i) => <div key={i} className="h-12 skeleton rounded-lg" />)}</div>
          ) : !detail ? (
            <div className="text-center py-8">
              <Dna className="w-10 h-10 text-text-lighter mx-auto mb-3" />
              <p className="text-text-lighter text-sm">No Career DNA report available yet.</p>
            </div>
          ) : (
            <>
              <div className="bg-accent-subtle border border-accent/20 rounded-xl p-4">
                <p className="text-xs font-semibold text-accent uppercase tracking-wide mb-1">Primary Domain</p>
                <p className="font-bold text-text font-display text-lg">{detail.report.domainFit?.primaryDomain}</p>
                <div className="flex items-center gap-2 mt-2">
                  <div className="flex-1 h-2 bg-surface-tertiary rounded-full overflow-hidden">
                    <div className="h-full bg-accent rounded-full" style={{ width: `${detail.report.domainFit?.confidence}%` }} />
                  </div>
                  <span className="text-xs font-mono text-text-lighter">{detail.report.domainFit?.confidence}% fit</span>
                </div>
              </div>

              <div>
                <div className="flex items-center gap-2 mb-2">
                  <Brain className="w-4 h-4 text-feat-purple" />
                  <p className="text-xs font-semibold text-text-lighter uppercase tracking-wide">Thinking Style</p>
                </div>
                <p className="text-sm text-text leading-relaxed">{detail.report.thinkingStyle}</p>
              </div>

              {detail.report.strengths?.length > 0 && (
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <Trophy className="w-4 h-4 text-feat-amber" />
                    <p className="text-xs font-semibold text-text-lighter uppercase tracking-wide">Strengths</p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {detail.report.strengths.map((s, i) => (
                      <span key={i} className="px-3 py-1 bg-warning-subtle text-feat-amber rounded-full text-xs font-medium border border-feat-amber/20">{s}</span>
                    ))}
                  </div>
                </div>
              )}

              {detail.report.roadmap?.length > 0 && (
                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <Map className="w-4 h-4 text-feat-blue" />
                    <p className="text-xs font-semibold text-text-lighter uppercase tracking-wide">Roadmap</p>
                  </div>
                  <div className="space-y-2.5">
                    {detail.report.roadmap.map((step, i) => (
                      <div key={i} className="flex gap-3">
                        <span className="w-5 h-5 rounded-full bg-feat-blue/10 text-feat-blue text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">{i + 1}</span>
                        <div>
                          <p className="text-sm font-medium text-text">{step.title}</p>
                          <p className="text-xs text-text-lighter mt-0.5">{step.description}</p>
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
