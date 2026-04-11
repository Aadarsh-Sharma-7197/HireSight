import { AlertTriangle, Lightbulb } from "lucide-react";

export default function GapFindings({ gaps, summary }) {
  if (!gaps?.length) return null;

  return (
    <div className="space-y-4">
      {summary && (
        <div className="bg-warning-subtle border border-feat-amber/20 rounded-xl p-5">
          <div className="flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 text-feat-amber shrink-0 mt-0.5" />
            <div>
              <p className="text-xs font-semibold text-feat-amber uppercase tracking-wide mb-1">Analysis Summary</p>
              <p className="text-sm text-text leading-relaxed">{summary}</p>
            </div>
          </div>
        </div>
      )}

      <p className="text-xs font-semibold text-text-lighter uppercase tracking-wide">Identified Gaps &amp; Recommendations</p>

      <div className="space-y-3">
        {gaps.map((item, i) => (
          <div key={i} className="bg-surface border border-border rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-200">
            <div className="flex items-start gap-4 p-5">
              <div className="w-8 h-8 bg-error-subtle rounded-lg flex items-center justify-center shrink-0">
                <AlertTriangle className="w-4 h-4 text-error" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-text mb-1">Gap #{i + 1}: {item.gap}</p>
                <div className="flex items-start gap-2 mt-2 p-3 bg-success-subtle border border-success/20 rounded-lg">
                  <Lightbulb className="w-3.5 h-3.5 text-success shrink-0 mt-0.5" />
                  <p className="text-xs text-text leading-relaxed">{item.recommendation}</p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
