import { AlertTriangle, Lightbulb, ChevronRight } from "lucide-react";

function SummaryBanner({ summary }) {
  return (
    <div className="relative bg-warning-subtle rounded-[var(--radius-xl)] border border-feat-amber/25 overflow-hidden p-5">
      <div className="absolute top-0 right-0 w-32 h-32 bg-feat-amber/8 rounded-full blur-2xl -translate-y-1/2 translate-x-1/4 pointer-events-none" />
      <div className="relative flex items-start gap-3.5">
        <div className="w-9 h-9 rounded-[var(--radius-md)] bg-feat-amber/15 border border-feat-amber/25 flex items-center justify-center shrink-0 mt-0.5">
          <AlertTriangle className="w-4.5 h-4.5 text-feat-amber" />
        </div>
        <div>
          <p className="text-[10px] font-bold text-feat-amber uppercase tracking-widest mb-1.5">Analysis Summary</p>
          <p className="text-sm text-text leading-relaxed">{summary}</p>
        </div>
      </div>
    </div>
  );
}

function GapCard({ item, index }) {
  return (
    <div className="group bg-surface rounded-[var(--radius-xl)] border border-border overflow-hidden hover:border-error/20 hover:shadow-[var(--shadow-md)] transition-all duration-200">
      {/* Gap row */}
      <div className="flex items-start gap-4 p-5">
        <div className="flex flex-col items-center gap-1 shrink-0">
          <div className="w-8 h-8 rounded-[var(--radius-md)] bg-error-subtle border border-red-200 flex items-center justify-center">
            <span className="text-xs font-bold font-mono text-error">{String(index + 1).padStart(2, "0")}</span>
          </div>
          <div className="w-px h-full bg-border group-hover:bg-error/20 transition-colors duration-200" />
        </div>

        <div className="flex-1 min-w-0 space-y-3">
          <div>
            <p className="text-[10px] font-bold text-error uppercase tracking-widest mb-1">Identified Gap</p>
            <p className="text-sm font-semibold text-text leading-snug">{item.gap}</p>
          </div>

          <div className="flex items-start gap-2.5 p-3.5 bg-success-subtle rounded-[var(--radius-lg)] border border-success/20">
            <div className="w-6 h-6 rounded-[var(--radius-sm)] bg-success/15 flex items-center justify-center shrink-0 mt-0.5">
              <Lightbulb className="w-3.5 h-3.5 text-success" />
            </div>
            <div>
              <p className="text-[10px] font-bold text-success uppercase tracking-widest mb-1">Recommendation</p>
              <p className="text-xs text-text leading-relaxed">{item.recommendation}</p>
            </div>
          </div>
        </div>

        <ChevronRight className="w-4 h-4 text-border group-hover:text-text-lighter mt-1 transition-colors shrink-0" />
      </div>
    </div>
  );
}

export default function GapFindings({ gaps, summary, marketComparison }) {
  if (!gaps?.length) return null;

  return (
    <div className="space-y-4">
      {summary && <SummaryBanner summary={summary} />}
      {marketComparison && (
        <div className="bg-surface border border-border rounded-[var(--radius-xl)] p-5 shadow-[var(--shadow-sm)]">
          <p className="label-caps text-text-lighter mb-2">Market Comparison</p>
          <p className="text-sm text-text leading-relaxed">{marketComparison}</p>
        </div>
      )}

      <div className="flex items-center justify-between">
        <p className="label-caps text-text-lighter">Identified Gaps & Recommendations</p>
        <span className="text-[10px] font-mono text-text-lighter tabular-nums">{gaps.length} gaps found</span>
      </div>

      <div className="space-y-3">
        {gaps.map((item, i) => (
          <GapCard key={i} item={item} index={i} />
        ))}
      </div>
    </div>
  );
}