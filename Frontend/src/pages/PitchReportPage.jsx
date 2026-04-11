import { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import PitchReportHeader from "../components/pitchReport/PitchReportHeader";
import NarrativeSections from "../components/pitchReport/NarrativeSections";
import BatchHighlightCards from "../components/pitchReport/BatchHighlightCards";
import ShareableLink from "../components/pitchReport/ShareableLink";
import { Clock, ChevronDown, ChevronUp } from "lucide-react";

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
        <div className="p-3.5 rounded-lg bg-error-subtle border border-red-200 text-sm text-red-700">{error}</div>
      )}

      {loading ? (
        <div className="space-y-4">{[...Array(3)].map((_, i) => <div key={i} className="h-28 skeleton rounded-xl" />)}</div>
      ) : !reports.length ? (
        <div className="bg-surface border border-border rounded-2xl p-16 text-center">
          <div className="w-16 h-16 bg-feat-purple/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <span className="text-3xl">📊</span>
          </div>
          <h3 className="font-semibold font-display text-text text-lg mb-2">No report generated yet</h3>
          <p className="text-text-lighter text-sm max-w-sm mx-auto">Click "Generate Report" above to create your first AI-powered batch pitch report.</p>
        </div>
      ) : (
        <>
          {reports.length > 1 && (
            <div className="space-y-2">
              <p className="text-xs font-semibold text-text-lighter uppercase tracking-wide">Report History ({reports.length})</p>
              <div className="flex gap-2 flex-wrap">
                {reports.map((r, i) => (
                  <button
                    key={r._id}
                    onClick={() => setActiveIndex(i)}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-200 cursor-pointer ${
                      activeIndex === i ? "bg-feat-purple text-white" : "bg-surface border border-border text-text-lighter hover:text-text"
                    }`}
                  >
                    <Clock className="w-3 h-3" />
                    {new Date(r.createdAt).toLocaleDateString("en-IN", { day: "numeric", month: "short" })}
                    {i === 0 && <span className="ml-1 opacity-70">· Latest</span>}
                  </button>
                ))}
              </div>
            </div>
          )}

          {active && <ShareableLink token={active.shareToken} />}
          {active && <BatchHighlightCards batchStats={active.batchStats} />}
          {active && (
            <div>
              <p className="text-xs font-semibold text-text-lighter uppercase tracking-wide mb-3">AI-Generated Narrative</p>
              <NarrativeSections narrative={active.narrative} />
            </div>
          )}
          {active?.batchStats?.domainDistribution?.length > 0 && (
            <div className="bg-surface border border-border rounded-xl p-6 shadow-sm">
              <p className="text-xs font-semibold text-text-lighter uppercase tracking-wide mb-4">Domain Distribution</p>
              <div className="space-y-3">
                {active.batchStats.domainDistribution.map((d) => (
                  <div key={d.name} className="flex items-center gap-3">
                    <span className="text-xs text-text-lighter w-44 truncate shrink-0">{d.name}</span>
                    <div className="flex-1 h-2 bg-surface-tertiary rounded-full overflow-hidden">
                      <div className="h-full bg-feat-purple rounded-full" style={{ width: `${d.percentage}%` }} />
                    </div>
                    <span className="text-xs font-mono text-text w-20 text-right shrink-0">{d.count} ({d.percentage}%)</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}
