import { useEffect, useState } from "react";
// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { FileText, RefreshCw, Sparkles, Target } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import Button from "../components/ui/Button";
import { DashboardHeader, LoadingState } from "../components/dashboard";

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

  if (loading) {
    return <LoadingState message="Loading Career DNA..." />;
  }

  return (
    <div className="min-h-[calc(100vh-110px)]">
      <DashboardHeader
        title="Career DNA"
        subtitle="Discover your ideal tech domain through AI-powered assessment"
        className="mb-6"
      />

      <motion.section
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ ease: [0.16, 1, 0.3, 1] }}
        className="rounded-[var(--radius-2xl)] border border-[var(--color-border)] bg-[var(--color-surface)] p-6 sm:p-8 shadow-[var(--shadow-sm)]"
      >
        <h1 className="text-2xl sm:text-3xl font-bold text-[var(--color-text)] font-[var(--font-display)] tracking-tight">
          Know Your Best Tech Domain
        </h1>
        <p className="mt-3 text-[var(--color-text-light)] max-w-2xl">
          This assessment is beginner-friendly. You can review your latest
          report or generate a new one anytime. Generating a new report will
          replace your previous Career DNA report.
        </p>

        {report ? (
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            <div className="sm:col-span-2 rounded-[var(--radius-xl)] border border-[var(--color-border-strong)] bg-[var(--color-surface-secondary)] p-5">
              <p className="label-caps text-[var(--color-text-lighter)]">
                Current Suggested Domain
              </p>
              <p className="mt-2 text-2xl font-bold text-[var(--color-text)] font-[var(--font-display)]">
                {report.domainFit?.primaryDomain || "Not Available"}
              </p>
              <p className="mt-1 text-sm text-[var(--color-text-light)]">
                Confidence: {report.domainFit?.confidence || 0}%
              </p>
              <p className="mt-3 text-sm text-[var(--color-text-light)] line-clamp-3">
                {report.reasoning ||
                  report.thinkingStyle ||
                  "Your report summary will appear here."}
              </p>
            </div>

            <div className="rounded-[var(--radius-xl)] border border-[var(--color-border)] bg-[var(--color-bg)] p-5 flex flex-col gap-3">
              <p className="text-sm font-semibold text-[var(--color-text)]">
                What do you want to do?
              </p>
              <Link to="/dashboard/career-dna/report" className="w-full">
                <Button icon={FileText} className="w-full">
                  View Report
                </Button>
              </Link>
              <Link to="/dashboard/career-dna/questions" className="w-full">
                <Button variant="outline" icon={RefreshCw} className="w-full">
                  Generate New Report
                </Button>
              </Link>
            </div>
          </div>
        ) : (
          <div className="mt-8 rounded-[var(--radius-xl)] border border-[var(--color-border)] bg-[var(--color-surface-secondary)] p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <p className="text-base font-semibold text-[var(--color-text)]">
                No Career DNA report yet
              </p>
              <p className="text-sm text-[var(--color-text-light)] mt-1">
                Start a short assessment and get your domain suggestion with a
                roadmap.
              </p>
            </div>
            <Link to="/dashboard/career-dna/questions">
              <Button iconRight={Sparkles}>Start Assessment</Button>
            </Link>
          </div>
        )}
      </motion.section>

      <section className="mt-6 grid sm:grid-cols-3 gap-4">
        <div className="rounded-[var(--radius-xl)] border border-[var(--color-border)] bg-[var(--color-surface)] p-4 shadow-[var(--shadow-sm)] hover:shadow-[var(--shadow-md)] transition-shadow duration-300">
          <Target className="w-4 h-4 text-[var(--color-accent)]" />
          <p className="mt-2 text-sm font-semibold text-[var(--color-text)]">
            Simple Language
          </p>
          <p className="text-xs text-[var(--color-text-light)] mt-1">
            Questions are designed for beginners with clear wording.
          </p>
        </div>
        <div className="rounded-[var(--radius-xl)] border border-[var(--color-border)] bg-[var(--color-surface)] p-4 shadow-[var(--shadow-sm)] hover:shadow-[var(--shadow-md)] transition-shadow duration-300">
          <Sparkles className="w-4 h-4 text-[var(--color-accent)]" />
          <p className="mt-2 text-sm font-semibold text-[var(--color-text)]">
            One Active Report
          </p>
          <p className="text-xs text-[var(--color-text-light)] mt-1">
            New analysis replaces the old report for clarity.
          </p>
        </div>
        <div className="rounded-[var(--radius-xl)] border border-[var(--color-border)] bg-[var(--color-surface)] p-4 shadow-[var(--shadow-sm)] hover:shadow-[var(--shadow-md)] transition-shadow duration-300">
          <FileText className="w-4 h-4 text-[var(--color-accent)]" />
          <p className="mt-2 text-sm font-semibold text-[var(--color-text)]">
            Professional Export
          </p>
          <p className="text-xs text-[var(--color-text-light)] mt-1">
            Download your report as a polished PDF.
          </p>
        </div>
      </section>
    </div>
  );
}
