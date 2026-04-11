import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import NarrativeSections from "../components/pitchReport/NarrativeSections";
import BatchHighlightCards from "../components/pitchReport/BatchHighlightCards";
import { Building2, Calendar, AlertCircle } from "lucide-react";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api/v1";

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

  if (loading) return (
    <div className="min-h-screen bg-bg flex items-center justify-center">
      <div className="w-8 h-8 border-2 border-feat-purple border-t-transparent rounded-full animate-spin" />
    </div>
  );

  if (error) return (
    <div className="min-h-screen bg-bg flex items-center justify-center p-6">
      <div className="text-center max-w-sm">
        <AlertCircle className="w-12 h-12 text-error mx-auto mb-4" />
        <h2 className="text-xl font-bold font-display text-text mb-2">Report Not Found</h2>
        <p className="text-text-lighter text-sm">{error}</p>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-bg">
      <div className="border-b border-border bg-surface">
        <div className="max-w-5xl mx-auto px-6 py-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-linear-to-br from-feat-purple to-accent rounded-lg flex items-center justify-center shadow-sm">
              <Building2 className="w-4.5 h-4.5 text-white" />
            </div>
            <div>
              <p className="text-base font-bold font-display text-text tracking-tight">HireSight — BridgeAI</p>
              <p className="text-xs text-text-lighter">Placement Readiness Report</p>
            </div>
          </div>
          <div className="flex items-center gap-1.5 px-3 py-1.5 bg-success-subtle border border-success/20 rounded-full">
            <span className="w-1.5 h-1.5 rounded-full bg-success animate-pulse" />
            <span className="text-xs font-medium text-success">Live Report</span>
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-6 py-10 space-y-8 animate-[fade-in_0.5s_ease-out]">
        <div>
          <h1 className="text-3xl font-bold font-display text-text tracking-tight mb-2">{report.title}</h1>
          <div className="flex items-center gap-2 text-text-lighter text-sm">
            <Calendar className="w-4 h-4" />
            <span>Generated {new Date(report.createdAt).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })}</span>
            <span>·</span>
            <span>Batch Year {report.batchYear}</span>
          </div>
        </div>

        <BatchHighlightCards batchStats={report.batchStats} />

        <div>
          <p className="text-xs font-semibold text-text-lighter uppercase tracking-wide mb-4">Report Highlights</p>
          <NarrativeSections narrative={report.narrative} />
        </div>

        {report.batchStats?.domainDistribution?.length > 0 && (
          <div className="bg-surface border border-border rounded-xl p-6 shadow-sm">
            <p className="text-xs font-semibold text-text-lighter uppercase tracking-wide mb-4">Domain Coverage</p>
            <div className="space-y-3">
              {report.batchStats.domainDistribution.map((d) => (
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

        <div className="border-t border-border pt-6 text-center">
          <p className="text-xs text-text-lighter">Verified data powered by <span className="font-semibold text-accent">BridgeAI</span> — AI-driven placement intelligence platform.</p>
        </div>
      </div>
    </div>
  );
}
