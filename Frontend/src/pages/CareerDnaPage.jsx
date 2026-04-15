import { useEffect, useState } from "react";
// motion import kept for future animations
import { Link } from "react-router-dom";
import {
  FileText,
  RefreshCw,
  Sparkles,
  Target,
  ChevronRight,
  Dna,
  Info,
  ArrowRight,
  Brain,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";
import Button from "../components/ui/Button";
import Badge from "../components/ui/Badge";
import Card, {
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "../components/ui/Card";
import DashboardHeader from "../components/dashboard/DashboardHeader";
import LoadingState from "../components/dashboard/LoadingState";

export default function CareerDnaPage() {
  const { api } = useAuth();
  const [loading, setLoading] = useState(true);
  const [report, setReport] = useState(null);

  useEffect(() => {
    const loadReport = async () => {
      try {
        const { data } = await api.get("/career-dna/report");
        setReport(data.report || null);
      } catch {
        setReport(null);
      } finally {
        setLoading(false);
      }
    };
    loadReport();
  }, [api]);

  if (loading)
    return <LoadingState message="Scanning neural patterns..." fullScreen />;

  return (
    <div className="max-w-6xl mx-auto space-y-8 animate-in fade-in duration-500">
      <DashboardHeader
        title="Professional Fingerprint"
        subtitle="AI-Powered analysis of your professional thinking style and domain compatibility."
        badge="Career Mapping"
        icon={Dna}
        id="career-dna-header"
      />

      <div className="grid lg:grid-cols-12 gap-8 items-start">
        {report ? (
          <>
            <div className="lg:col-span-8">
              <Card className="h-full relative overflow-hidden group border-border/50 shadow-md">
                <div
                  className="absolute top-0 right-0 p-12 opacity-[0.03] group-hover:opacity-[0.06] transition-opacity duration-500 pointer-events-none"
                  aria-hidden="true"
                >
                  <Dna className="w-64 h-64" />
                </div>
                <CardHeader border={true} className="pb-6">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      <CardTitle className="text-xl">
                        Identity Analysis
                      </CardTitle>
                      <CardDescription>
                        Verified on{" "}
                        {new Intl.DateTimeFormat(undefined, {
                          month: "long",
                          day: "numeric",
                          year: "numeric",
                        }).format(new Date(report.createdAt || Date.now()))}
                      </CardDescription>
                    </div>
                    <Badge
                      variant="primary"
                      size="lg"
                      className="font-mono bg-brand/5 border-brand/10 text-brand px-4"
                    >
                      {report.domainFit?.confidence || 0}% Calibration Match
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-6 pt-2">
                  <div className="space-y-1">
                    <p className="text-[10px] font-bold text-text-dim uppercase tracking-widest">
                      Primary Industrial Alignment
                    </p>
                    <h2 className="text-3xl font-bold text-text tracking-tight font-heading">
                      {report.domainFit?.primaryDomain}
                    </h2>
                  </div>
                  <p className="text-base text-text-muted leading-relaxed max-w-2xl">
                    {report.reasoning ||
                      "Your unique cognitive patterns suggest a strong alignment with this industrial domain. Our AI has identified key cognitive markers that match modern engineering requirements."}
                  </p>
                  <div className="pt-2 flex flex-col gap-3">
                    <p className="text-xs font-bold text-text-muted uppercase tracking-widest">
                      Secondary Domains
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {report.domainFit?.secondaryDomains?.map((d, i) => (
                        <Badge
                          key={i}
                          variant="neutral"
                          size="sm"
                          className="bg-surface-muted text-text-muted font-medium"
                        >
                          {d}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </CardContent>
                <CardFooter border={true} className="mt-8 justify-start gap-4">
                  <Link
                    to="/dashboard/career-dna/report"
                    id="view-insights-btn-link"
                  >
                    <Button size="md" icon={FileText} className="font-bold">
                      Full Evidence Dossier
                    </Button>
                  </Link>
                  <Link
                    to="/dashboard/career-dna/questions"
                    id="recalibrate-btn-link"
                  >
                    <Button
                      variant="outline"
                      size="md"
                      icon={RefreshCw}
                      className="font-bold"
                    >
                      Re-Calibrate DNA
                    </Button>
                  </Link>
                </CardFooter>
              </Card>
            </div>

            <div className="lg:col-span-4 space-y-6">
              <Card className="bg-text text-white border-text shadow-xl relative overflow-hidden ring-1 ring-white/10">
                <div className="absolute top-0 right-0 p-4 opacity-10 pointer-events-none rotate-12">
                  <Sparkles className="w-24 h-24" />
                </div>
                <div className="relative z-10 p-1">
                  <h4 className="text-[10px] font-bold text-brand-light uppercase tracking-[0.2em] mb-4 flex items-center gap-2">
                    <Brain className="w-4 h-4" /> System Intelligence
                  </h4>
                  <p className="text-white/70 text-sm leading-relaxed mb-8 font-medium">
                    Your professional fingerprint is synchronized across all
                    HireSight protocols to curate your curriculum and interview
                    questions.
                  </p>
                  <Link to="/dashboard/reports" id="dossier-analytics-btn-link">
                    <Button
                      variant="secondary"
                      className="w-full bg-white text-brand border-none hover:bg-white/95 font-bold"
                      size="md"
                      iconRight={ChevronRight}
                    >
                      Pulse Analytics
                    </Button>
                  </Link>
                </div>
              </Card>

              <Card className="bg-surface-muted/30 border-dashed border-border p-6 shadow-none">
                <div className="flex gap-4">
                  <Info className="w-5 h-5 text-text-dim shrink-0 mt-0.5" />
                  <div className="space-y-2">
                    <p className="text-sm font-bold text-text">
                      Calibrating Patterns
                    </p>
                    <p className="text-xs text-text-muted leading-relaxed">
                      Re-calibrating your patterns will replace your current
                      identity markers. This action is recorded in your
                      institutional profile and may influence active curriculum
                      paths.
                    </p>
                  </div>
                </div>
              </Card>
            </div>
          </>
        ) : (
          <div className="lg:col-span-12">
            <Card className="border-none shadow-2xl p-0 overflow-hidden bg-white">
              <div className="bg-text p-10 sm:p-20 lg:p-24 text-center relative overflow-hidden">
                <div className="absolute inset-x-0 top-0 h-1 bg-brand" />
                <div
                  className="absolute inset-0 opacity-[0.05] pointer-events-none"
                  aria-hidden="true"
                >
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-brand blur-[120px] rounded-full" />
                </div>
                <div className="relative z-10 space-y-10">
                  <div className="w-24 h-24 bg-brand/10 text-brand rounded-[2rem] flex items-center justify-center mx-auto border border-brand/20 shadow-2xl shadow-brand/10 rotate-3 transition-transform hover:rotate-0 duration-500">
                    <Sparkles className="w-12 h-12" />
                  </div>
                  <div className="space-y-4">
                    <h2 className="text-4xl sm:text-5xl font-bold text-white font-heading tracking-tight leading-tight">
                      Access Your Professional DNA
                    </h2>
                    <p className="text-white/60 max-w-xl mx-auto text-lg leading-relaxed font-medium">
                      Determine your high-impact domains and receive a strategic
                      implementation roadmap via our neural fingerprinting
                      protocol.
                    </p>
                  </div>
                  <div className="pt-6">
                    <Link
                      to="/dashboard/career-dna/questions"
                      id="start-discovery-large-btn"
                    >
                      <Button
                        size="lg"
                        className="h-14 px-12 text-sm font-bold uppercase tracking-widest shadow-2xl shadow-brand/20"
                        iconRight={ArrowRight}
                      >
                        Begin Protocol
                      </Button>
                    </Link>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        )}
      </div>

      {/* Feature Pillar Grid */}
      <div className="grid sm:grid-cols-3 gap-8 pt-6">
        {[
          {
            icon: Target,
            title: "Industrial Accuracy",
            desc: "Modeling based on real-world engineering and clinical assessment standards.",
          },
          {
            icon: Sparkles,
            title: "Pattern Evolution",
            desc: "Your identity markers evolve as your skill acquisitions and mental models grow.",
          },
          {
            icon: FileText,
            title: "Institutional Verified",
            desc: "Export professional dossier reports for review by placement cells and recruiters.",
          },
        ].map((feat, i) => (
          <Card key={i} hover={true} className="p-8 border-border/40 group">
            <div className="w-12 h-12 rounded-2xl bg-surface-muted border border-border/50 flex items-center justify-center mb-6 text-text-dim group-hover:bg-brand/10 group-hover:text-brand group-hover:border-brand/20 transition-all duration-300">
              <feat.icon className="w-6 h-6" />
            </div>
            <h5 className="text-base font-bold text-text mb-3 font-heading tracking-tight">
              {feat.title}
            </h5>
            <p className="text-sm text-text-muted leading-relaxed font-medium">
              {feat.desc}
            </p>
          </Card>
        ))}
      </div>
    </div>
  );
}
