import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { motion } from 'framer-motion';
import { ArrowLeft, RefreshCw, Target, Loader2 } from 'lucide-react';
import Button from '../components/ui/Button';
import ReportSection from '../components/careerDna/ReportSection';
import Badge from '../components/ui/Badge';

export default function CareerDnaReportPage() {
  const { api } = useAuth();
  const [report, setReport] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchReport = async () => {
      try { const { data } = await api.get('/career-dna/report'); setReport(data.report); }
      catch (err) { setError(err.response?.data?.message || 'Failed to load report.'); }
      finally { setLoading(false); }
    };
    fetchReport();
  }, [api]);

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center bg-surface-secondary">
      <div className="flex flex-col items-center gap-4">
        <div className="w-16 h-16 rounded-full bg-primary-50 flex items-center justify-center"><Loader2 className="w-8 h-8 text-primary animate-spin" /></div>
        <div className="text-center"><p className="font-semibold text-text">Analyzing your Career DNA...</p><p className="text-sm text-text-light mt-1">Our AI is processing your responses</p></div>
      </div>
    </div>
  );

  if (error) return (
    <div className="min-h-screen flex items-center justify-center bg-surface-secondary">
      <div className="text-center"><p className="text-error font-medium mb-4">{error}</p><Link to="/career-dna"><Button icon={RefreshCw}>Retake Assessment</Button></Link></div>
    </div>
  );

  if (!report) return null;

  return (
    <div className="min-h-screen bg-surface-secondary py-10 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8"><Link to="/dashboard"><Button variant="ghost" icon={ArrowLeft} size="sm">Back to Dashboard</Button></Link></div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-gradient-to-br from-primary to-primary-700 rounded-2xl p-8 text-white mb-8 shadow-lg">
          <div className="flex items-center gap-3 mb-4"><span className="text-3xl">🧬</span><div><h1 className="text-2xl font-bold">Your Career DNA Report</h1><p className="text-primary-100 text-sm mt-1">AI-generated career analysis based on your responses</p></div></div>
          <div className="bg-white/15 backdrop-blur rounded-xl p-5 mt-6">
            <p className="text-sm text-primary-100 mb-2">Top Domain Match</p>
            <p className="text-3xl font-bold">{report.domainFit?.primaryDomain || 'N/A'}</p>
            {report.domainFit?.confidence && (
              <div className="flex items-center gap-3 mt-3">
                <div className="flex-1 h-2.5 bg-white/20 rounded-full overflow-hidden"><div className="h-full bg-white rounded-full transition-all duration-1000" style={{ width: `${report.domainFit.confidence}%` }} /></div>
                <span className="text-sm font-bold">{report.domainFit.confidence}% match</span>
              </div>
            )}
          </div>
          {report.domainFit?.secondaryDomains?.length > 0 && (
            <div className="flex flex-wrap gap-2 mt-4">{report.domainFit.secondaryDomains.map((d, i) => <span key={i} className="px-3 py-1 bg-white/15 rounded-full text-sm font-medium">{d}</span>)}</div>
          )}
        </motion.div>

        <div className="grid gap-6">
          <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
            <ReportSection icon="🧠" title="Thinking Style" accentColor="purple"><p>{report.thinkingStyle || 'Analysis pending...'}</p></ReportSection>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
            <ReportSection icon="💪" title="Key Strengths" accentColor="emerald">
              {report.strengths?.length > 0 ? <div className="flex flex-wrap gap-2">{report.strengths.map((s, i) => <Badge key={i} variant="success">{s}</Badge>)}</div> : <p>Analysis pending...</p>}
            </ReportSection>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
            <ReportSection icon="🎯" title="Why This Domain Fits You" accentColor="blue"><p>{report.reasoning || 'Analysis pending...'}</p></ReportSection>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
            <ReportSection icon="🗺️" title="Your Starting Roadmap" accentColor="amber">
              {report.roadmap?.length > 0 ? (
                <div className="space-y-3">{report.roadmap.map((step, i) => (
                  <div key={i} className="flex gap-3">
                    <div className="w-7 h-7 rounded-lg bg-primary-50 flex items-center justify-center text-xs font-bold text-primary shrink-0 mt-0.5">{i + 1}</div>
                    <div><p className="text-sm font-medium text-text">{step.title}</p><p className="text-sm text-text-light">{step.description}</p></div>
                  </div>
                ))}</div>
              ) : <p>Analysis pending...</p>}
            </ReportSection>
          </motion.div>
        </div>

        <div className="flex flex-wrap gap-4 mt-8 justify-center">
          <Link to="/career-dna"><Button variant="outline" icon={RefreshCw}>Retake Assessment</Button></Link>
          <Link to="/skills"><Button iconRight={Target}>Start Skill Verification</Button></Link>
        </div>
      </div>
    </div>
  );
}
