import { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import GapReportHeader from "../components/gapReport/GapReportHeader";
import FailurePatternCharts from "../components/gapReport/FailurePatternCharts";
import GapFindings from "../components/gapReport/GapFindings";
import { AlertCircle, MessageSquareDot } from "lucide-react";

export default function GapReportPage() {
  const { api } = useAuth();
  const [report, setReport] = useState(null);
  const [loading, setLoading] = useState(true);
  const [analyzing, setAnalyzing] = useState(false);
  const [error, setError] = useState("");

  const fetchReport = async () => {
    try {
      const { data } = await api.get("/placement/gap-report");
      setReport(data.report);
    } catch {
      setReport(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchReport(); }, []);

  const handleAnalyze = async () => {
    setAnalyzing(true);
    setError("");
    try {
      const { data } = await api.post("/placement/gap-analysis");
      setReport(data.report);
    } catch (err) {
      setError(err.response?.data?.message || "Analysis failed. Make sure company feedback exists.");
    } finally {
      setAnalyzing(false);
    }
  };

  return (
    <div className="space-y-6 animate-[fade-in_0.5s_ease-out]">
      <GapReportHeader
        analyzing={analyzing}
        lastUpdated={report?.updatedAt}
        feedbackCount={report?.feedbackCount}
        onAnalyze={handleAnalyze}
      />

      {error && (
        <div className="flex items-start gap-3 p-4 rounded-[var(--radius-lg)] bg-error-subtle border border-red-200">
          <AlertCircle className="w-4 h-4 text-error shrink-0 mt-0.5" />
          <p className="text-sm text-red-700">{error}</p>
        </div>
      )}

      {loading ? (
        <div className="space-y-5">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {[...Array(4)].map((_, i) => <div key={i} className="h-20 skeleton rounded-[var(--radius-lg)]" />)}
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {[...Array(2)].map((_, i) => <div key={i} className="h-60 skeleton rounded-[var(--radius-xl)]" />)}
          </div>
          {[...Array(3)].map((_, i) => <div key={i} className="h-24 skeleton rounded-[var(--radius-xl)]" />)}
        </div>
      ) : !report ? (
        <div className="bg-surface border border-border rounded-[var(--radius-2xl)] p-16 text-center">
          <div className="w-16 h-16 bg-warning-subtle rounded-[var(--radius-2xl)] border border-feat-amber/20 flex items-center justify-center mx-auto mb-5">
            <MessageSquareDot className="w-7 h-7 text-feat-amber/60" />
          </div>
          <h3 className="font-bold font-display text-text text-lg mb-2 tracking-tight">No Gap Report Yet</h3>
          <p className="text-text-lighter text-sm max-w-sm mx-auto leading-relaxed">
            Once companies submit post-visit feedback, click Run Gap Analysis to generate an AI-powered diagnostic report.
          </p>

          <div className="mt-8 grid grid-cols-3 gap-4 max-w-xs mx-auto text-center">
            {[
              { step: "01", label: "Company visits" },
              { step: "02", label: "Feedback submitted" },
              { step: "03", label: "AI gap analysis" },
            ].map(({ step, label }) => (
              <div key={step}>
                <div className="w-9 h-9 rounded-full bg-surface-raised border border-border flex items-center justify-center mx-auto mb-1.5">
                  <span className="text-[10px] font-bold font-mono text-text-lighter">{step}</span>
                </div>
                <p className="text-[10px] text-text-lighter">{label}</p>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <>
          <FailurePatternCharts dimensionScores={report.analysis?.dimensionScores} />
          <GapFindings
            gaps={report.analysis?.topGaps}
            summary={report.analysis?.summary}
            marketComparison={report.analysis?.marketComparison}
          />
        </>
      )}
    </div>
  );
}