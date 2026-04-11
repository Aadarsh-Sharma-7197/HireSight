import { Sparkles, FileBarChart2 } from "lucide-react";

export default function PitchReportHeader({ generating, onGenerate, hasReport }) {
  return (
    <div className="flex items-start justify-between gap-4 flex-wrap">
      <div>
        <div className="flex items-center gap-2 mb-1">
          <FileBarChart2 className="w-5 h-5 text-feat-purple" />
          <span className="label-caps text-feat-purple">Feature 06</span>
        </div>
        <h1 className="text-2xl font-bold font-display text-text tracking-tight">Company Pitch Report</h1>
        <p className="text-text-lighter text-sm mt-1">
          Generate a professional, AI-written report to share with companies. One click.
        </p>
      </div>
      <button
        onClick={onGenerate}
        disabled={generating}
        id="generate-pitch-report-btn"
        className="flex items-center gap-2 px-5 py-2.5 bg-feat-purple text-white rounded-xl text-sm font-semibold hover:bg-feat-purple/90 shadow-sm hover:shadow-md transition-all duration-200 cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
      >
        <Sparkles className={`w-4 h-4 ${generating ? "animate-pulse" : ""}`} />
        {generating ? "Generating..." : hasReport ? "Regenerate Report" : "Generate Report"}
      </button>
    </div>
  );
}
