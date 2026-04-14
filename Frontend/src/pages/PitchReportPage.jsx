import { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import PitchReportHeader from "../components/pitchReport/PitchReportHeader";
import NarrativeSections from "../components/pitchReport/NarrativeSections";
import BatchHighlightCards from "../components/pitchReport/BatchHighlightCards";
import ShareableLink from "../components/pitchReport/ShareableLink";
import StudentPitchList from "../components/pitchReport/StudentPitchList";
import { Clock, CheckCircle2, AlertCircle } from "lucide-react";
import {
  DashboardHeader,
  LoadingState,
  EmptyState,
} from "../components/dashboard";

export default function PitchReportPage() {
  const { api } = useAuth();
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);
  const [generating, setGenerating] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [error, setError] = useState("");

  const fetchReports = async () => {
    try {
      const { data } = await api.get("/placement/pitch-reports");
      setReports(data.reports || []);
    } catch {
      setReports([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReports();
  }, [fetchReports]);

  const handleGenerate = async () => {
    setGenerating(true);
    setError("");
    try {
      const { data } = await api.post("/placement/pitch-report");
      setReports((prev) => [data.report, ...prev]);
      setActiveIndex(0);
    } catch (err) {
      setError(
        err.response?.data?.message || "Failed to generate report. Try again.",
      );
    } finally {
      setGenerating(false);
    }
  };

  const active = reports[activeIndex];

  return (
    <div className="space-y-6 animate-[fade-in_0.5s_ease-out]">
      <DashboardHeader
        title="Pitch Report"
        subtitle="AI-generated batch narrative for TPO presentations"
        className="mb-6"
      />

      <PitchReportHeader
        generating={generating}
        onGenerate={handleGenerate}
        hasReport={reports.length > 0}
      />

      {error && (
        <div className="flex items-start gap-3 p-4 rounded-[var(--radius-lg)] bg-[var(--color-error-subtle)] border border-red-200">
          <AlertCircle className="w-4 h-4 text-[var(--color-error)] shrink-0 mt-0.5" />
          <p className="text-sm text-red-700">{error}</p>
        </div>
      )}

      {loading ? (
        <LoadingState message="Loading pitch reports..." />
      ) : !reports.length ? (
        <EmptyState
          icon={CheckCircle2}
          title="No Reports Generated Yet"
          description="Click Generate Report to create your first AI-powered pitch report from live batch data."
          actionLabel="Generate Report"
          onAction={handleGenerate}
        />
      ) : (
        <>
          {/* History selector */}
          {reports.length > 1 && (
            <div className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-[var(--radius-xl)] p-4 shadow-[var(--shadow-sm)]">
              <p className="label-caps text-[var(--color-text-lighter)] mb-3">
                Report History ({reports.length})
              </p>
              <div className="flex gap-2 flex-wrap">
                {reports.map((r, i) => (
                  <button
                    key={r._id}
                    onClick={() => setActiveIndex(i)}
                    className={`flex items-center gap-1.5 px-3.5 py-2 rounded-[var(--radius-lg)] text-xs font-semibold transition-all duration-200 cursor-pointer ${
                      activeIndex === i
                        ? "bg-[var(--color-feat-purple)] text-white shadow-[0_2px_8px_rgba(139,92,246,0.3)]"
                        : "bg-[var(--color-surface-raised)] border border-[var(--color-border)] text-[var(--color-text-lighter)] hover:text-[var(--color-text)] hover:border-[var(--color-border-strong)]"
                    }`}
                  >
                    <Clock className="w-3 h-3" />
                    {new Date(r.createdAt).toLocaleDateString("en-IN", {
                      day: "numeric",
                      month: "short",
                      year: "numeric",
                    })}
                    {i === 0 && (
                      <span
                        className={`ml-1 px-1.5 py-0.5 rounded-full text-[9px] font-bold ${activeIndex === 0 ? "bg-white/20" : "bg-[var(--color-feat-purple)]/10 text-[var(--color-feat-purple)]"}`}
                      >
                        Latest
                      </span>
                    )}
                  </button>
                ))}
              </div>
            </div>
          )}

          {active && <ShareableLink token={active.shareToken} />}
          {active && <BatchHighlightCards batchStats={active.batchStats} />}

          {active && (
            <div className="space-y-3">
              <p className="label-caps text-[var(--color-text-lighter)]">
                AI-Generated Narrative
              </p>
              <NarrativeSections narrative={active.narrative} />
            </div>
          )}

          {active?.batchStats?.domainDistribution?.length > 0 && (
            <div className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-[var(--radius-xl)] p-6 shadow-[var(--shadow-sm)]">
              <p className="label-caps text-[var(--color-text-lighter)] mb-5">
                Domain Distribution
              </p>
              <div className="space-y-3.5">
                {active.batchStats.domainDistribution.map((d, i) => {
                  const colors = [
                    "bg-[var(--color-feat-purple)]",
                    "bg-[var(--color-accent)]",
                    "bg-[var(--color-feat-blue)]",
                    "bg-[var(--color-feat-amber)]",
                    "bg-[var(--color-success)]",
                    "bg-[var(--color-error)]",
                    "bg-pink-500",
                  ];
                  return (
                    <div key={d.name} className="flex items-center gap-3">
                      <span className="text-xs text-[var(--color-text-lighter)] w-44 truncate shrink-0">
                        {d.name}
                      </span>
                      <div className="flex-1 h-2 bg-[var(--color-surface-tertiary)] rounded-full overflow-hidden">
                        <div
                          className={`h-full rounded-full transition-all duration-700 ${colors[i % colors.length]}`}
                          style={{ width: `${d.percentage}%` }}
                        />
                      </div>
                      <span className="text-xs font-[var(--font-mono)] text-[var(--color-text)] w-24 text-right shrink-0 tabular-nums">
                        {d.count}{" "}
                        <span className="text-[var(--color-text-lighter)]">
                          ({d.percentage}%)
                        </span>
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {active?.batchStats?.students?.length > 0 && (
            <StudentPitchList students={active.batchStats.students} />
          )}
        </>
      )}
    </div>
  );
}
