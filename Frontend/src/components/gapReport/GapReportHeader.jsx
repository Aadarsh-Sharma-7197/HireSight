import {
  TrendingUp,
  RefreshCw,
  Clock,
  AlertTriangle,
  ArrowRight,
} from "lucide-react";

export default function GapReportHeader({
  analyzing,
  lastUpdated,
  feedbackCount,
  onAnalyze,
}) {
  return (
    <div className="relative bg-white rounded-2xl border border-border overflow-hidden shadow-lg">
      <div className="absolute top-0 right-0 w-64 h-64 bg-amber-500/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/4 pointer-events-none" />

      <div className="relative flex flex-col sm:flex-row sm:items-center justify-between gap-6 p-7">
        <div className="flex items-start gap-4">
          <div className="w-11 h-11 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center shrink-0 mt-0.5">
            <TrendingUp className="w-5 h-5 text-amber-500" />
          </div>
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="w-1 h-1 rounded-full bg-border" />
              <span className="text-[10px] font-bold text-text-muted uppercase tracking-widest">
                AI-Analyzed
              </span>
            </div>
            <h1 className="text-xl font-bold text-text font-heading tracking-tight">
              Post-Placement Gap Report
            </h1>
            <p className="text-sm text-text-muted mt-1 max-w-md leading-relaxed">
              AI analysis of company feedback to identify skill gaps and
              automatically improve the next batch.
            </p>

            {lastUpdated && (
              <div className="flex items-center gap-3 mt-3 flex-wrap">
                <div className="flex items-center gap-1.5 text-xs text-text-muted font-semibold">
                  <Clock className="w-3.5 h-3.5" />
                  Last analyzed:{" "}
                  {new Date(lastUpdated).toLocaleDateString("en-IN", {
                    day: "numeric",
                    month: "short",
                    year: "numeric",
                  })}
                </div>
                {feedbackCount > 0 && (
                  <div className="flex items-center gap-1.5 px-2.5 py-1 bg-amber-500/10 border border-amber-500/20 rounded-full text-xs font-bold text-amber-600">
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
          className="group flex items-center gap-2.5 px-6 py-3 bg-amber-500 text-white rounded-xl text-sm font-bold shrink-0 shadow-lg shadow-amber-500/30 hover:bg-amber-400 hover:shadow-xl hover:shadow-amber-500/40 active:scale-[0.98] transition-all duration-200 cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:scale-100"
        >
          <RefreshCw className={`w-4 h-4 ${analyzing ? "animate-spin" : ""}`} />
          {analyzing ? "Analyzing..." : "Run Gap Analysis"}
          {!analyzing && (
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform duration-200" />
          )}
        </button>
      </div>
    </div>
  );
}
