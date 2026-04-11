import { TrendingUp, RefreshCw, Clock } from "lucide-react";

export default function GapReportHeader({ analyzing, lastUpdated, feedbackCount, onAnalyze }) {
  return (
    <div className="flex items-start justify-between gap-4 flex-wrap">
      <div>
        <div className="flex items-center gap-2 mb-1">
          <TrendingUp className="w-5 h-5 text-feat-amber" />
          <span className="label-caps text-feat-amber">Feature 07</span>
        </div>
        <h1 className="text-2xl font-bold font-display text-text tracking-tight">Post-Placement Gap Report</h1>
        <p className="text-text-lighter text-sm mt-1">
          AI analysis of company feedback to identify skill gaps and improve the next batch.
        </p>
        {lastUpdated && (
          <div className="flex items-center gap-1.5 mt-2 text-xs text-text-lighter">
            <Clock className="w-3.5 h-3.5" />
            <span>Last analyzed: {new Date(lastUpdated).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}</span>
            {feedbackCount > 0 && <span>· Based on {feedbackCount} feedback entries</span>}
          </div>
        )}
      </div>
      <button
        onClick={onAnalyze}
        disabled={analyzing}
        id="trigger-gap-analysis-btn"
        className="flex items-center gap-2 px-5 py-2.5 bg-feat-amber text-white rounded-xl text-sm font-semibold hover:bg-feat-amber/90 shadow-sm hover:shadow-md transition-all duration-200 cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
      >
        <RefreshCw className={`w-4 h-4 ${analyzing ? "animate-spin" : ""}`} />
        {analyzing ? "Analyzing..." : "Run Gap Analysis"}
      </button>
    </div>
  );
}
