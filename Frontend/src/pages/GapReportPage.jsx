import { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import GapReportHeader from "../components/gapReport/GapReportHeader";
import FailurePatternCharts from "../components/gapReport/FailurePatternCharts";
import GapFindings from "../components/gapReport/GapFindings";
import { AlertCircle, MessageSquareDot } from "lucide-react";
import {
  DashboardHeader,
  LoadingState,
  EmptyState,
} from "../components/dashboard";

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

  useEffect(() => {
    fetchReport();
  }, [fetchReport]);

  const handleAnalyze = async () => {
    setAnalyzing(true);
    setError("");
    try {
      const { data } = await api.post("/placement/gap-analysis");
      setReport(data.report);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Analysis failed. Make sure company feedback exists.",
      );
    } finally {
      setAnalyzing(false);
    }
  };

  return (
    <div className="space-y-6 animate-[fade-in_0.5s_ease-out]">
      <DashboardHeader
        title="Gap Analysis Report"
        subtitle="AI-powered diagnostic of placement readiness gaps"
        className="mb-6"
      />

      <GapReportHeader
        analyzing={analyzing}
        lastUpdated={report?.updatedAt}
        feedbackCount={report?.feedbackCount}
        onAnalyze={handleAnalyze}
      />

      {error && (
        <div className="flex items-start gap-3 p-4 rounded-[var(--radius-lg)] bg-[var(--color-error-subtle)] border border-red-200">
          <AlertCircle className="w-4 h-4 text-[var(--color-error)] shrink-0 mt-0.5" />
          <p className="text-sm text-red-700">{error}</p>
        </div>
      )}

      {loading ? (
        <LoadingState message="Analyzing gap data..." />
      ) : !report ? (
        <EmptyState
          icon={MessageSquareDot}
          title="No Gap Report Yet"
          description="Once companies submit post-visit feedback, click Run Gap Analysis to generate an AI-powered diagnostic report."
          actionLabel="Run Gap Analysis"
          onAction={handleAnalyze}
        />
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
