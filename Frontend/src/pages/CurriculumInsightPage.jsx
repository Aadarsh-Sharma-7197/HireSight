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
  CheckCircle,
  AlertCircle,
  ChevronDown,
  ChevronUp,
  Loader2,
  TrendingUp,
  BarChart2,
  Zap,
  Info,
  RefreshCw,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";
import Button from "../components/ui/Button";
import Badge from "../components/ui/Badge";
import { jsPDF } from "jspdf";
import autoTable from "jspdf-autotable";

// ─── PDF text extraction (client-side, no external lib needed) ───────────────
// We read the PDF as base64 for hashing and extract readable text via a simple
// approach: send the raw text layer of the PDF to the AI.
// For a more robust solution the project can add pdfjs-dist later.
async function extractPdfData(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const base64 = e.target.result.split(",")[1]; // strip data URI prefix
      // Also grab a text version by re-reading as text (works for text-layer PDFs)
      const textReader = new FileReader();
      textReader.onload = (te) => {
        // Strip binary noise, keep printable ASCII + common punctuation
        const raw = te.target.result || "";
        const text = raw
          .replace(/[^\x20-\x7E\n\r\t]/g, " ")
          .replace(/\s{3,}/g, "\n")
          .trim();
        resolve({ base64, text: text.slice(0, 60000) }); // cap at ~60k chars
      };
      textReader.onerror = reject;
      textReader.readAsText(file);
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

// ─── Priority config ─────────────────────────────────────────────────────────
const PRIORITY = {
  Critical: {
    badge: "error",
    bar: "border-red-600 bg-red-50",
    label: "Critical",
  },
  High: {
    badge: "warning",
    bar: "border-amber-500 bg-amber-50",
    label: "High",
  },
  Medium: { badge: "info", bar: "border-blue-600 bg-blue-50", label: "Medium" },
  Low: { badge: "neutral", bar: "border-gray-400 bg-gray-50", label: "Low" },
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
      className={`relative border-2 border-dashed transition-colors cursor-pointer rounded-sm
        ${
          file
            ? "border-primary-600 bg-primary-50 cursor-default"
            : dragging
              ? "border-primary-600 bg-primary-50"
              : "border-gray-300 hover:border-gray-400 hover:bg-gray-50"
        }
        ${disabled ? "opacity-50 cursor-not-allowed" : ""}
      `}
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
        <div className="flex items-center gap-4 p-4">
          <div className="w-10 h-10 border border-primary-200 bg-white flex items-center justify-center shrink-0 rounded-sm">
            <FileText className="w-5 h-5 text-primary-700" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold text-slate-800 truncate">
              {file.name}
            </p>
            <p className="text-xs text-slate-500 mt-0.5 font-mono">
              {(file.size / 1024).toFixed(0)} KB
            </p>
          </div>
          {!disabled && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                onClear();
              }}
              className="w-8 h-8 rounded-sm flex items-center justify-center text-slate-400 hover:bg-red-50 hover:text-red-600 transition-colors border border-transparent hover:border-red-200"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center gap-2 py-10 px-6 text-center">
          <Upload className="w-6 h-6 text-slate-400 mb-1" />
          <p className="text-sm font-semibold text-slate-700">
            Select Syllabus Document
          </p>
          <p className="text-xs text-slate-500">
            PDF format only. Drag & Drop or Browse.
          </p>
        </div>
      )}
    </div>
  );
}

function ScoreBar({ score }) {
  return (
    <div className="flex items-center gap-2 mt-1">
      <div className="w-32 h-1.5 bg-gray-200">
        <div
          className="h-full bg-slate-800 transition-all duration-300"
          style={{ width: `${score * 10}%` }}
        />
      </div>
      <span className="text-[11px] font-mono font-medium text-slate-500 w-8">
        {score}/10
      </span>
    </div>
  );
}

function SubjectCard({ subject }) {
  const [open, setOpen] = useState(false);
  const p = PRIORITY[subject.priorityLevel] || PRIORITY.Medium;

  return (
    <div className="bg-white border border-gray-200 rounded-sm">
      <button
        onClick={() => setOpen((v) => !v)}
        className={`w-full flex items-center gap-4 px-4 py-3 text-left hover:bg-gray-50 border-l-4 transition-colors ${p.bar.split(" ")[0]} ${open ? p.bar.split(" ")[1] : ""}`}
      >
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-sm font-semibold text-slate-800">
              {subject.subjectName}
            </span>
            {subject.subjectCode && (
              <span className="text-[10px] text-slate-500 font-mono border border-gray-200 bg-white px-1.5 py-0.5 rounded-sm">
                {subject.subjectCode}
              </span>
            )}
          </div>
          <ScoreBar score={subject.relevanceScore} />
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <Badge
            variant={p.badge}
            className="rounded-sm border uppercase text-[10px] tracking-wide font-bold"
          >
            {p.label}
          </Badge>
          {open ? (
            <ChevronUp className="w-4 h-4 text-gray-500" />
          ) : (
            <ChevronDown className="w-4 h-4 text-gray-400" />
          )}
        </div>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.15 }}
            className="overflow-hidden border-t border-gray-100 bg-gray-50/50"
          >
            <div className="p-4 space-y-4">
              <p className="text-sm text-slate-600 leading-relaxed font-medium">
                {subject.reason}
              </p>

              <div className="grid sm:grid-cols-2 gap-4">
                {subject.focusTopics?.length > 0 && (
                  <div>
                    <p className="text-[11px] font-bold text-slate-700 uppercase tracking-widest mb-2 flex items-center gap-1.5 opacity-80">
                      Focus Topics
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {subject.focusTopics.map((t, i) => (
                        <span
                          key={i}
                          className="text-[11px] font-semibold bg-white text-slate-800 border border-gray-300 px-2.5 py-0.5 rounded-sm"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
                {subject.skipTopics?.length > 0 && (
                  <div>
                    <p className="text-[11px] font-bold text-slate-500 uppercase tracking-widest mb-2 flex items-center gap-1.5 opacity-80">
                      De-prioritize
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {subject.skipTopics.map((t, i) => (
                        <span
                          key={i}
                          className="text-[11px] font-semibold bg-gray-100 text-slate-500 border border-gray-200 px-2.5 py-0.5 rounded-sm line-through decoration-slate-300"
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
    </div>
  );
}

// ─── Main page ────────────────────────────────────────────────────────────────

export default function CurriculumInsightPage() {
  const { api } = useAuth();

  const [file, setFile] = useState(null);

  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true); // Initial load check
  const [error, setError] = useState("");
  const [insight, setInsight] = useState(null);
  const [cached, setCached] = useState(false);
  const [suggestedDomain, setSuggestedDomain] = useState("");

  // ─── Initial Load ──────────────────────────────────────────────────────────
  useEffect(() => {
    const fetchExisting = async () => {
      try {
        // Fetch CareerDNA to get suggested domain
        const dnaResponse = await api.get("/career-dna");
        if (dnaResponse.data?.report?.domainFit?.primaryDomain) {
          setSuggestedDomain(dnaResponse.data.report.domainFit.primaryDomain);
        }

        // Fetch existing curriculum insight
        const { data } = await api.get("/curriculum/insight");
        if (data.insight) setInsight(data.insight);
      } catch (err) {
        if (err.response?.status !== 404)
          console.error("Fetch existing insight failed:", err);
      } finally {
        setFetching(false);
      }
    };
    fetchExisting();
  }, [api]);

  const handleDownloadPDF = () => {
    if (!insight) return;

    const doc = new jsPDF();
    const pageWidth = doc.internal.pageSize.getWidth();

    // 1. Header
    doc.setFillColor(37, 99, 235); // primary color
    doc.rect(0, 0, pageWidth, 40, "F");
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(22);
    doc.setFont("helvetica", "bold");
    doc.text("HireSight", 15, 25);
    doc.setFontSize(10);
    doc.setFont("helvetica", "normal");
    doc.text("AI Curriculum Insight Report", 15, 32);

    let currentY = 50;

    // 2. Summary
    doc.setTextColor(0, 0, 0);
    doc.setFontSize(14);
    doc.setFont("helvetica", "bold");
    doc.text("Analysis Summary", 15, currentY);
    currentY += 8;

    doc.setFontSize(10);
    doc.setFont("helvetica", "normal");
    const summaryText = doc.splitTextToSize(
      insight.analysis?.summary || "No summary available.",
      pageWidth - 30,
    );
    doc.text(summaryText, 15, currentY);
    currentY += summaryText.length * 5 + 10;

    // 3. Subject Table
    autoTable(doc, {
      startY: currentY,
      head: [["Subject", "Score", "Priority", "Strategic Goal"]],
      body: sortedSubjects.map((s) => [
        s.subjectName,
        `${s.relevanceScore}/10`,
        s.priorityLevel,
        s.reason,
      ]),
      styles: { fontSize: 9, cellPadding: 3 },
      headStyles: { fillStyle: "f", fillColor: [37, 99, 235] },
      columnStyles: {
        3: { cellWidth: 80 },
      },
    });

    currentY = doc.lastAutoTable.finalY + 15;

    // 4. Strategic Advice
    if (insight.analysis?.generalAdvice) {
      if (currentY > 250) {
        doc.addPage();
        currentY = 20;
      }
      doc.setFontSize(14);
      doc.setFont("helvetica", "bold");
      doc.text("Strategic Advice", 15, currentY);
      currentY += 8;
      doc.setFontSize(10);
      doc.setFont("helvetica", "normal");
      const adviceText = doc.splitTextToSize(
        insight.analysis.generalAdvice,
        pageWidth - 30,
      );
      doc.text(adviceText, 15, currentY);
      currentY += adviceText.length * 5 + 10;
    }

    // 5. Quick Wins
    if (insight.analysis?.quickWins?.length > 0) {
      if (currentY > 230) {
        doc.addPage();
        currentY = 20;
      }
      doc.setFontSize(14);
      doc.setFont("helvetica", "bold");
      doc.text("Quick Wins", 15, currentY);
      currentY += 8;
      doc.setFontSize(10);
      doc.setFont("helvetica", "normal");
      insight.analysis.quickWins.forEach((tip) => {
        doc.text(`• ${tip}`, 15, currentY);
        currentY += 6;
      });
    }

    doc.save(
      `HireSight_Curriculum_Insight_${new Date().toISOString().split("T")[0]}.pdf`,
    );
  };

  const formComplete = !!file;

  const handleGenerate = async () => {
    if (!formComplete) return;
    setLoading(true);
    setError("");

    try {
      const { base64, text } = await extractPdfData(file);

      if (!text || text.length < 100) {
        setError(
          "Could not extract readable text from the PDF. Please ensure the PDF has a text layer (not a scanned image).",
        );
        setLoading(false);
        return;
      }

      const { data } = await api.post("/curriculum/insight", {
        syllabusBase64: base64,
        syllabusText: text,
      });

      setInsight(data.insight);
      setCached(data.cached);
    } catch (err) {
      const msg =
        err.response?.data?.message ||
        "Something went wrong. Please try again.";
      const code = err.response?.data?.code;
      if (code === "NO_CAREER_DNA") {
        setError(
          "You need to complete your Career DNA assessment first. Your career goal is used to tailor the analysis.",
        );
      } else {
        setError(msg);
      }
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

  // ── Sort subjects: Critical → High → Medium → Low ──
  const sortedSubjects = insight?.analysis?.focusSubjects
    ? [...insight.analysis.focusSubjects].sort(
        (a, b) => (b.relevanceScore ?? 0) - (a.relevanceScore ?? 0),
      )
    : [];

  const criticalCount = sortedSubjects.filter(
    (s) => s.priorityLevel === "Critical",
  ).length;
  const highCount = sortedSubjects.filter(
    (s) => s.priorityLevel === "High",
  ).length;

  if (fetching) {
    return (
      <div className="flex flex-col items-center justify-center min-h-100">
        <Loader2 className="w-8 h-8 text-primary animate-spin mb-4" />
        <p className="text-sm text-text-light italic">
          Loading your curriculum insight...
        </p>
      </div>
    );
  }

  return (
    <div>
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <div className="flex items-center gap-3 mb-1">
          <div className="w-9 h-9 rounded-xl bg-primary-50 flex items-center justify-center">
            <BookOpen className="w-5 h-5 text-primary" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-text">Curriculum Insight</h1>
            <p className="text-sm text-text-light">
              AI-powered subject focus guide based on your career goal
            </p>
          </div>
        </div>
      </motion.div>

      <AnimatePresence mode="wait">
        {!insight ? (
          /* ── FORM ── */
          <motion.div
            key="form"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
          >
            <div className="grid lg:grid-cols-5 gap-6">
              {/* Left — form */}
              <div className="lg:col-span-3 space-y-5">
                {/* Academic details form removed per request */}

                <div className="bg-surface rounded-xl border border-border p-6">
                  <h2 className="text-sm font-semibold text-text mb-1">
                    Upload Syllabus PDF
                  </h2>
                  <p className="text-xs text-text-lighter mb-4">
                    Upload the official syllabus PDF for your current year. The
                    AI will extract subjects and topics automatically.
                  </p>
                  <UploadZone
                    file={file}
                    onFile={setFile}
                    onClear={() => setFile(null)}
                    disabled={loading}
                  />
                </div>

                {error && (
                  <motion.div
                    initial={{ opacity: 0, y: -4 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex items-start gap-3 p-4 rounded-xl bg-red-50 border border-red-200"
                  >
                    <AlertCircle className="w-4 h-4 text-error shrink-0 mt-0.5" />
                    <p className="text-sm text-red-700">{error}</p>
                  </motion.div>
                )}

                <Button
                  onClick={handleGenerate}
                  disabled={!formComplete}
                  loading={loading}
                  className="w-full"
                  size="lg"
                  icon={loading ? undefined : Zap}
                >
                  {loading
                    ? "Analysing your syllabus..."
                    : "Generate Curriculum Insight"}
                </Button>
              </div>

              {/* Right — info panel */}
              <div className="lg:col-span-2 space-y-4">
                {suggestedDomain && (
                  <div className="bg-accent/5 border border-accent/20 rounded-xl p-5">
                    <div className="flex items-center gap-2 mb-2">
                      <Target className="w-4 h-4 text-accent" />
                      <h3 className="text-sm font-semibold text-text">
                        AI-Suggested Target
                      </h3>
                    </div>
                    <p className="text-xs text-text-light mb-2">
                      Based on your Career DNA assessment
                    </p>
                    <p className="text-base font-bold text-accent">
                      {suggestedDomain}
                    </p>
                  </div>
                )}
                <div className="bg-white rounded-sm border border-slate-200 p-5">
                  <div className="flex items-center gap-2 mb-4 pb-3 border-b border-slate-100">
                    <Info className="w-4 h-4 text-slate-800" />
                    <h3 className="text-sm font-bold text-slate-800 uppercase tracking-widest text-[11px]">
                      How it works
                    </h3>
                  </div>
                  <ol className="space-y-4">
                    {[
                      [
                        "Upload your syllabus PDF",
                        "The official PDF from your university / institute.",
                      ],
                      [
                        "AI analyses your curriculum",
                        "Every subject is mapped to your career goal from Career DNA.",
                      ],
                      [
                        "Get your focus guide",
                        "Know exactly which subjects and topics to prioritise.",
                      ],
                    ].map(([title, desc], i) => (
                      <li key={i} className="flex gap-3 items-start">
                        <span className="w-5 h-5 rounded-sm bg-slate-100 text-slate-700 text-xs font-bold flex items-center justify-center shrink-0 mt-0.5 border border-slate-200">
                          {i + 1}
                        </span>
                        <div>
                          <p className="text-[13px] font-bold text-slate-800 leading-tight">
                            {title}
                          </p>
                          <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                            {desc}
                          </p>
                        </div>
                      </li>
                    ))}
                  </ol>
                </div>

                <div className="bg-slate-50 border border-slate-200 rounded-sm p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <Target className="w-4 h-4 text-slate-600" />
                    <p className="text-xs font-bold text-slate-700 uppercase tracking-widest">
                      Career-aligned analysis
                    </p>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed font-medium mt-2">
                    The analysis uses the career domain from your Career DNA
                    report to give you a personalised, targeted guide — not
                    generic study tips.
                  </p>
                  <Link
                    to="/career-dna/report"
                    className="mt-3 inline-flex items-center gap-1 text-[11px] font-bold text-primary-700 hover:text-primary-800 uppercase tracking-wide"
                  >
                    View Career DNA <ArrowLeft className="w-3 h-3 rotate-180" />
                  </Link>
                </div>

                <div className="bg-red-50/50 border border-red-100 rounded-sm p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <AlertCircle className="w-4 h-4 text-red-600" />
                    <p className="text-xs font-bold text-red-700 uppercase tracking-widest">
                      PDF requirement
                    </p>
                  </div>
                  <p className="text-xs text-red-600/90 leading-relaxed font-medium">
                    The PDF must have a text layer. Scanned image-only PDFs
                    cannot be processed.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        ) : (
          /* ── RESULTS ── */
          <motion.div
            key="results"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
          >
            {/* Top bar */}
            <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
              <div>
                <div className="flex items-center gap-2 flex-wrap">
                  <h2 className="text-base font-semibold text-text">
                    Syllabus Analysis Result
                  </h2>
                  {cached && (
                    <Badge variant="neutral">
                      <CheckCircle className="w-3 h-3" /> Cached result
                    </Badge>
                  )}
                </div>
                <p className="text-sm text-text-light mt-0.5">
                  Target:{" "}
                  <span className="font-medium text-text">
                    {insight.targetCareer}
                  </span>
                </p>
              </div>
              <div className="flex items-center gap-3">
                <Button
                  variant="secondary"
                  size="sm"
                  icon={FileText}
                  onClick={handleDownloadPDF}
                >
                  Download PDF Report
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  icon={RefreshCw}
                  onClick={handleReset}
                >
                  Analyze Another PDF
                </Button>
              </div>
            </div>

            {/* Stats row */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
              {[
                {
                  label: "Subjects Analysed",
                  value: sortedSubjects.length,
                  color: "text-slate-800",
                },
                {
                  label: "Critical Subjects",
                  value: criticalCount,
                  color: "text-red-600",
                },
                {
                  label: "High Priority",
                  value: highCount,
                  color: "text-amber-600",
                },
                {
                  label: "Quick Wins",
                  value: insight.analysis?.quickWins?.length ?? 0,
                  color: "text-blue-600",
                },
              ].map((stat, i) => (
                <div
                  key={i}
                  className="bg-white rounded-sm border border-gray-200 p-4"
                >
                  <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1">
                    {stat.label}
                  </p>
                  <p className={`text-2xl font-bold font-mono ${stat.color}`}>
                    {stat.value}
                  </p>
                </div>
              ))}
            </div>

            <div className="grid lg:grid-cols-3 gap-6">
              {/* Subject list */}
              <div className="lg:col-span-2 space-y-3">
                <div className="flex items-center gap-2 mb-1">
                  <BarChart2 className="w-4 h-4 text-text-lighter" />
                  <h3 className="text-sm font-semibold text-text">
                    Subject Breakdown
                  </h3>
                  <span className="text-xs text-text-lighter ml-auto">
                    Sorted by relevance
                  </span>
                </div>

                {/* Summary card */}
                {insight.analysis?.summary && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.1 }}
                    className="bg-primary-50 border border-primary-200 rounded-xl p-4"
                  >
                    <p className="text-sm text-primary-700 leading-relaxed">
                      {insight.analysis.summary}
                    </p>
                  </motion.div>
                )}

                {sortedSubjects.length > 0 ? (
                  sortedSubjects.map((subject, i) => (
                    <SubjectCard key={i} subject={subject} index={i} />
                  ))
                ) : (
                  <div className="bg-surface rounded-xl border border-border p-8 text-center">
                    <BookOpen className="w-8 h-8 text-text-lighter mx-auto mb-3" />
                    <p className="text-sm text-text-light">
                      No subject breakdown available. The AI may not have found
                      structured subject data in the PDF.
                    </p>
                  </div>
                )}
              </div>

              {/* Sidebar — advice + quick wins */}
              <div className="space-y-4">
                {/* General advice */}
                {insight.analysis?.generalAdvice && (
                  <div className="bg-slate-50 border border-slate-200 rounded-sm p-5">
                    <h4 className="text-[11px] font-bold text-slate-800 uppercase tracking-widest mb-3 pb-2 border-b border-slate-200">
                      Strategic Advice
                    </h4>
                    <p className="text-[13px] text-slate-600 leading-relaxed font-medium">
                      {insight.analysis.generalAdvice}
                    </p>
                  </div>
                )}

                {/* Quick wins */}
                {insight.analysis?.quickWins?.length > 0 && (
                  <div className="bg-slate-50 border border-slate-200 rounded-sm p-5">
                    <h4 className="text-[11px] font-bold text-slate-800 uppercase tracking-widest mb-3 pb-2 border-b border-slate-200">
                      Quick Wins
                    </h4>
                    <ul className="space-y-3">
                      {insight.analysis.quickWins.map((tip, i) => (
                        <li key={i} className="flex gap-3 items-start">
                          <CheckCircle className="w-4 h-4 text-green-600 shrink-0 mt-0.5" />
                          <p className="text-[13px] text-slate-600 leading-normal font-medium">
                            {tip}
                          </p>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Priority legend */}
                <div className="bg-white rounded-sm border border-gray-200 p-5">
                  <h4 className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-4">
                    Legend
                  </h4>
                  <div className="space-y-3 bg-gray-50 border border-gray-100 rounded-sm p-3">
                    {Object.entries(PRIORITY).map(([key, val]) => (
                      <div key={key} className="flex items-center gap-3">
                        <div
                          className={`w-3 h-3 rounded-sm border ${val.bar.split(" ")[0]}`}
                        />
                        <span className="text-xs font-semibold text-slate-700">
                          {key}
                        </span>
                        <span className="text-[10px] font-mono text-slate-500 ml-auto bg-white border border-gray-200 px-1.5 py-0.5 rounded-sm">
                          {key === "Critical"
                            ? "8–10"
                            : key === "High"
                              ? "6–7"
                              : key === "Medium"
                                ? "4–5"
                                : "1–3"}{" "}
                          / 10
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
