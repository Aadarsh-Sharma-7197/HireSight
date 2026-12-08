import { useEffect, useState, useMemo } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  Download,
  RefreshCw,
  Target,
  Brain,
  Zap,
  Building2,
  TrendingUp,
  Compass,
  Hexagon,
  Award,
  ChevronRight,
  Clock,
  Sparkles,
  ShieldCheck,
  Star,
  Info,
  ChevronDown,
  Layout,
  FileText
} from "lucide-react";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import Button from "../components/ui/Button";
import Badge from "../components/ui/Badge";
import Card, { CardHeader, CardTitle, CardDescription, CardContent } from "../components/ui/Card";
import DashboardHeader from "../components/dashboard/DashboardHeader";
import LoadingState from "../components/dashboard/LoadingState";

/**
 * AI Content Parser to handle structured rendering
 */
function AIFormattedContent({ content, fallback = "No data available." }) {
  // Simple parser for AI text (paragraphs and bullet points)
  const segments = useMemo(() => {
    if (!content) return [];
    return content.split('\n').filter(line => line.trim() !== '').map(line => {
      if (line.trim().startsWith('-') || line.trim().startsWith('*')) {
        return { type: 'list-item', text: line.trim().substring(1).trim() };
      }
      if (line.trim().match(/^[0-9]+\./)) {
        return { type: 'list-item', text: line.trim().replace(/^[0-9]+\./, '').trim() };
      }
      return { type: 'paragraph', text: line.trim() };
    });
  }, [content]);

  if (!content) return <p className="text-text-muted italic">{fallback}</p>;

  return (
    <div className="space-y-4">
      {segments.map((segment, i) => (
        segment.type === 'list-item' ? (
          <div key={i} className="flex gap-3 px-1">
            <div className="w-1.5 h-1.5 mt-2 rounded-full bg-brand shrink-0" />
            <p className="text-sm sm:text-base text-text-muted leading-relaxed font-regular">{segment.text}</p>
          </div>
        ) : (
          <p key={i} className="text-sm sm:text-base text-text leading-relaxed font-medium">
            {segment.text}
          </p>
        )
      ))}
    </div>
  );
}

export default function CareerDnaReportPage() {
  const { api } = useAuth();
  const navigate = useNavigate();
  const [report, setReport] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const downloadPdf = () => {
    if (!report) return;
    const doc = new jsPDF();
    const pageWidth = doc.internal.pageSize.getWidth();
    doc.setFillColor(15, 23, 42);
    doc.rect(0, 0, pageWidth, 40, "F");
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(22);
    doc.setFont("helvetica", "bold");
    doc.text("HireSight", 15, 25);
    doc.setFontSize(10);
    doc.setFont("helvetica", "normal");
    doc.text("Career DNA Analysis — Neural Identification", 15, 32);

    // Summary info
    doc.setTextColor(15, 23, 42);
    doc.setFontSize(16);
    doc.text("Industrial Alignment Result", 15, 55);
    doc.setFontSize(20);
    doc.setTextColor(37, 99, 235);
    doc.text(report.domainFit?.primaryDomain || "N/A", 15, 65);

    autoTable(doc, {
      startY: 80,
      head: [["Metric", "Assessment Output"]],
      body: [
        ["Match Confidence", `${report.domainFit?.confidence || 0}%`],
        ["Secondary Domains", report.domainFit?.secondaryDomains?.join(", ") || "None"],
        ["Thinking Style", report.thinkingStyle],
        ["Market Outlook", report.marketOutlook],
      ],
      styles: { fontSize: 10, cellPadding: 6 },
      headStyles: { fillColor: [37, 99, 235] },
    });

    doc.save(`HireSight_CareerDNA_${new Date().toISOString().split('T')[0]}.pdf`);
  };

  useEffect(() => {
    const fetchReport = async () => {
      try {
        const { data } = await api.get("/career-dna/report");
        if (data.report) {
          setReport(data.report);
        } else {
          setError("No report found. Please complete the assessment.");
        }
      } catch (err) {
        setError(err.response?.data?.message || "Internal data retrieval failure.");
      } finally {
        setLoading(false);
      }
    };
    fetchReport();
  }, [api]);

  if (loading) return <LoadingState message="Synthesizing neural identification report..." fullScreen />;

  if (error)
    return (
      <div className="max-w-2xl mx-auto py-20 px-4">
        <Card className="text-center p-12 border-none shadow-xl bg-white animate-in slide-in-from-bottom-10 duration-500">
          <div className="w-20 h-20 bg-danger/10 text-danger rounded-[2rem] flex items-center justify-center mx-auto mb-8 border border-danger/20">
            <Info className="w-10 h-10" />
          </div>
          <h2 className="text-2xl font-bold text-text mb-3 font-heading tracking-tight">Protocol Interrupted</h2>
          <p className="text-sm text-text-muted mb-10 leading-relaxed max-w-sm mx-auto">{error}</p>
          <div className="flex gap-4 justify-center">
            <Button size="lg" onClick={() => navigate("/dashboard/career-dna")} variant="secondary" className="px-10">Back to DNA</Button>
            <Button size="lg" onClick={() => navigate("/dashboard/career-dna/questions")} className="px-10">Initialize Now</Button>
          </div>
        </Card>
      </div>
    );

  if (!report) return null;

  return (
    <div className="max-w-6xl mx-auto space-y-12 pb-24 animate-in fade-in duration-500 px-4">
      <DashboardHeader
        title="Industrial DNA Synopsis"
        subtitle="Mathematical identification of your dominant career trajectory and industrial compatibility."
        badge="Neural Report"
        icon={Hexagon}
        actions={
          <div className="flex items-center gap-2">
            <Button variant="secondary" size="sm" icon={Download} onClick={downloadPdf}>Export PDF</Button>
            <Button size="sm" icon={RefreshCw} onClick={() => navigate("/dashboard/career-dna/questions")} id="recalibrate-btn">Recalibrate</Button>
          </div>
        }
      />

      {/* Hero Header - Deep Impact */}
      <div className="relative group">
        <Card className="relative overflow-hidden border-none shadow-2xl bg-[#0f172a] text-white p-0 rounded-[2.5rem] ring-1 ring-white/10">
          {/* Visual Flair */}
          <div className="absolute top-0 right-0 p-12 opacity-[0.05] pointer-events-none group-hover:scale-110 transition-transform duration-1000" aria-hidden="true">
            <Compass className="w-80 h-80 rotate-12" />
          </div>
          <div className="absolute -left-20 -bottom-20 w-64 h-64 bg-brand blur-[120px] opacity-20 pointer-events-none" />

          <div className="p-8 sm:p-16 relative z-10">
            <div className="flex flex-col lg:flex-row items-start lg:items-end justify-between gap-12">
              <div className="space-y-8 flex-1">
                <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-md">
                  <Zap className="w-4 h-4 text-brand-light animate-pulse" />
                  <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/60">Verified Neural Path</span>
                </div>
                <h1 className="text-5xl sm:text-6xl font-bold tracking-tight font-heading leading-[1.05] text-white">
                  {report.domainFit?.primaryDomain}
                </h1>
                <div className="flex flex-wrap gap-3">
                  {report.domainFit?.secondaryDomains?.map((d, i) => (
                    <Badge key={i} variant="outline" className="text-white/70 border-white/10 bg-white/5 font-mono text-[10px] px-4 py-1 tracking-widest uppercase">
                      {d}
                    </Badge>
                  ))}
                </div>
              </div>

              <div className="shrink-0 p-8 rounded-3xl bg-white/[0.03] border border-white/10 backdrop-blur-sm lg:text-right">
                <div className="flex items-center lg:justify-end gap-2 mb-4">
                  <Target className="w-4 h-4 text-white/40" />
                  <p className="text-[10px] font-bold text-white/40 uppercase tracking-[0.2em]">Calibration Match</p>
                </div>
                <p className="text-7xl font-bold font-tabular text-brand leading-none tracking-tighter drop-shadow-2xl shadow-brand/50">{report.domainFit?.confidence || 0}%</p>
              </div>
            </div>
          </div>
          <div className="bg-white/[0.03] px-10 py-6 border-t border-white/5 flex items-center justify-between">
            <div className="flex items-center gap-3 text-white/40 group-hover:text-white/60 transition-colors">
              <ShieldCheck className="w-4 h-4 text-brand-light" />
              <p className="text-[10px] font-bold uppercase tracking-widest font-mono">Dossier-ID: HS-{report._id?.substring(0, 8).toUpperCase() || 'Neural-Alpha'}</p>
            </div>
            <div className="hidden sm:flex items-center gap-2">
              <Sparkles className="w-3.5 h-3.5 text-brand" />
              <span className="text-[10px] font-bold text-white/40 uppercase tracking-widest">High Integrity Signal</span>
            </div>
          </div>
        </Card>
      </div>

      <div className="grid lg:grid-cols-12 gap-12 items-start">
        {/* Main Insights Panel */}
        <div className="lg:col-span-8 space-y-12">
          {/* AI Reasoning Section */}
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-brand/10 flex items-center justify-center">
                  <Target className="w-5 h-5 text-brand" />
                </div>
                <h3 className="text-xl font-bold text-text font-heading tracking-tight">Deep Reasoning Analysis</h3>
              </div>
              <Badge variant="neutral" className="border-border px-3 py-1 font-mono text-[10px] uppercase">Model: Neural-V2</Badge>
            </div>
            <Card className="bg-white border-2 border-border shadow-lg p-10 hover:border-brand transition-colors duration-500">
              <AIFormattedContent content={report.reasoning} fallback="AI synthesis pending..." />
            </Card>
          </div>

          {/* Cognitive Grid */}
          <div className="grid sm:grid-cols-2 gap-8">
            <div className="space-y-4">
              <h4 className="text-[11px] font-bold text-text-muted uppercase tracking-widest flex items-center gap-3 px-1">
                <Brain className="w-4 h-4 text-brand" /> Cognitive Archetype
              </h4>
              <Card className="bg-surface-muted/30 border-border p-8 h-full rounded-3xl">
                <AIFormattedContent content={report.thinkingStyle} />
              </Card>
            </div>
            <div className="space-y-4">
              <h4 className="text-[11px] font-bold text-text-muted uppercase tracking-widest flex items-center gap-3 px-1">
                <Building2 className="w-4 h-4 text-brand" /> Ecosystem Alignment
              </h4>
              <Card className="bg-surface-muted/30 border-border p-8 h-full rounded-3xl">
                <AIFormattedContent content={report.cultureFit} />
              </Card>
            </div>
          </div>

          {/* Strengths Visualization */}
          <div className="space-y-8">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-brand/10 flex items-center justify-center">
                <Zap className="w-5 h-5 text-brand" />
              </div>
              <h3 className="text-xl font-bold text-text font-heading tracking-tight">Core Neural Markers</h3>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {report.strengths?.map((s, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="flex items-center gap-5 p-5 rounded-3xl bg-white border border-border shadow-sm group hover:ring-2 hover:ring-brand/10 hover:border-brand-subtle transition-all cursor-default"
                >
                  <div className="w-10 h-10 rounded-2xl bg-surface-muted border border-border flex items-center justify-center group-hover:bg-brand-subtle transition-colors">
                    <Star className="w-4 h-4 text-brand" />
                  </div>
                  <span className="text-base font-bold text-text tracking-tight">{s}</span>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Path implementation Strategy */}
          <div className="space-y-10 pt-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-brand/10 flex items-center justify-center">
                <Compass className="w-5 h-5 text-brand" />
              </div>
              <h3 className="text-xl font-bold text-text font-heading tracking-tight">Implementation Roadmap</h3>
            </div>
            <div className="relative space-y-10 pl-6 border-l-2 border-surface-muted ml-5 pt-2">
              {report.roadmap?.map((step, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.15 }}
                  className="relative group"
                >
                  {/* Connector Circle */}
                  <div className="absolute -left-[35px] top-4 w-6 h-6 rounded-full bg-white border-4 border-surface-muted shadow-sm transition-all group-hover:border-brand group-hover:scale-110 z-10" />

                  <Card className="bg-white border-2 border-border hover:shadow-2xl transition-all p-8 group overflow-hidden rounded-[2rem]">
                    <div className="absolute top-0 right-0 p-8 opacity-0 group-hover:opacity-[0.03] transition-opacity duration-700 pointer-events-none">
                      <Hexagon className="w-32 h-32" />
                    </div>
                    <div className="flex flex-col sm:flex-row gap-8 items-start relative z-10">
                      <div className="shrink-0 pt-1">
                        <Badge variant="neutral" className="bg-text text-white border-none px-4 py-1.5 font-mono text-[10px] uppercase font-bold tracking-[0.1em] rounded-lg">
                          {step.timeframe || `Phase 0${i + 1}`}
                        </Badge>
                      </div>
                      <div className="space-y-4 flex-1">
                        <h4 className="text-xl font-bold text-text font-heading tracking-tight flex items-center gap-2 group-hover:text-brand transition-colors">
                          {step.title}
                          <ArrowRight className="w-5 h-5 text-brand opacity-0 group-hover:opacity-100 transition-all -translate-x-2 group-hover:translate-x-0" />
                        </h4>
                        <p className="text-base text-text-muted leading-relaxed font-medium">
                          {step.description}
                        </p>
                      </div>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Tactical Column — Stick To Sidebar */}
        <div className="lg:col-span-4 space-y-8 lg:sticky lg:top-24">
          <Card className="bg-white border-2 border-border shadow-xl overflow-hidden p-0 rounded-[2rem]">
            <CardHeader border={true} className="bg-surface-muted/30 p-8">
              <CardTitle className="text-sm flex items-center gap-3 uppercase tracking-widest font-bold">
                <Layout className="w-4 h-4 text-brand" /> Career Archetypes
              </CardTitle>
            </CardHeader>
            <CardContent className="p-8">
              <div className="flex flex-wrap gap-2.5">
                {report.potentialRoles?.map((role, i) => (
                  <Badge key={i} variant="primary" className="px-5 py-2.5 font-bold text-[10px] uppercase tracking-wider border-brand/5 bg-brand-subtle/10 text-brand hover:bg-brand-subtle transition-colors">{role}</Badge>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card className="bg-brand/5 border-dashed border-2 border-brand/20 p-8 rounded-[2rem]">
            <div className="flex items-center gap-3 mb-6">
              <TrendingUp className="w-4 h-4 text-brand" />
              <h4 className="text-[10px] font-bold text-text uppercase tracking-widest font-mono">Market Synchronization</h4>
            </div>
            <p className="text-base text-brand-hover leading-relaxed italic font-bold">
              "{report.marketOutlook}"
            </p>
          </Card>

          {/* Premium CTA */}
          <div className="p-10 bg-brand border border-brand/10 rounded-[2.5rem] relative overflow-hidden group shadow-2xl shadow-brand/10">
            <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:scale-125 transition-transform duration-1000 pointer-events-none">
              <Award className="w-40 h-40 text-white" />
            </div>
            <div className="relative z-10">
              <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center mb-8 text-white backdrop-blur-md">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-white/50 mb-4">Tactical Unlock</h4>
              <p className="text-lg text-white font-bold mb-10 leading-snug">
                Export this dossier to your institutional profile to trigger the <span className="text-brand-light">Institutional Handshake Protocol</span>.
              </p>
              <Button variant="secondary" className="w-full bg-white text-brand border-none hover:bg-white/95 h-14 rounded-2xl font-bold text-sm shadow-2xl shadow-white/5" iconRight={ChevronRight} onClick={() => navigate("/dashboard/reports")}>Finalize Dossier</Button>
            </div>
          </div>

          <div className="p-8 bg-surface-muted/30 border border-border rounded-[2rem] flex items-start gap-4">
            <div className="w-10 h-10 rounded-xl bg-white border border-border flex items-center justify-center shrink-0 shadow-sm">
              <FileText className="w-5 h-5 text-brand" />
            </div>
            <div className="pt-0.5">
              <h5 className="text-[10px] font-bold text-text uppercase tracking-widest underline decoration-brand/30 underline-offset-4">Calibration Integrity</h5>
              <p className="text-xs text-text-muted mt-2 font-medium leading-relaxed">This DNA synopsis is architected via high-fidelity neural mapping. Recalibration is advised every fiscal quarter.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Utility icon reuse
const ArrowRight = (props) => <motion.div whileHover={{ x: 3 }} transition={{ type: "spring", stiffness: 400 }}><ChevronRight {...props} /></motion.div>;
