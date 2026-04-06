import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { motion } from 'framer-motion';
import { Dna, BadgeCheck, MessageSquare, FileText, ArrowRight, CheckCircle2, Clock } from 'lucide-react';
import Card, { CardTitle, CardDescription } from '../components/ui/Card';
import Button from '../components/ui/Button';
import Badge from '../components/ui/Badge';

const featureCards = [
  { icon: Dna, title: 'Career DNA Report', description: 'Discover your thinking style, domain fit, and get a personalized career roadmap.', to: '/career-dna', color: 'bg-primary-50 text-primary', cta: 'Start Assessment' },
  { icon: BadgeCheck, title: 'Skill Verification', description: 'Prove your skills with real tasks and earn verified badges companies trust.', to: '/skills', color: 'bg-blue-50 text-blue-600', cta: 'Verify Skills', comingSoon: true },
  { icon: MessageSquare, title: 'Mock Interview', description: 'Practice with an AI interviewer that adapts questions based on your answers.', to: '/mock-interview', color: 'bg-amber-50 text-amber-600', cta: 'Start Interview', comingSoon: true },
  { icon: FileText, title: 'PDF Reports', description: 'Download diagnostic reports with gap analysis and improvement plans.', to: '/reports', color: 'bg-purple-50 text-purple-600', cta: 'View Reports', comingSoon: true },
];

export default function StudentDashboard() {
  const { user, api } = useAuth();
  const [dnaStatus, setDnaStatus] = useState(null);

  useEffect(() => {
    const checkDna = async () => {
      try { const { data } = await api.get('/career-dna/report'); if (data.report) setDnaStatus('completed'); }
      catch { setDnaStatus('not_started'); }
    };
    checkDna();
  }, [api]);

  return (
    <div>
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
        <h1 className="text-2xl font-bold text-text">Welcome back, {user?.name?.split(' ')[0] || 'Student'} 👋</h1>
        <p className="text-text-light mt-1">Track your placement readiness and continue your career journey.</p>
      </motion.div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {[
          { label: 'Career DNA', value: dnaStatus === 'completed' ? 'Done' : 'Pending', icon: dnaStatus === 'completed' ? CheckCircle2 : Clock, color: dnaStatus === 'completed' ? 'text-emerald-600' : 'text-amber-500' },
          { label: 'Skills Verified', value: '0', icon: BadgeCheck, color: 'text-blue-600' },
          { label: 'Interviews', value: '0', icon: MessageSquare, color: 'text-purple-600' },
          { label: 'Readiness', value: '—', icon: FileText, color: 'text-primary' },
        ].map((stat, i) => (
          <motion.div key={i} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}>
            <Card padding="sm">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-surface-secondary flex items-center justify-center"><stat.icon className={`w-5 h-5 ${stat.color}`} /></div>
                <div><p className="text-xs text-text-lighter">{stat.label}</p><p className={`text-lg font-bold ${stat.color}`}>{stat.value}</p></div>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>

      <h2 className="text-lg font-semibold text-text mb-4">Your Journey</h2>
      <div className="grid sm:grid-cols-2 gap-5">
        {featureCards.map((card, i) => (
          <motion.div key={i} initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 + i * 0.1 }}>
            <Card hover className="relative overflow-hidden">
              {card.comingSoon && <div className="absolute top-4 right-4"><Badge variant="neutral">Coming Soon</Badge></div>}
              {!card.comingSoon && dnaStatus === 'completed' && card.title === 'Career DNA Report' && <div className="absolute top-4 right-4"><Badge variant="success" dot>Completed</Badge></div>}
              <div className={`w-12 h-12 rounded-xl ${card.color} flex items-center justify-center mb-4`}><card.icon className="w-6 h-6" /></div>
              <CardTitle>{card.title}</CardTitle>
              <CardDescription>{card.description}</CardDescription>
              <div className="mt-5">
                {card.comingSoon ? <Button variant="ghost" size="sm" disabled>{card.cta}</Button> : (
                  <Link to={card.title === 'Career DNA Report' && dnaStatus === 'completed' ? '/career-dna/report' : card.to}>
                    <Button variant="secondary" size="sm" iconRight={ArrowRight}>{dnaStatus === 'completed' && card.title === 'Career DNA Report' ? 'View Report' : card.cta}</Button>
                  </Link>
                )}
              </div>
            </Card>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
