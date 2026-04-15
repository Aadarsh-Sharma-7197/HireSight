import { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import {
  ArrowLeft,
  Download,
  TrendingUp,
  CheckCircle2,
  Clock,
  FileText,
  Activity,
  Award,
  Calendar,
  ShieldCheck,
  Target,
  Sparkles,
  ChevronRight,
  Info,
  BarChart2,
  Brain,
  Zap
} from "lucide-react";
import Button from "../components/ui/Button";
import Badge from "../components/ui/Badge";
import Card, { CardHeader, CardTitle, CardDescription, CardContent,CardFooter } from "../components/ui/Card";
import DashboardHeader from "../components/dashboard/DashboardHeader";
import StatCard from "../components/dashboard/StatCard";
import LoadingState from "../components/dashboard/LoadingState";

export default function DossierAnalyticsPage() {
  const { api } = useAuth();
  const navigate = useNavigate();
  const [dossier, setDossier] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchDossier = async () => {
      try {
        const { data } = await api.get("/dossier");
        setDossier(data.dossier);
      } catch (err) {
        setError(err.response?.data?.message || "Internal data retrieval failed.");
      } finally { setLoading(false); }
    };
    fetchDossier();
  }, [api]);

  if (loading) return <LoadingState message="Aggregating industrial signals..." fullScreen />;

  if (error) return (
      <div className="max-w-2xl mx-auto py-20 px-4">
          <Card className="text-center p-12 border-none shadow-xl">
              <div className="w-16 h-16 bg-danger-light text-danger rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <Info className="w-8 h-8" />
              </div>
              <h2 className="text-xl font-bold text-text mb-2 font-heading">Access Restricted</h2>
              <p className="text-sm text-text-muted mb-8 leading-relaxed max-w-sm mx-auto">{error}</p>
              <Button size="lg" onClick={() => navigate("/dashboard")} icon={ArrowLeft}>Return to Dashboard</Button>
          </Card>
      </div>
  );

  if (!dossier) return (
      <div className="max-w-2xl mx-auto py-20 px-4">
          <Card className="text-center p-16 border-none shadow-xl">
              <ShieldCheck className="w-16 h-16 text-text-dim mx-auto mb-6 opacity-20" />
              <h2 className="text-2xl font-bold text-text mb-2 font-heading">Insufficient Data Points</h2>
              <p className="text-sm text-text-muted mb-10 leading-relaxed max-w-sm mx-auto">Your industrial dossier requires at least one completed assessment to generate predictive analytics.</p>
              <Button size="lg" onClick={() => navigate("/dashboard/career-dna")} icon={Zap}>Initialize Career DNA</Button>
          </Card>
      </div>
  );

  return (
    <div className="max-w-6xl mx-auto space-y-10 pb-16">
      <DashboardHeader
        title="Industrial Analytics"
        subtitle="Comprehensive cross-domain readiness and career trajectory intelligence."
        badge="Analytics"
        icon={BarChart2}
        actions={(
          <div className="flex gap-2">
            <Button variant="secondary" size="sm" icon={ArrowLeft} onClick={() => navigate("/dashboard")}>Return</Button>
            <Button size="sm" icon={Download} onClick={() => window.print()}>Export Dossier</Button>
          </div>
        )}
      />

      <div className="grid lg:grid-cols-12 gap-10 items-start animate-in fade-in duration-700">
        {/* Main Column */}
        <div className="lg:col-span-8 space-y-10">
            {/* Readiness Hero */}
            <Card className="bg-text border-none shadow-2xl text-white relative overflow-hidden p-0">
                <div className="absolute top-0 right-0 p-12 opacity-[0.03] pointer-events-none" aria-hidden="true">
                    <TrendingUp className="w-72 h-72" />
                </div>
                <div className="relative z-10 grid md:grid-cols-2 gap-10 items-center p-8 sm:p-10">
                    <div>
                        <Badge variant="primary" size="lg" className="mb-6 font-mono border-white/10 bg-white/5 text-brand-light">Placement Readiness Index</Badge>
                        <h2 className="text-3xl font-bold mb-4 tracking-tight font-heading text-brand">Industrial Compatibility</h2>
                        <p className="text-sm text-white/50 leading-relaxed mb-8">
                            This metric integrates technical verifications, career DNA patterns, and academic alignment to simulate your real-world performance.
                        </p>
                        <Button variant="secondary" className="bg-white text-text border-none hover:bg-white/90" size="sm" iconRight={ChevronRight}>Full Logic Breakdown</Button>
                    </div>
                    <div className="flex flex-col items-center justify-center relative">
                         <div className="relative w-48 h-48">
                            <svg className="w-full h-full -rotate-90" aria-hidden="true">
                                <circle cx="96" cy="96" r="88" stroke="currentColor" strokeWidth="10" fill="none" className="text-white/5" />
                                <circle cx="96" cy="96" r="88" stroke="currentColor" strokeWidth="10" fill="none" strokeDasharray={552.9} strokeDashoffset={552.9 * (1 - dossier.readinessScore / 100)} className="text-brand transition-all duration-1000 ease-out" strokeLinecap="round" />
                            </svg>
                            <div className="absolute inset-0 flex flex-col items-center justify-center">
                                <span className="text-4xl font-bold font-tabular tracking-tighter text-white">{dossier.readinessScore}%</span>
                                <span className="text-[10px] font-bold text-white/40 uppercase tracking-widest mt-1">Verified</span>
                            </div>
                         </div>
                    </div>
                </div>
            </Card>

            {/* Quick Stats */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                <StatCard label="DNA Calibration" value={dossier.stats.careerDnaCompleted ? "Synced" : "Pending"} icon={Brain} />
                <StatCard label="Academic Logic" value={dossier.stats.curriculumInsightCompleted ? "Complete" : "Static"} icon={FileText} />
                <StatCard label="Verifications" value={dossier.stats.totalMockInterviews} icon={Award} />
                <StatCard label="Domain Health" value={`${dossier.stats.avgMockInterviewScore}%`} icon={Zap} />
            </div>

            {/* Domain Analysis */}
            {dossier.careerDna && (
                <div className="space-y-4">
                    <h3 className="text-base font-semibold text-text font-heading flex items-center gap-2">
                        <Target className="w-5 h-5 text-brand" /> Neural Fingerprint Analysis
                    </h3>
                    <Card padding="none" className="overflow-hidden border-border transition-all">
                        <div className="grid md:grid-cols-2">
                            <div className="p-8 border-b md:border-b-0 md:border-r border-border">
                                <p className="text-[10px] font-bold text-text-dim uppercase tracking-widest mb-3">Dominant Industrial Category</p>
                                <h4 className="text-2xl font-bold text-text mb-6 font-heading tracking-tight">{dossier.careerDna.primaryDomain}</h4>
                                <Badge variant="primary" size="lg" className="font-mono pr-4 pl-3.5 py-2">
                                    <Sparkles className="w-4 h-4 mr-2.5 text-brand-light" /> {dossier.careerDna.confidence}% Match Confidence
                                </Badge>
                            </div>
                            <div className="p-8 bg-surface-muted/30">
                                <p className="text-[10px] font-bold text-text-dim uppercase tracking-widest mb-4">Competency Highlights</p>
                                <div className="space-y-4">
                                    {dossier.careerDna.strengths?.map((s, i) => (
                                        <div key={i} className="flex items-center gap-3 text-sm text-text-muted font-medium">
                                            <div className="w-1.5 h-1.5 rounded-full bg-brand shrink-0" />
                                            {s}
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </Card>
                </div>
            )}

            {/* Curriculum Insight */}
            {dossier.curriculumInsight && (
                <div className="space-y-4">
                    <h3 className="text-base font-semibold text-text font-heading flex items-center gap-2">
                        <FileText className="w-5 h-5 text-brand" /> Strategic Educational Mapping
                    </h3>
                    <Card borderStyle="dashed" className="bg-white border-2">
                        <CardContent className="p-6">
                            <div className="flex flex-col sm:flex-row items-start gap-6">
                                <div className="w-12 h-12 rounded-xl bg-surface-muted border border-border flex items-center justify-center shrink-0 text-brand shadow-sm">
                                    <Target className="w-6 h-6" />
                                </div>
                                <div>
                                    <h4 className="text-base font-bold text-text mb-1 font-heading">Target Professional Cluster: {dossier.curriculumInsight.targetCareer}</h4>
                                    <p className="text-sm text-text-muted leading-relaxed mt-3">
                                        {dossier.curriculumInsight.summary}
                                    </p>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            )}
        </div>

        {/* Sidebar */}
        <div className="lg:col-span-4 space-y-8">
            {/* Recent Activities */}
            <Card padding="none" className="overflow-hidden">
                <CardHeader border={true} className="p-6 pb-4 bg-surface-muted/30">
                    <CardTitle className="text-sm flex items-center gap-2">
                        <Activity className="w-4 h-4 text-brand" /> Real-time Activity Hub
                    </CardTitle>
                </CardHeader>
                <div className="divide-y divide-border">
                    {dossier.recentActivities.length === 0 ? (
                        <div className="p-10 text-center">
                            <p className="text-sm text-text-dim italic">No recorded activity observed in current cycle.</p>
                        </div>
                    ) : (
                        dossier.recentActivities.slice(0, 6).map((activity, i) => (
                            <div key={i} className="p-5 flex gap-4 hover:bg-surface-muted/50 transition-colors duration-200">
                                <div className="w-9 h-9 rounded-lg bg-surface-muted border border-border flex items-center justify-center shrink-0">
                                    <Activity className="w-4 h-4 text-brand" />
                                </div>
                                <div className="min-w-0">
                                    <p className="text-sm font-semibold text-text truncate">{activity.title}</p>
                                    <p className="text-[10px] text-text-dim mt-1 font-bold uppercase font-tabular tracking-wide font-mono">
                                        {new Intl.DateTimeFormat(undefined, { month: 'short', day: 'numeric' }).format(new Date(activity.date))}
                                    </p>
                                </div>
                            </div>
                        ))
                    )}
                </div>
                <CardFooter border={true} className="bg-surface-muted/30">
                    <Button variant="ghost" size="sm" className="w-full text-[10px] font-bold uppercase tracking-widest hover:bg-white text-text-muted">Download Activity Audit</Button>
                </CardFooter>
            </Card>

            <Card className="bg-brand text-white border-none shadow-premium relative overflow-hidden">
                <div className="absolute top-0 right-0 p-4 opacity-10 pointer-events-none">
                    <Sparkles className="w-24 h-24" />
                </div>
                <div className="relative z-10 p-1">
                    <div className="flex items-center gap-3 mb-5">
                        <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center shrink-0">
                            <Sparkles className="w-4 h-4 text-brand-light" />
                        </div>
                        <h4 className="text-xs font-bold uppercase tracking-widest text-brand-light">Growth Catalyst</h4>
                    </div>
                    <p className="text-sm text-white/70 leading-relaxed mb-8">
                        Our model predicts a <span className="text-white font-bold">12% Readiness surge</span> if you complete 2 more verifications this week.
                    </p>
                    <Link to="/dashboard/skill-verification">
                      <Button variant="secondary" size="sm" className="w-full bg-white text-text border-none hover:bg-white/90" iconRight={ChevronRight}>Schedule Session</Button>
                    </Link>
                </div>
            </Card>

            <Card className="bg-surface-muted/20 border-border border-dashed">
                <CardContent className="p-5">
                    <div className="flex items-start gap-3">
                        <Info className="w-4 h-4 text-text-dim mt-0.5" />
                        <p className="text-[11px] text-text-muted leading-relaxed">
                            Industrial analytics are updated in real-time. Export your dossier for official use in placement applications or internship submissions.
                        </p>
                    </div>
                </CardContent>
            </Card>
        </div>
      </div>
    </div>
  );
}
