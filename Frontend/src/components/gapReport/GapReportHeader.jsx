import { TrendingUp, RefreshCw, Clock, AlertTriangle, ArrowRight } from "lucide-react";

export default function GapReportHeader({ analyzing, lastUpdated, feedbackCount, onAnalyze }) {
  return (
    <div className="relative bg-surface rounded-[var(--radius-2xl)] border border-border overflow-hidden">
      <div className="absolute top-0 right-0 w-64 h-64 bg-feat-amber/8 rounded-full blur-3xl -translate-y-1/2 translate-x-1/4 pointer-events-none" />

      <div className="relative flex flex-col sm:flex-row sm:items-center justify-between gap-6 p-7">
        <div className="flex items-start gap-4">
          <div className="w-11 h-11 rounded-[var(--radius-lg)] bg-feat-amber/12 border border-feat-amber/25 flex items-center justify-center shrink-0 mt-0.5">
            <TrendingUp className="w-5 h-5 text-feat-amber" />
          </div>
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="w-1 h-1 rounded-full bg-border" />
              <span className="label-caps text-text-lighter">AI-Analyzed</span>
            </div>
            <h1 className="text-xl font-bold font-display text-text tracking-tight">Post-Placement Gap Report</h1>
            <p className="text-sm text-text-lighter mt-1 max-w-md leading-relaxed">
              AI analysis of company feedback to identify skill gaps and automatically improve the next batch.
            </p>

            {lastUpdated && (
              <div className="flex items-center gap-3 mt-3 flex-wrap">
                <div className="flex items-center gap-1.5 text-xs text-text-lighter">
                  <Clock className="w-3.5 h-3.5" />
                  Last analyzed: {new Date(lastUpdated).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}
                </div>
                {feedbackCount > 0 && (
                  <div className="flex items-center gap-1.5 px-2.5 py-1 bg-warning-subtle border border-feat-amber/20 rounded-full text-xs font-medium text-feat-amber">
                    <AlertTriangle className="w-3 h-3" />
                    {feedbackCount} feedback entries
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        <button
          onClick={onAnalyze}
          disabled={analyzing}
          id="trigger-gap-analysis-btn"
          className="group flex items-center gap-2.5 px-6 py-3 bg-feat-amber text-white rounded-[var(--radius-xl)] text-sm font-semibold shrink-0 shadow-[0_4px_14px_rgba(245,158,11,0.35)] hover:bg-feat-amber/90 hover:shadow-[0_6px_20px_rgba(245,158,11,0.4)] active:scale-[0.98] transition-all duration-200 cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:scale-100"
        >
          <RefreshCw className={`w-4 h-4 ${analyzing ? "animate-spin" : ""}`} />
          {analyzing ? "Analyzing..." : "Run Gap Analysis"}
          {!analyzing && <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform duration-200" />}
        </button>
      </div>
    </div>
  );
}