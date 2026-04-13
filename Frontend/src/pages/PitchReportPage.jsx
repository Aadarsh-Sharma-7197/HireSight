import { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import PitchReportHeader from "../components/pitchReport/PitchReportHeader";
import NarrativeSections from "../components/pitchReport/NarrativeSections";
import BatchHighlightCards from "../components/pitchReport/BatchHighlightCards";
import ShareableLink from "../components/pitchReport/ShareableLink";
import StudentPitchList from "../components/pitchReport/StudentPitchList";
import { Clock, CheckCircle2, AlertCircle } from "lucide-react";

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

  useEffect(() => { fetchReports(); }, []);

  const handleGenerate = async () => {
    setGenerating(true);
    setError("");
    try {
      const { data } = await api.post("/placement/pitch-report");
      setReports((prev) => [data.report, ...prev]);
      setActiveIndex(0);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to generate report. Try again.");
    } finally {
      setGenerating(false);
    }
  };

  const active = reports[activeIndex];

  return (
    <div className="space-y-6 animate-[fade-in_0.5s_ease-out]">
      <PitchReportHeader generating={generating} onGenerate={handleGenerate} hasReport={reports.length > 0} />

      {error && (
        <div className="flex items-start gap-3 p-4 rounded-[var(--radius-lg)] bg-error-subtle border border-red-200">
          <AlertCircle className="w-4 h-4 text-error shrink-0 mt-0.5" />
          <p className="text-sm text-red-700">{error}</p>
        </div>
      )}

      {loading ? (
        <div className="space-y-4">
          {[...Array(3)].map((_, i) => <div key={i} className="h-28 skeleton rounded-[var(--radius-xl)]" />)}
        </div>
      ) : !reports.length ? (
        <div className="bg-surface border border-border rounded-[var(--radius-2xl)] p-16 text-center">
          <div className="w-16 h-16 bg-feat-purple/8 rounded-[var(--radius-2xl)] border border-feat-purple/15 flex items-center justify-center mx-auto mb-5">
            <CheckCircle2 className="w-7 h-7 text-feat-purple/50" />
          </div>
          <h3 className="font-bold font-display text-text text-lg mb-2 tracking-tight">No reports generated yet</h3>
          <p className="text-text-lighter text-sm max-w-xs mx-auto leading-relaxed">
            Click Generate Report to create your first AI-powered pitch report from live batch data.
          </p>
        </div>
      ) : (
        <>
          {/* History selector */}
          {reports.length > 1 && (
            <div className="bg-surface border border-border rounded-[var(--radius-xl)] p-4">
              <p className="label-caps text-text-lighter mb-3">Report History ({reports.length})</p>
              <div className="flex gap-2 flex-wrap">
                {reports.map((r, i) => (
                  <button
                    key={r._id}
                    onClick={() => setActiveIndex(i)}
                    className={`flex items-center gap-1.5 px-3.5 py-2 rounded-[var(--radius-lg)] text-xs font-semibold transition-all duration-200 cursor-pointer ${activeIndex === i
                        ? "bg-feat-purple text-white shadow-[0_2px_8px_rgba(139,92,246,0.3)]"
                        : "bg-surface-raised border border-border text-text-lighter hover:text-text hover:border-border-strong"
                      }`}
                  >
                    <Clock className="w-3 h-3" />
                    {new Date(r.createdAt).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}
                    {i === 0 && (
                      <span className={`ml-1 px-1.5 py-0.5 rounded-full text-[9px] font-bold ${activeIndex === 0 ? "bg-white/20" : "bg-feat-purple/10 text-feat-purple"}`}>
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
              <p className="label-caps text-text-lighter">AI-Generated Narrative</p>
              <NarrativeSections narrative={active.narrative} />
            </div>
          )}

          {active?.batchStats?.domainDistribution?.length > 0 && (
            <div className="bg-surface border border-border rounded-[var(--radius-xl)] p-6 shadow-[var(--shadow-sm)]">
              <p className="label-caps text-text-lighter mb-5">Domain Distribution</p>
              <div className="space-y-3.5">
                {active.batchStats.domainDistribution.map((d, i) => {
                  const colors = ["bg-feat-purple", "bg-accent", "bg-feat-blue", "bg-feat-amber", "bg-success", "bg-error", "bg-pink-500"];
                  return (
                    <div key={d.name} className="flex items-center gap-3">
                      <span className="text-xs text-text-lighter w-44 truncate shrink-0">{d.name}</span>
                      <div className="flex-1 h-2 bg-surface-tertiary rounded-full overflow-hidden">
                        <div className={`h-full rounded-full transition-all duration-700 ${colors[i % colors.length]}`} style={{ width: `${d.percentage}%` }} />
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

          {active?.batchStats?.students?.length > 0 && (
            <StudentPitchList students={active.batchStats.students} />
          )}
        </>
      )}
    </div>
  );
}