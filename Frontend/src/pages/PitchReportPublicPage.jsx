import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";
import NarrativeSections from "../components/pitchReport/NarrativeSections";
import BatchHighlightCards from "../components/pitchReport/BatchHighlightCards";
import StudentPitchList from "../components/pitchReport/StudentPitchList";
import {
  Zap,
  Calendar,
  AlertCircle,
  ShieldCheck,
  TrendingUp,
  Star,
  ExternalLink,
  ChevronRight,
  Database,
  BarChart2,
  Brain,
  Monitor,
  ArrowLeft,
  Shield,
} from "lucide-react";
import Badge from "../components/ui/Badge";
import Card, {
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "../components/ui/Card";
import Button from "../components/ui/Button";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api/v1";

function LoadingScreen() {
  return (
    <div className="min-h-screen bg-bg flex items-center justify-center">
      <div className="flex flex-col items-center gap-6">
        <div className="w-16 h-16 rounded-2xl bg-brand/5 border border-brand/10 flex items-center justify-center shadow-sm">
          <div className="w-6 h-6 border-3 border-brand border-t-transparent rounded-full animate-spin" />
        </div>
        <div className="text-center space-y-2">
          <p className="text-sm font-bold text-text uppercase tracking-widest">
            Secure Handshake
          </p>
          <p className="text-xs text-text-muted font-medium">
            Synchronizing institutional intelligence...
          </p>
        </div>
      </div>
    </div>
  );
}

function ErrorScreen({ message }) {
  return (
    <div className="min-h-screen bg-bg flex items-center justify-center p-6">
      <div className="text-center max-w-sm">
        <div className="w-16 h-16 rounded-3xl bg-danger-light border border-danger/10 flex items-center justify-center mx-auto mb-6 shadow-sm">
          <AlertCircle className="w-8 h-8 text-danger" />
        </div>
        <h2 className="text-xl font-bold font-heading text-text mb-2 tracking-tight">
          Access Restricted
        </h2>
        <p className="text-sm text-text-muted leading-relaxed font-medium mb-8">
          {message}
        </p>
        <Link to="/">
          <Button variant="secondary" icon={ArrowLeft}>
            Return to Home
          </Button>
        </Link>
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
    axios
      .get(`${API_URL}/placement/pitch-report/${token}`)
      .then(({ data }) => setReport(data.report))
      .catch(() =>
        setError("This industrial report link is invalid or has expired."),
      )
      .finally(() => setLoading(false));
  }, [token]);

  if (loading) return <LoadingScreen />;
  if (error) return <ErrorScreen message={error} />;

  return (
    <div className="min-h-screen bg-white font-sans text-text">
      {/* Top Navigation - Premium Glassmorphism */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-xl border-b border-border/50">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-xl bg-text flex items-center justify-center shadow-lg shadow-text/10 group">
              <Zap className="w-5 h-5 text-brand group-hover:scale-110 transition-transform" />
            </div>
            <div>
              <p className="text-sm font-bold tracking-tight text-text">
                HireSight Intelligence
              </p>
              <p className="text-[10px] text-text-muted font-bold uppercase tracking-widest">
                Public Institutional Audit
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Badge
              variant="success"
              size="sm"
              className="hidden sm:flex items-center gap-1.5 px-3 py-1 bg-success-light border-none"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-success animate-pulse" />
              Verified Feed
            </Badge>
            <Badge
              variant="neutral"
              size="sm"
              className="flex items-center gap-1.5 px-3 py-1 bg-surface-muted border-border"
            >
              <ShieldCheck className="w-3.5 h-3.5 text-text-muted" />
              Read-only Access
            </Badge>
          </div>
        </div>
      </nav>

      <div className="max-w-6xl mx-auto px-6 py-16 space-y-12 animate-in fade-in duration-1000">
        {/* Hero Section - High Fidelity */}
        <div className="relative bg-text rounded-[2.5rem] border-none shadow-2xl overflow-hidden p-10 sm:p-16 text-white">
          <div
            className="absolute top-0 right-0 w-96 h-96 bg-brand blur-[120px] opacity-20 -translate-y-1/2 translate-x-1/3 pointer-events-none"
            aria-hidden="true"
          />
          <div
            className="absolute bottom-0 left-0 w-96 h-96 bg-brand blur-[120px] opacity-[0.05] translate-y-1/2 -translate-x-1/3 pointer-events-none"
            aria-hidden="true"
          />

          <div className="relative z-10 space-y-8">
            <div className="flex flex-wrap items-center gap-3">
              <Badge
                variant="primary"
                size="lg"
                className="bg-white/10 text-brand-light border-white/5 pr-4 pl-3.5 py-1.5 font-bold uppercase tracking-widest text-[10px]"
              >
                Corporate Pitch Narrative
              </Badge>
              <span className="w-1.5 h-1.5 rounded-full bg-white/20" />
              <p className="text-[10px] font-bold text-white/40 uppercase tracking-widest font-mono">
                ID: HS-{token.slice(0, 8).toUpperCase()}
              </p>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold font-heading tracking-tight leading-[1.1] max-w-4xl text-white">
              {report.title}
            </h1>

            <div className="flex flex-wrap items-center gap-8 pt-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center shrink-0">
                  <Calendar className="w-5 h-5 text-brand-light" />
                </div>
                <div>
                  <p className="text-[10px] font-bold text-white/40 uppercase tracking-widest">
                    Released On
                  </p>
                  <p className="text-sm font-bold text-white/90">
                    {new Intl.DateTimeFormat("en-IN", {
                      day: "numeric",
                      month: "long",
                      year: "numeric",
                    }).format(new Date(report.createdAt))}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center shrink-0">
                  <BarChart2 className="w-5 h-5 text-brand-light" />
                </div>
                <div>
                  <p className="text-[10px] font-bold text-white/40 uppercase tracking-widest">
                    Evaluation Cycle
                  </p>
                  <p className="text-sm font-bold text-white/90">
                    Batch of {report.batchYear}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center shrink-0">
                  <Database className="w-5 h-5 text-brand-light" />
                </div>
                <div>
                  <p className="text-[10px] font-bold text-white/40 uppercase tracking-widest">
                    Data Integrity
                  </p>
                  <p className="text-sm font-bold text-white/90">
                    100% Real-time Verified
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Highlight Metrics */}
        <div className="space-y-6">
          <div className="flex items-center gap-4">
            <h2 className="text-xs font-bold text-text-muted uppercase tracking-[0.2em]">
              Batch Performance KPIs
            </h2>
            <div className="h-px flex-1 bg-surface-muted" />
          </div>
          <BatchHighlightCards batchStats={report.batchStats} />
        </div>

        {/* AI Narrative Breakdown */}
        <div className="grid lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-8 space-y-10">
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-2xl bg-brand/10 flex items-center justify-center text-brand">
                  <Monitor className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-text font-heading tracking-tight">
                    Institutional Commentary
                  </h2>
                  <p className="text-sm text-text-muted font-medium">
                    Strategic highlights generated via multi-domain mapping.
                  </p>
                </div>
              </div>
              <NarrativeSections narrative={report.narrative} />
            </div>

            {report.batchStats?.students?.length > 0 && (
              <div className="space-y-8 pt-4">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-2xl bg-brand/10 flex items-center justify-center text-brand">
                    <Brain className="w-5 h-5" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-text font-heading tracking-tight">
                      Elite Profile Spotlights
                    </h2>
                    <p className="text-sm text-text-muted font-medium">
                      Verified industrial-ready candidates from current cycle.
                    </p>
                  </div>
                </div>
                <StudentPitchList students={report.batchStats.students} />
              </div>
            )}
          </div>

          <div className="lg:col-span-4 space-y-10">
            {report.batchStats?.domainDistribution?.length > 0 && (
              <Card className="border-none shadow-xl bg-white overflow-hidden p-0">
                <CardHeader border={true} className="bg-surface-muted/30 p-8">
                  <CardTitle className="text-sm flex items-center gap-3">
                    <TrendingUp className="w-4 h-4 text-brand" /> Industrial
                    Convergence
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-8 space-y-6">
                  {report.batchStats.domainDistribution.map((d) => (
                    <div key={d.name} className="space-y-2 group">
                      <div className="flex justify-between items-center text-[10px] font-bold uppercase tracking-widest text-text-muted group-hover:text-text transition-all">
                        <span className="truncate pr-4">{d.name}</span>
                        <span className="font-tabular text-brand shrink-0">
                          {d.percentage}%
                        </span>
                      </div>
                      <div className="h-2 w-full bg-surface-muted rounded-full overflow-hidden border border-border/50">
                        <div
                          className="h-full bg-brand transition-all duration-1000 ease-out"
                          style={{ width: `${d.percentage}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            )}

            <div className="p-10 bg-surface-muted/30 border-2 border-dashed border-border rounded-[2rem] text-center space-y-6 sticky top-24">
              <Star className="w-10 h-10 text-brand mx-auto opacity-20" />
              <div>
                <h4 className="text-base font-bold text-text font-heading mb-2">
                  Corporate Partnership
                </h4>
                <p className="text-sm text-text-muted leading-relaxed font-medium">
                  To initiate recruitment protocols or schedule bulk interviews
                  for this batch, contact the institutional TPO.
                </p>
              </div>
              <Button
                className="w-full h-12"
                variant="primary"
                icon={ExternalLink}
              >
                Contact Institution
              </Button>
            </div>
          </div>
        </div>

        {/* Footer Audit Signature */}
        <footer className="pt-20 border-t border-border flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-3">
              <Zap className="w-5 h-5 text-brand" />
              <span className="text-lg font-bold text-text font-heading tracking-tight">
                HireSight
              </span>
            </div>
            <div className="h-6 w-px bg-border" />
            <p className="text-xs text-text-muted font-medium">
              Autonomous Placement Intelligence System v4.12.0
            </p>
          </div>
        </footer>

        {report.batchStats?.students?.length > 0 && (
          <StudentPitchList
            students={report.batchStats.students}
            isPublic={true}
          />
        )}

        {/* Footer */}
        <div className="border-t border-border pt-8 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-text-lighter">
            Verified data powered by{" "}
            <span className="font-semibold text-accent">BridgeAI</span> —
            AI-driven placement intelligence.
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
