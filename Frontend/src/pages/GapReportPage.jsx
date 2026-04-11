import { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import GapReportHeader from "../components/gapReport/GapReportHeader";
import FailurePatternCharts from "../components/gapReport/FailurePatternCharts";
import GapFindings from "../components/gapReport/GapFindings";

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
        <div className="p-3.5 rounded-lg bg-error-subtle border border-red-200 text-sm text-red-700">{error}</div>
      )}

      {loading ? (
        <div className="space-y-4">
          {[...Array(3)].map((_, i) => <div key={i} className="h-48 skeleton rounded-xl" />)}
        </div>
      ) : !report ? (
        <div className="bg-surface border border-border rounded-2xl p-16 text-center">
          <div className="w-16 h-16 bg-warning-subtle rounded-2xl flex items-center justify-center mx-auto mb-4">
            <span className="text-3xl">📋</span>
          </div>
          <h3 className="font-semibold font-display text-text text-lg mb-2">No Gap Report Yet</h3>
          <p className="text-text-lighter text-sm max-w-sm mx-auto">
            Once companies submit post-visit feedback, click "Run Gap Analysis" to generate an AI-powered gap report.
          </p>
        </div>
      ) : (
        <>
          <FailurePatternCharts dimensionScores={report.analysis?.dimensionScores} />
          <GapFindings gaps={report.analysis?.topGaps} summary={report.analysis?.summary} />
        </>
      )}
    </div>
  );
}
