import { Sparkles, FileBarChart2, ArrowRight } from "lucide-react";

export default function PitchReportHeader({ generating, onGenerate, hasReport }) {
  return (
    <div className="relative bg-surface rounded-[var(--radius-2xl)] border border-border overflow-hidden">
      {/* Decorative gradient blob */}
      <div className="absolute top-0 right-0 w-72 h-72 bg-feat-purple/8 rounded-full blur-3xl -translate-y-1/2 translate-x-1/4 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-48 h-48 bg-accent/6 rounded-full blur-2xl translate-y-1/2 -translate-x-1/4 pointer-events-none" />

      <div className="relative flex flex-col sm:flex-row sm:items-center justify-between gap-6 p-7">
        <div className="flex items-start gap-4">
          <div className="w-11 h-11 rounded-[var(--radius-lg)] bg-feat-purple/12 border border-feat-purple/20 flex items-center justify-center shrink-0 mt-0.5">
            <FileBarChart2 className="w-5 h-5 text-feat-purple" />
          </div>
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="w-1 h-1 rounded-full bg-border" />
              <span className="label-caps text-text-lighter">AI-Generated</span>
            </div>
            <h1 className="text-xl font-bold font-display text-text tracking-tight">Company Pitch Report</h1>
            <p className="text-sm text-text-lighter mt-1 max-w-md leading-relaxed">
              One click generates a professional, AI-written report with verified batch data to share directly with recruiters.
            </p>
          </div>
        </div>

        <button
          onClick={onGenerate}
          disabled={generating}
          id="generate-pitch-report-btn"
          className="group flex items-center gap-2.5 px-6 py-3 bg-feat-purple text-white rounded-[var(--radius-xl)] text-sm font-semibold shrink-0 shadow-[0_4px_14px_rgba(139,92,246,0.35)] hover:bg-feat-purple/90 hover:shadow-[0_6px_20px_rgba(139,92,246,0.4)] active:scale-[0.98] transition-all duration-200 cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:scale-100"
        >
          <Sparkles className={`w-4 h-4 ${generating ? "animate-pulse" : "group-hover:rotate-12 transition-transform duration-200"}`} />
          {generating ? "Generating..." : hasReport ? "Regenerate" : "Generate Report"}
          {!generating && <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform duration-200" />}
        </button>
      </div>
    </div>
  );
}