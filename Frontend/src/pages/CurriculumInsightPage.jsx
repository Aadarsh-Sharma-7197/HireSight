import { useState, useRef, useCallback, useEffect } from "react";
import { Link } from "react-router-dom";
// eslint-disable-next-line no-unused-vars
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  Upload,
  FileText,
  X,
  BookOpen,
  Target,
  Lightbulb,
  CheckCircle2,
  AlertCircle,
  ChevronDown,
  ChevronUp,
  Loader2,
  BarChart2,
  Zap,
  Info,
  RefreshCw,
  TrendingUp,
  ChevronRight,
  ShieldCheck,
  Brain,
  Sparkles,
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
import StatCard from "../components/dashboard/StatCard";
import LoadingState from "../components/dashboard/LoadingState";
import { jsPDF } from "jspdf";
import autoTable from "jspdf-autotable";
import clsx from "clsx";

// ─── PDF text extraction ───────────────────────────────────────────────────
async function extractPdfData(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const base64 = e.target.result.split(",")[1];
      const textReader = new FileReader();
      textReader.onload = (te) => {
        const raw = te.target.result || "";
        const text = raw
          .replace(/[^\x20-\x7E\n\r\t]/g, " ")
          .replace(/\s{3,}/g, "\n")
          .trim();
        resolve({ base64, text: text.slice(0, 60000) });
      };
      textReader.onerror = reject;
      textReader.readAsText(file);
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

// ─── Priority config ─────────────────────────────────────────────────────────
const PRIORITY_THEME = {
  Critical: {
    badge: "danger",
    border: "border-danger/20 bg-danger-light/30",
    text: "text-danger",
    label: "Critical Focus",
  },
  High: {
    badge: "warning",
    border: "border-warning/20 bg-warning-light/30",
    text: "text-warning-strong",
    label: "High Priority",
  },
  Medium: {
    badge: "info",
    border: "border-info/20 bg-info-light/30",
    text: "text-info-strong",
    label: "Core Subject",
  },
  Low: {
    badge: "neutral",
    border: "border-border bg-surface-muted/50",
    text: "text-text-muted",
    label: "Foundational",
  },
};

// ─── Sub-components ──────────────────────────────────────────────────────────

function UploadZone({ file, onFile, onClear, disabled }) {
  const inputRef = useRef(null);
  const [dragging, setDragging] = useState(false);

  const handleDrop = useCallback(
    (e) => {
      e.preventDefault();
      setDragging(false);
      const dropped = e.dataTransfer.files[0];
      if (dropped?.type === "application/pdf") onFile(dropped);
    },
    [onFile],
  );

  return (
    <div
      onDragOver={(e) => {
        e.preventDefault();
        setDragging(true);
      }}
      onDragLeave={() => setDragging(false)}
      onDrop={handleDrop}
      onClick={() => !file && !disabled && inputRef.current?.click()}
      className={clsx(
        "relative border-2 border-dashed transition-all cursor-pointer rounded-xl p-8 flex flex-col items-center justify-center text-center group",
        file
          ? "border-brand-subtle bg-brand-subtle/20 cursor-default"
          : dragging
            ? "border-brand bg-brand-subtle/50"
            : "border-border hover:border-brand/40 hover:bg-surface-muted/50",
        disabled ? "opacity-50 cursor-not-allowed" : "",
      )}
    >
      <input
        ref={inputRef}
        type="file"
        accept="application/pdf"
        className="hidden"
        disabled={disabled}
        onChange={(e) => e.target.files[0] && onFile(e.target.files[0])}
      />

      {file ? (
        <div className="w-full flex items-center gap-5">
          <div className="w-12 h-12 rounded-xl bg-white border border-brand-subtle flex items-center justify-center shrink-0 shadow-sm transition-transform group-hover:scale-105">
            <FileText className="w-6 h-6 text-brand" />
          </div>
          <div className="flex-1 min-w-0 text-left">
            <p className="text-sm font-semibold text-text truncate">
              {file.name}
            </p>
            <p className="text-xs text-text-muted mt-0.5 font-tabular">
              {(file.size / 1024).toFixed(0)} KB • PDF Document
            </p>
          </div>
          {!disabled && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                onClear();
              }}
              className="w-10 h-10 rounded-lg flex items-center justify-center text-text-dim hover:bg-danger-light hover:text-danger transition-all border border-transparent hover:border-danger/10"
              aria-label="Remove file"
            >
              <X className="w-5 h-5" />
            </button>
          )}
        </div>
      ) : (
        <>
          <div className="w-16 h-16 rounded-2xl bg-surface-muted border border-border flex items-center justify-center mb-5 group-hover:bg-white group-hover:border-brand-subtle transition-all">
            <Upload className="w-8 h-8 text-text-dim group-hover:text-brand transition-colors" />
          </div>
          <div className="space-y-1">
            <p className="text-sm font-semibold text-text">
              Drop your syllabus here
            </p>
            <p className="text-xs text-text-muted">
              Only PDF documents with a text layer are supported
            </p>
          </div>
          <Button
            variant="outline"
            size="sm"
            className="mt-6 pointer-events-none group-hover:bg-white"
          >
            Browse Files
          </Button>
        </>
      )}
    </div>
  );
}

function ScoreIndicator({ score }) {
  return (
    <div className="flex items-center gap-3">
      <div className="w-24 h-1.5 bg-surface-muted rounded-full overflow-hidden border border-border/50">
        <div
          className="h-full bg-brand transition-all duration-1000 ease-out"
          style={{ width: `${score * 10}%` }}
        />
      </div>
      <span className="text-[10px] font-bold font-tabular text-text-muted uppercase tracking-wider">
        {score}/10 Relevance
      </span>
    </div>
  );
}

function SubjectItem({ subject }) {
  const [open, setOpen] = useState(false);
  const theme = PRIORITY_THEME[subject.priorityLevel] || PRIORITY_THEME.Medium;

  return (
    <Card
      padding="none"
      className="overflow-hidden border-border transition-all hover:shadow-sm"
    >
      <button
        onClick={() => setOpen((v) => !v)}
        className={clsx(
          "w-full flex items-center gap-5 px-5 py-4 text-left transition-colors border-l-4",
          theme.border.split(" ")[0],
          open ? "bg-surface-muted/50" : "hover:bg-surface-muted/30",
        )}
      >
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-3 mb-1.5">
            <span className="text-sm font-semibold text-text font-heading truncate">
              {subject.subjectName}
            </span>
            {subject.subjectCode && (
              <Badge
                variant="neutral"
                size="sm"
                className="font-mono text-[10px]"
              >
                {subject.subjectCode}
              </Badge>
            )}
          </div>
          <ScoreIndicator score={subject.relevanceScore} />
        </div>

        <div className="flex items-center gap-4 shrink-0">
          <Badge
            variant={theme.badge}
            size="sm"
            className="font-bold border border-current/10"
          >
            {theme.label}
          </Badge>
          <div
            className={clsx(
              "transition-transform duration-200",
              open && "rotate-180",
            )}
          >
            <ChevronDown className="w-4 h-4 text-text-dim" />
          </div>
        </div>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2, ease: "easeInOut" }}
            className="overflow-hidden border-t border-border bg-white"
          >
            <div className="p-5 space-y-6">
              <div className="flex gap-3">
                <Lightbulb className="w-5 h-5 text-brand shrink-0 mt-0.5" />
                <p className="text-sm text-text-muted leading-relaxed">
                  {subject.reason}
                </p>
              </div>

              <div className="grid sm:grid-cols-2 gap-8 pt-2">
                {subject.focusTopics?.length > 0 && (
                  <div>
                    <h5 className="text-[10px] font-bold text-text uppercase tracking-widest mb-3 flex items-center gap-2">
                      <Target className="w-3.5 h-3.5 text-brand" /> High Impact
                      Topics
                    </h5>
                    <div className="flex flex-wrap gap-2">
                      {subject.focusTopics.map((t, i) => (
                        <span
                          key={i}
                          className="text-[11px] font-medium bg-surface-muted text-text border border-border px-2.5 py-1 rounded-lg"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
                {subject.skipTopics?.length > 0 && (
                  <div>
                    <h5 className="text-[10px] font-bold text-text-dim uppercase tracking-widest mb-3 flex items-center gap-2">
                      <Zap className="w-3.5 h-3.5 text-text-dim" /> Secondary
                      Topics
                    </h5>
                    <div className="flex flex-wrap gap-2">
                      {subject.skipTopics.map((t, i) => (
                        <span
                          key={i}
                          className="text-[11px] font-medium bg-white text-text-dim border border-border px-2.5 py-1 rounded-lg line-through decoration-text-dim/50"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </Card>
  );
}

// ─── Main page ────────────────────────────────────────────────────────────────

export default function CurriculumInsightPage() {
  const { api } = useAuth();
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);
  const [error, setError] = useState("");
  const [insight, setInsight] = useState(null);
  const [cached, setCached] = useState(false);
  const [suggestedDomain, setSuggestedDomain] = useState("");

  useEffect(() => {
    const fetchExisting = async () => {
      try {
        const dnaResponse = await api.get("/career-dna/report");
        if (dnaResponse.data?.report?.domainFit?.primaryDomain) {
          setSuggestedDomain(dnaResponse.data.report.domainFit.primaryDomain);
        }
        const { data } = await api.get("/curriculum/insight");
        if (data.insight) setInsight(data.insight);
      } catch (err) {
        if (err.response?.status !== 404)
          console.error("Initial load error:", err);
      } finally {
        setFetching(false);
      }
    };
    fetchExisting();
  }, [api]);

  const sortedSubjects = insight?.analysis?.focusSubjects
    ? [...insight.analysis.focusSubjects].sort(
        (a, b) => (b.relevanceScore ?? 0) - (a.relevanceScore ?? 0),
      )
    : [];

  const handleDownloadPDF = () => {
    if (!insight) return;
    const doc = new jsPDF();
    const pageWidth = doc.internal.pageSize.getWidth();
    doc.setFillColor(15, 23, 42);
    doc.rect(0, 0, pageWidth, 40, "F");
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(24);
    doc.setFont("helvetica", "bold");
    doc.text("HireSight", 15, 26);
    doc.setFontSize(10);
    doc.setFont("helvetica", "normal");
    doc.text("AI-Tailored Curriculum Strategy", 15, 33);
    let currentY = 55;
    doc.setTextColor(15, 23, 42);
    doc.setFontSize(16);
    doc.setFont("helvetica", "bold");
    doc.text("Strategic Analysis", 15, currentY);
    currentY += 10;
    doc.setFontSize(11);
    doc.setFont("helvetica", "normal");
    const summaryText = doc.splitTextToSize(
      insight.analysis?.summary || "",
      pageWidth - 30,
    );
    doc.text(summaryText, 15, currentY);
    currentY += summaryText.length * 6 + 15;
    autoTable(doc, {
      startY: currentY,
      head: [["Subject", "Score", "Priority", "Strategic Context"]],
      body: sortedSubjects.map((s) => [
        s.subjectName,
        `${s.relevanceScore}/10`,
        s.priorityLevel,
        s.reason,
      ]),
      styles: { fontSize: 9, cellPadding: 4 },
      headStyles: { fillColor: [37, 99, 235] },
      columnStyles: { 3: { cellWidth: 80 } },
    });
    doc.save(
      `HireSight_Strategy_${new Date().toISOString().split("T")[0]}.pdf`,
    );
  };

  const handleGenerate = async () => {
    if (!file) return;
    setLoading(true);
    setError("");
    try {
      const { base64, text } = await extractPdfData(file);
      if (!text || text.length < 100) {
        throw new Error("Could not extract readable text layer from PDF.");
      }
      const { data } = await api.post("/curriculum/insight", {
        syllabusBase64: base64,
        syllabusText: text,
      });
      setInsight(data.insight);
      setCached(data.cached);
    } catch (err) {
      const msg =
        err.response?.data?.message || err.message || "Something went wrong.";
      setError(
        err.response?.data?.code === "NO_CAREER_DNA"
          ? "Please complete your Career DNA identification first to personalize this analysis."
          : msg,
      );
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setInsight(null);
    setCached(false);
    setError("");
    setFile(null);
  };

  if (fetching)
    return (
      <LoadingState message="Restoring curriculum records..." fullScreen />
    );

  return (
    <div className="max-w-6xl mx-auto space-y-8 pb-12">
      <DashboardHeader
        title="Curriculum Alignment"
        subtitle="AI-Powered identification of critical subjects based on your industrial domain path."
        badge="Strategy"
        icon={BookOpen}
        actions={
          insight && (
            <div className="flex gap-2">
              <Button
                variant="secondary"
                size="sm"
                icon={RefreshCw}
                onClick={handleReset}
              >
                New Analysis
              </Button>
              <Button size="sm" icon={FileText} onClick={handleDownloadPDF}>
                Download Strategy
              </Button>
            </div>
          )
        }
      />

      <AnimatePresence mode="wait">
        {!insight ? (
          <motion.div
            key="config"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="grid lg:grid-cols-12 gap-10"
          >
            <div className="lg:col-span-7 space-y-8">
              <Card className="p-8 border-none shadow-xl bg-white relative overflow-hidden">
                <div
                  className="absolute top-0 right-0 p-8 opacity-5 pointer-events-none"
                  aria-hidden="true"
                >
                  <ShieldCheck className="w-40 h-40" />
                </div>
                <div className="relative z-10">
                  <h2 className="text-xl font-bold text-text mb-2 font-heading">
                    Initialization
                  </h2>
                  <p className="text-sm text-text-muted mb-8 max-w-md">
                    Upload your university curriculum PDF. Our engine will map
                    every subject to its industrial practical relevance.
                  </p>

                  <UploadZone
                    file={file}
                    onFile={setFile}
                    onClear={() => setFile(null)}
                    disabled={loading}
                  />

                  {error && (
                    <div className="mt-6 p-4 rounded-xl bg-danger-light border border-danger/10 flex items-start gap-3 animate-in fade-in slide-in-from-top-2">
                      <AlertCircle className="w-4 h-4 text-danger shrink-0 mt-0.5" />
                      <p className="text-sm font-medium text-danger">{error}</p>
                    </div>
                  )}

                  <div className="mt-10">
                    <Button
                      onClick={handleGenerate}
                      disabled={!file}
                      loading={loading}
                      className="w-full h-12 shadow-lg shadow-brand/10"
                      size="lg"
                      icon={Zap}
                    >
                      {loading
                        ? "Analysing Industrial Relevance..."
                        : "Generate Strategic Guide"}
                    </Button>
                  </div>
                </div>
              </Card>

              <div className="grid sm:grid-cols-2 gap-4">
                <Card padding="sm" className="bg-surface-muted/30">
                  <div className="flex gap-4">
                    <div className="w-10 h-10 rounded-lg bg-white border border-border flex items-center justify-center shrink-0">
                      <Brain className="w-5 h-5 text-brand" />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-text uppercase tracking-wider mb-1">
                        Mapping Engine
                      </h4>
                      <p className="text-xs text-text-muted leading-relaxed">
                        Cross-references subjects with 2,500+ industrial job
                        role requirements.
                      </p>
                    </div>
                  </div>
                </Card>
                <Card padding="sm" className="bg-surface-muted/30">
                  <div className="flex gap-4">
                    <div className="w-10 h-10 rounded-lg bg-white border border-border flex items-center justify-center shrink-0">
                      <Target className="w-5 h-5 text-brand" />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-text uppercase tracking-wider mb-1">
                        Priority Focus
                      </h4>
                      <p className="text-xs text-text-muted leading-relaxed">
                        Identifies high-impact topics to master for your
                        specific placement domain.
                      </p>
                    </div>
                  </div>
                </Card>
              </div>
            </div>

            <div className="lg:col-span-5 space-y-6">
              {suggestedDomain && (
                <Card className="bg-text text-white border-none shadow-xl overflow-hidden group">
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-brand blur-[100px] opacity-20 pointer-events-none" />
                  <div className="relative z-10 p-2">
                    <div className="flex items-center gap-3 mb-4">
                      <Target className="w-5 h-5 text-brand-light" />
                      <h3 className="text-sm font-semibold uppercase tracking-widest text-brand-light">
                        DNA Context
                      </h3>
                    </div>
                    <p className="text-3xl font-bold font-heading tracking-tight mb-2">
                      {suggestedDomain}
                    </p>
                    <p className="text-sm text-white/60 mb-8 leading-relaxed">
                      Analysis is automatically tuned for your identified career
                      path.
                    </p>
                    <Link to="/dashboard/career-dna">
                      <Button
                        variant="secondary"
                        className="bg-white/10 text-white border-white/20 hover:bg-white/20 w-full"
                        size="sm"
                        iconRight={ChevronRight}
                      >
                        View Career DNA
                      </Button>
                    </Link>
                  </div>
                </Card>
              )}

              <Card>
                <CardHeader border={true} className="pb-4">
                  <CardTitle className="text-sm flex items-center gap-2">
                    <Info className="w-4 h-4 text-brand" /> How it Works
                  </CardTitle>
                </CardHeader>
                <CardContent className="pt-6">
                  <div className="space-y-6">
                    {[
                      {
                        t: "Extract",
                        d: "Neural scanning of syllabus text components.",
                      },
                      {
                        t: "Map",
                        d: "Alignment with your primary Career DNA domain.",
                      },
                      {
                        t: "Insight",
                        d: "Priority identification for placement prep.",
                      },
                    ].map((step, i) => (
                      <div key={i} className="flex gap-4">
                        <span className="w-6 h-6 rounded-lg bg-surface-muted border border-border text-[10px] font-bold flex items-center justify-center shrink-0 mt-0.5">
                          {i + 1}
                        </span>
                        <div>
                          <p className="text-sm font-semibold text-text">
                            {step.t}
                          </p>
                          <p className="text-xs text-text-muted mt-0.5">
                            {step.d}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="results"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-8"
          >
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              <StatCard
                label="Subjects Analysed"
                value={sortedSubjects.length}
                icon={FileText}
              />
              <StatCard
                label="Critical Depth"
                value={
                  sortedSubjects.filter((s) => s.priorityLevel === "Critical")
                    .length
                }
                icon={AlertCircle}
                active={sortedSubjects.some(
                  (s) => s.priorityLevel === "Critical",
                )}
              />
              <StatCard
                label="High Intensity"
                value={
                  sortedSubjects.filter((s) => s.priorityLevel === "High")
                    .length
                }
                icon={TrendingUp}
              />
              <StatCard
                label="Strategic Wins"
                value={insight.analysis?.quickWins?.length ?? 0}
                icon={Zap}
              />
            </div>

            <div className="grid lg:grid-cols-12 gap-10">
              <div className="lg:col-span-8 space-y-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-base font-semibold text-text font-heading flex items-center gap-2">
                    <BarChart2 className="w-5 h-5 text-brand" /> Industrial
                    Breakdown
                  </h3>
                  {cached && (
                    <Badge
                      variant="neutral"
                      size="sm"
                      className="bg-surface-muted"
                    >
                      <CheckCircle2 className="w-3 h-3 mr-1.5" /> Synchronized
                    </Badge>
                  )}
                </div>

                {insight.analysis?.summary && (
                  <Card className="bg-brand text-white border-none shadow-premium relative overflow-hidden group mb-8">
                    <div className="absolute top-0 right-0 p-4 opacity-10 pointer-events-none">
                      <Brain className="w-20 h-20" />
                    </div>
                    <CardContent className="p-6 relative z-10 flex gap-4">
                      <Sparkles className="w-6 h-6 text-brand-light shrink-0" />
                      <p className="text-sm font-medium leading-relaxed">
                        {insight.analysis.summary}
                      </p>
                    </CardContent>
                  </Card>
                )}

                <div className="space-y-4">
                  {sortedSubjects.length > 0 ? (
                    sortedSubjects.map((subject, i) => (
                      <SubjectItem key={i} subject={subject} />
                    ))
                  ) : (
                    <Card className="p-12 text-center border-dashed border-2">
                      <BookOpen className="w-10 h-10 text-text-dim mx-auto mb-4" />
                      <p className="text-sm text-text-muted">
                        No structured subject breakdown could be extracted.
                      </p>
                      <Button
                        variant="outline"
                        size="sm"
                        className="mt-6"
                        onClick={handleReset}
                      >
                        Try Another File
                      </Button>
                    </Card>
                  )}
                </div>
              </div>

              <div className="lg:col-span-4 space-y-6">
                {insight.analysis?.generalAdvice && (
                  <Card className="border-border">
                    <CardHeader
                      border={true}
                      className="pb-4 bg-surface-muted/30 rounded-t-xl"
                    >
                      <CardTitle className="text-sm flex items-center gap-2">
                        <TrendingUp className="w-4 h-4 text-brand" /> Strategic
                        Context
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="pt-6">
                      <p className="text-sm text-text-muted leading-relaxed font-medium">
                        {insight.analysis.generalAdvice}
                      </p>
                    </CardContent>
                  </Card>
                )}

                {insight.analysis?.quickWins?.length > 0 && (
                  <Card>
                    <CardHeader
                      border={true}
                      className="pb-4 bg-surface-muted/30 rounded-t-xl"
                    >
                      <CardTitle className="text-sm flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-success" /> High
                        Yield Activity
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="pt-6">
                      <ul className="space-y-4">
                        {insight.analysis.quickWins.map((tip, i) => (
                          <li key={i} className="flex gap-3">
                            <span className="w-1.5 h-1.5 rounded-full bg-success mt-1.5 shrink-0" />
                            <p className="text-sm text-text-muted leading-snug">
                              {tip}
                            </p>
                          </li>
                        ))}
                      </ul>
                    </CardContent>
                  </Card>
                )}

                <div className="bg-brand-subtle/20 border border-brand-subtle rounded-2xl p-6 relative overflow-hidden group">
                  <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
                    <FileText className="w-20 h-20" />
                  </div>
                  <h4 className="text-sm font-bold text-brand uppercase tracking-widest mb-3">
                    Target Profile
                  </h4>
                  <p className="text-xl font-bold text-text truncate mb-1">
                    {insight.targetCareer}
                  </p>
                  <p className="text-xs text-text-muted mb-6">
                    Alignment confirmed via industrial mapping.
                  </p>
                  <Button
                    variant="primary"
                    size="sm"
                    className="w-full"
                    onClick={handleDownloadPDF}
                    icon={FileText}
                  >
                    Export Strategy PDF
                  </Button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
