import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { motion } from 'framer-motion';
import { ArrowLeft, RefreshCw, Target, Loader2 } from 'lucide-react';
import Button from '../components/ui/Button';
import ReportSection from '../components/careerDna/ReportSection';
import Badge from '../components/ui/Badge';

/* Skeleton shimmer block */
function Skeleton({ className = '' }) {
  return <div className={`skeleton ${className}`} />;
}

function LoadingSkeleton() {
  return (
    <div className="min-h-screen bg-bg py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <Skeleton className="h-8 w-40 mb-10" />
        <Skeleton className="h-64 rounded-[var(--radius-2xl)] mb-8" />
        <div className="space-y-6">
          <Skeleton className="h-40 rounded-[var(--radius-xl)]" />
          <Skeleton className="h-32 rounded-[var(--radius-xl)]" />
          <Skeleton className="h-40 rounded-[var(--radius-xl)]" />
          <Skeleton className="h-48 rounded-[var(--radius-xl)]" />
        </div>
      </div>
    </div>
  );
}

export default function CareerDnaReportPage() {
  const { api } = useAuth();
  const [report, setReport] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchReport = async () => {
      try {
        const { data } = await api.get('/career-dna/report');
        setReport(data.report);
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to load report.');
      } finally {
        setLoading(false);
      }
    };
    fetchReport();
  }, [api]);

  if (loading) return <LoadingSkeleton />;

  if (error)
    return (
      <div className="min-h-screen flex items-center justify-center bg-bg">
        <div className="text-center">
          <div className="w-16 h-16 mx-auto mb-5 rounded-full bg-error-subtle flex items-center justify-center">
            <span className="text-2xl" role="img" aria-label="Error">⚠️</span>
          </div>
          <p className="text-error font-semibold mb-2 font-[family-name:var(--font-display)]">
            Something went wrong
          </p>
          <p className="text-sm text-text-light mb-6">{error}</p>
          <Link to="/dashboard/career-dna">
            <Button icon={RefreshCw}>Retake Assessment</Button>
          </Link>
        </div>
      </div>
    );

  if (!report) return null;

  return (
    <div className="min-h-screen bg-bg py-12 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Back button */}
        <div className="mb-8">
          <Link to="/dashboard">
            <Button variant="ghost" icon={ArrowLeft} size="sm">
              Back to Dashboard
            </Button>
          </Link>
        </div>

        {/* Dossier Header */}
        <div className="border-b-2 border-text pb-6 mb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="font-[family-name:var(--font-mono)] text-text-lighter tracking-widest text-xs uppercase mb-2">
              Automated Analysis Dossier
            </p>
            <h1 className="text-4xl font-bold font-[family-name:var(--font-display)] tracking-tighter text-text">
              Career DNA Report
            </h1>
          </div>
          <div className="text-right">
            <p className="font-[family-name:var(--font-mono)] text-xs text-text-lighter mb-1">Confidence Interval</p>
            <p className="text-2xl font-bold font-[family-name:var(--font-mono)] text-accent">
              {report.domainFit?.confidence || 0}% match
            </p>
          </div>
        </div>

        {/* Executive Summary / Domain Match */}
        <div className="bg-surface-secondary border border-border p-6 sm:p-8 mb-10">
          <p className="label-caps text-text-lighter mb-2" style={{ fontSize: '0.7rem' }}>
            Primary Mathematical Alignment
          </p>
          <p className="text-2xl sm:text-3xl font-bold font-[family-name:var(--font-display)] tracking-tight text-text mb-4">
            {report.domainFit?.primaryDomain || 'System Architect'}
          </p>
          
          {report.domainFit?.secondaryDomains?.length > 0 && (
            <div className="flex flex-wrap gap-2">
              <span className="text-xs text-text-light py-1 mr-2 font-[family-name:var(--font-mono)]">Secondary:</span>
              {report.domainFit.secondaryDomains.map((d, i) => (
                <span
                  key={i}
                  className="px-2.5 py-1 bg-surface border border-border-strong text-xs font-semibold font-[family-name:var(--font-mono)] text-text-light"
                >
                  {d}
                </span>
              ))}
            </div>
          )}
        </div>

        {/* Report sections */}
        <div className="grid gap-6">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          >
            <ReportSection icon="🧠" title="Thinking Style" accentColor="purple">
              <p>{report.thinkingStyle || 'Analysis pending...'}</p>
            </ReportSection>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          >
            <ReportSection icon="⚡" title="Key Strengths" accentColor="emerald">
              {report.strengths?.length > 0 ? (
                <ul className="list-disc pl-5 mt-2 space-y-1 text-text marker:text-emerald-500">
                  {report.strengths.map((s, i) => (
                    <li key={i} className="pl-1">
                      {s}
                    </li>
                  ))}
                </ul>
              ) : (
                <p>Analysis pending...</p>
              )}
            </ReportSection>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          >
            <ReportSection icon="🎯" title="Why This Domain Fits You" accentColor="blue">
              <p>{report.reasoning || 'Analysis pending...'}</p>
            </ReportSection>
          </motion.div>

          {/* New Sections for Professional Detailed Report */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
          >
            <ReportSection icon="🏢" title="Ideal Culture Fit" accentColor="indigo">
              <p>{report.cultureFit || 'Analysis pending...'}</p>
            </ReportSection>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.38, ease: [0.16, 1, 0.3, 1] }}
          >
            <ReportSection icon="◇" title="Potential Roles" accentColor="teal">
              {report.potentialRoles?.length > 0 ? (
                <div className="flex gap-2 flex-wrap mt-2">
                  {report.potentialRoles.map((role, i) => (
                    <span key={i} className="px-3 py-1 bg-surface-secondary border border-border text-sm font-medium text-text">
                      {role}
                    </span>
                  ))}
                </div>
              ) : (
                <p>Analysis pending...</p>
              )}
            </ReportSection>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.42, ease: [0.16, 1, 0.3, 1] }}
          >
            <ReportSection icon="📈" title="Market Outlook" accentColor="orange">
              <p>{report.marketOutlook || 'Analysis pending...'}</p>
            </ReportSection>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
          >
            <ReportSection icon="🗺️" title="Your Starting Roadmap" accentColor="amber">
              {report.roadmap?.length > 0 ? (
                <div className="space-y-4">
                  {report.roadmap.map((step, i) => (
                    <div key={i} className="flex gap-3.5">
                      <div className="w-7 h-7 rounded-[var(--radius-md)] bg-accent-subtle flex items-center justify-center text-xs font-bold text-accent shrink-0 mt-0.5 font-[family-name:var(--font-mono)]">
                        {i + 1}
                      </div>
                      <div>
                        <p className="text-sm font-medium text-text font-[family-name:var(--font-display)]">
                          {step.title}
                        </p>
                        <p className="text-sm text-text-light">{step.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p>Analysis pending...</p>
              )}
            </ReportSection>
          </motion.div>
        </div>

        {/* Actions */}
        <div className="flex flex-wrap gap-4 mt-10 justify-center">
          <Link to="/dashboard/career-dna">
            <Button variant="outline" icon={RefreshCw}>
              Retake Assessment
            </Button>
          </Link>
          <Link to="/dashboard/skill-verification">
            <Button iconRight={Target}>Start Skill Verification</Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
