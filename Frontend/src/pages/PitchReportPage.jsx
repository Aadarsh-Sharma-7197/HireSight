import { useState, useEffect } from "react";
import { clsx } from "clsx";
import { useAuth } from "../context/AuthContext";
import PitchReportHeader from "../components/pitchReport/PitchReportHeader";
import NarrativeSections from "../components/pitchReport/NarrativeSections";
import BatchHighlightCards from "../components/pitchReport/BatchHighlightCards";
import ShareableLink from "../components/pitchReport/ShareableLink";
import StudentPitchList from "../components/pitchReport/StudentPitchList";
import {
  Clock,
  CheckCircle2,
  AlertCircle,
  LayoutDashboard,
  FileText,
  BarChart2,
  Share2,
  Activity,
  History,
  TrendingUp,
  ChevronRight,
  Zap,
  Star,
} from "lucide-react";
import DashboardHeader from "../components/dashboard/DashboardHeader";
import LoadingState from "../components/dashboard/LoadingState";
import EmptyState from "../components/dashboard/EmptyState";
import Card, {
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "../components/ui/Card";
import Button from "../components/ui/Button";
import Badge from "../components/ui/Badge";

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
  }, []);

  const handleGenerate = async () => {
    setGenerating(true);
    setError("");
    try {
      const { data } = await api.post("/placement/pitch-report");
      setReports((prev) => [data.report, ...prev]);
      setActiveIndex(0);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Failed to generate report. Please try again.",
      );
    } finally {
      setGenerating(false);
    }
  };

  const active = reports[activeIndex];

  if (loading)
    return (
      <LoadingState message="Restoring pitch intelligence..." fullScreen />
    );

  return (
    <div className="max-w-7xl mx-auto space-y-10 pb-16">
      <DashboardHeader
        title="Institutional Narrative"
        subtitle="AI-Powered batch pitch generation for corporate recruitment presentations."
        badge="TPO Intelligence"
        icon={FileText}
      />

      <div className="animate-in fade-in duration-700">
        <PitchReportHeader
          generating={generating}
          onGenerate={handleGenerate}
          hasReport={reports.length > 0}
        />
      </div>

      {error && (
        <div className="flex items-start gap-4 p-5 rounded-2xl bg-danger-light border border-danger/10 animate-in slide-in-from-top-2">
          <AlertCircle className="w-5 h-5 text-danger shrink-0 mt-0.5" />
          <div>
            <p className="text-sm font-bold text-danger">Generation Error</p>
            <p className="text-xs text-danger/80 mt-1 font-medium">{error}</p>
          </div>
        </div>
      )}

      {!reports.length ? (
        <EmptyState
          icon={Star}
          title="No Narratives Found"
          description="Initialize your first AI-powered pitch report using current batch industrial analytics."
          actionLabel="Generate Initial Report"
          onAction={handleGenerate}
        />
      ) : (
        <>
          <div className="grid lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-8 space-y-10">
              {active && (
                <>
                  <ShareableLink token={active.shareToken} />
                  <BatchHighlightCards batchStats={active.batchStats} />

                  <div className="space-y-6">
                    <div className="flex items-center gap-3">
                      <Zap className="w-5 h-5 text-brand" />
                      <h3 className="text-lg font-bold text-text font-heading">
                        AI-Powered Institutional Pitch
                      </h3>
                    </div>
                    <NarrativeSections narrative={active.narrative} />
                  </div>

                  {active?.batchStats?.domainDistribution?.length > 0 && (
                    <Card className="border-none shadow-xl bg-white">
                      <CardHeader border={true} className="pb-6">
                        <div className="flex items-center justify-between">
                          <div>
                            <CardTitle>Batch Composition</CardTitle>
                            <CardDescription>
                              Domain-wise industrial alignment distribution.
                            </CardDescription>
                          </div>
                          <Badge variant="primary" size="md">
                            {active.batchStats.domainDistribution.length}{" "}
                            Segments
                          </Badge>
                        </div>
                      </CardHeader>
                      <CardContent className="pt-8 pb-10 space-y-6">
                        {active.batchStats.domainDistribution.map((d) => (
                          <div key={d.name} className="space-y-2 group">
                            <div className="flex justify-between items-center text-[11px] font-bold uppercase tracking-wider text-text-muted transition-colors group-hover:text-text">
                              <span>{d.name}</span>
                              <span className="font-tabular text-brand">
                                {d.count} ({d.percentage}%)
                              </span>
                            </div>
                            <div className="h-2.5 w-full bg-surface-muted rounded-full overflow-hidden border border-border/50">
                              <div
                                className="h-full bg-brand transition-all duration-1000 ease-out shadow-sm shadow-brand/10 border-r-2 border-brand-hover"
                                style={{ width: `${d.percentage}%` }}
                              />
                            </div>
                          </div>
                        ))}
                      </CardContent>
                    </Card>
                  )}
                </>
              )}
            </div>

            <div className="lg:col-span-4 space-y-8">
              <Card className="bg-text text-white border-none shadow-xl overflow-hidden p-0">
                <CardHeader
                  border={true}
                  className="p-6 border-white/5 bg-white/5"
                >
                  <CardTitle className="text-sm flex items-center gap-2 text-white">
                    <History className="w-4 h-4 text-brand-light" /> Generation
                    History
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-4 space-y-1.5 pt-6 pb-6">
                  {reports.map((r, i) => (
                    <button
                      key={r._id}
                      onClick={() => setActiveIndex(i)}
                      className={clsx(
                        "w-full flex items-center justify-between p-4 rounded-xl text-left transition-all duration-200 group",
                        activeIndex === i
                          ? "bg-brand text-white shadow-lg shadow-brand/20 ring-1 ring-white/20"
                          : "hover:bg-white/5 text-white/60 border border-transparent",
                      )}
                    >
                      <div className="flex items-center gap-3">
                        <div
                          className={clsx(
                            "w-8 h-8 rounded-lg flex items-center justify-center shrink-0",
                            activeIndex === i ? "bg-white/20" : "bg-white/5",
                          )}
                        >
                          <Clock className="w-4 h-4" />
                        </div>
                        <div className="min-w-0">
                          <p className="text-xs font-bold font-tabular">
                            {new Intl.DateTimeFormat("en-IN", {
                              day: "numeric",
                              month: "short",
                              year: "numeric",
                            }).format(new Date(r.createdAt))}
                          </p>
                          <p
                            className={clsx(
                              "text-[10px] mt-0.5 font-medium",
                              activeIndex === i
                                ? "text-white/70"
                                : "text-white/40",
                            )}
                          >
                            {i === 0 ? "Latest Version" : "Historical Archive"}
                          </p>
                        </div>
                      </div>
                      <ChevronRight
                        className={clsx(
                          "w-3.5 h-3.5 transition-transform",
                          activeIndex === i
                            ? "translate-x-0"
                            : "-translate-x-1 opacity-0 group-hover:opacity-100 group-hover:translate-x-0",
                        )}
                      />
                    </button>
                  ))}
                </CardContent>
              </Card>

              <Card className="bg-surface-muted/30 border-dashed border-2 py-6">
                <CardContent className="space-y-4">
                  <div className="flex gap-4">
                    <div className="w-10 h-10 rounded-lg bg-white border border-border flex items-center justify-center shrink-0">
                      <Share2 className="w-5 h-5 text-brand" />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-text uppercase tracking-widest mb-1">
                        Public Shareability
                      </h4>
                      <p className="text-xs text-text-muted leading-relaxed">
                        Generated reports include a secure token-based link for
                        sharing with potential corporate recruiters.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Full-width Talent Pool Section */}
          {active?.batchStats?.students?.length > 0 && (
            <div className="mt-10">
              <div className="flex items-center gap-3 mb-6">
                <TrendingUp className="w-5 h-5 text-brand" />
                <h3 className="text-lg font-bold text-text font-heading">
                  High-impact Profiles
                </h3>
              </div>
              <StudentPitchList students={active.batchStats.students} />
            </div>
          )}
        </>
      )}
    </div>
  );
}
