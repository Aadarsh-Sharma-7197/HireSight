import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import NarrativeSections from "../components/pitchReport/NarrativeSections";
import BatchHighlightCards from "../components/pitchReport/BatchHighlightCards";
import StudentPitchList from "../components/pitchReport/StudentPitchList";
import { Zap, Calendar, AlertCircle, Shield } from "lucide-react";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api/v1";

function LoadingScreen() {
  return (
    <div className="min-h-screen bg-bg flex items-center justify-center">
      <div className="flex flex-col items-center gap-4">
        <div className="w-12 h-12 rounded-[var(--radius-xl)] bg-feat-purple/10 border border-feat-purple/20 flex items-center justify-center">
          <div className="w-5 h-5 border-2 border-feat-purple border-t-transparent rounded-full animate-spin" />
        </div>
        <p className="text-sm text-text-lighter">Loading report...</p>
      </div>
    </div>
  );
}

function ErrorScreen({ message }) {
  return (
    <div className="min-h-screen bg-bg flex items-center justify-center p-6">
      <div className="text-center max-w-sm">
        <div className="w-16 h-16 rounded-[var(--radius-2xl)] bg-error-subtle border border-red-200 flex items-center justify-center mx-auto mb-5">
          <AlertCircle className="w-7 h-7 text-error" />
        </div>
        <h2 className="text-xl font-bold font-display text-text mb-2 tracking-tight">Report Not Found</h2>
        <p className="text-sm text-text-lighter leading-relaxed">{message}</p>
      </div>
    </div>
  );
}

export default function PitchReportPublicPage() {
  const { token } = useParams();
  const [report, setReport] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    axios.get(`${API_URL}/placement/pitch-report/${token}`)
      .then(({ data }) => setReport(data.report))
      .catch(() => setError("This report link is invalid or has expired."))
      .finally(() => setLoading(false));
  }, [token]);

  if (loading) return <LoadingScreen />;
  if (error) return <ErrorScreen message={error} />;

  return (
    <div className="min-h-screen bg-bg">

      {/* Top nav */}
      <div className="border-b border-border bg-surface/80 backdrop-blur-md sticky top-0 z-10">
        <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-[var(--radius-md)] bg-linear-to-br from-feat-purple to-accent flex items-center justify-center shadow-[0_2px_8px_rgba(139,92,246,0.3)]">
              <Zap className="w-4 h-4 text-white" />
            </div>
            <div>
              <p className="text-sm font-bold font-display text-text tracking-tight">HireSight</p>
              <p className="text-[10px] text-text-lighter">Placement Readiness Report</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1.5 px-3 py-1.5 bg-success-subtle border border-success/20 rounded-full">
              <span className="w-1.5 h-1.5 rounded-full bg-success animate-pulse" />
              <span className="text-xs font-semibold text-success">Live Report</span>
            </div>
            <div className="flex items-center gap-1.5 px-3 py-1.5 bg-surface-raised border border-border rounded-full">
              <Shield className="w-3 h-3 text-text-lighter" />
              <span className="text-xs text-text-lighter">Read-only</span>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-6 py-12 space-y-10 animate-[fade-in_0.5s_ease-out]">

        {/* Report hero */}
        <div className="relative bg-surface rounded-[var(--radius-2xl)] border border-border overflow-hidden p-8">
          <div className="absolute top-0 right-0 w-80 h-80 bg-feat-purple/6 rounded-full blur-3xl -translate-y-1/2 translate-x-1/4 pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-60 h-60 bg-accent/5 rounded-full blur-2xl translate-y-1/2 -translate-x-1/4 pointer-events-none" />

          <div className="relative">
            <div className="flex items-center gap-2 mb-4">
              <span className="label-caps text-feat-purple">Company Pitch Report</span>
              <span className="w-1 h-1 rounded-full bg-border" />
              <span className="label-caps text-text-lighter">Verified Batch Data</span>
            </div>

            <h1 className="text-3xl font-bold font-display text-text tracking-tight mb-4 leading-tight">
              {report.title}
            </h1>

            <div className="flex flex-wrap items-center gap-4 text-sm text-text-lighter">
              <div className="flex items-center gap-1.5">
                <Calendar className="w-4 h-4" />
                Generated {new Date(report.createdAt).toLocaleDateString("en-IN", {
                  day: "numeric", month: "long", year: "numeric"
                })}
              </div>
              <div className="w-1 h-1 rounded-full bg-border" />
              <span>Batch {report.batchYear}</span>
            </div>
          </div>
        </div>

        {/* Stats */}
        <BatchHighlightCards batchStats={report.batchStats} />

        {/* Narrative */}
        <div className="space-y-4">
          <p className="label-caps text-text-lighter">Report Highlights</p>
          <NarrativeSections narrative={report.narrative} />
        </div>

        {/* Domain coverage */}
        {report.batchStats?.domainDistribution?.length > 0 && (
          <div className="bg-surface border border-border rounded-[var(--radius-xl)] p-6 shadow-[var(--shadow-sm)]">
            <div className="flex items-center justify-between mb-5">
              <p className="label-caps text-text-lighter">Domain Coverage</p>
              <span className="text-[10px] font-mono text-text-lighter tabular-nums">
                {report.batchStats.domainDistribution.length} domains
              </span>
            </div>
            <div className="space-y-3.5">
              {report.batchStats.domainDistribution.map((d, i) => {
                const colors = ["bg-feat-purple","bg-accent","bg-feat-blue","bg-feat-amber","bg-success","bg-error","bg-pink-500"];
                return (
                  <div key={d.name} className="flex items-center gap-3">
                    <span className="text-xs text-text-lighter w-44 truncate shrink-0">{d.name}</span>
                    <div className="flex-1 h-2 bg-surface-tertiary rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all duration-700 ${colors[i % colors.length]}`}
                        style={{ width: `${d.percentage}%` }}
                      />
                    </div>
                    <span className="text-xs font-mono text-text w-24 text-right shrink-0 tabular-nums">
                      {d.count} <span className="text-text-lighter">({d.percentage}%)</span>
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {report.batchStats?.students?.length > 0 && (
          <StudentPitchList students={report.batchStats.students} isPublic={true} />
        )}

        {/* Footer */}
        <div className="border-t border-border pt-8 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-text-lighter">
            Verified data powered by <span className="font-semibold text-accent">BridgeAI</span> — AI-driven placement intelligence.
          </p>
          <div className="flex items-center gap-1.5 text-xs text-text-lighter">
            <Shield className="w-3.5 h-3.5" />
            This is a read-only shared report
          </div>
        </div>
      </div>
    </div>
  );
}