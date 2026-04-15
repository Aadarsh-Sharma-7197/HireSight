import { useState, useRef, useEffect } from 'react';
import { motion, useScroll, useSpring, useTransform,AnimatePresence } from 'framer-motion';
import { 
  CheckCircle2, 
  Circle, 
  Lock, 
  Flag, 
  Brain, 
  Zap, 
  Trophy, 
  Search,
  ChevronRight,
  Info,
  Star,
  Rocket,
  ShieldCheck,
  Target,
  Clock
} from 'lucide-react';
import { clsx } from "clsx";
import Tooltip from '../components/ui/Tooltip';
import Badge from '../components/ui/Badge';
import DashboardHeader from '../components/dashboard/DashboardHeader';
import Card from '../components/ui/Card';

const STAGES = [
  { id: 'beginner', label: 'Neophyte', icon: Brain, color: 'var(--color-brand)' },
  { id: 'intermediate', label: 'Industrialist', icon: Zap, color: '#10b981' },
  { id: 'advanced', label: 'Architect', icon: Target, color: '#f59e0b' },
  { id: 'expert', label: 'Elite', icon: Trophy, color: '#ef4444' },
];

const CAREER_PATHS = [
  {
    id: 'tech',
    title: 'Technical Arsenal',
    description: 'Master the neural layers of industrial engineering.',
    nodes: [
      { id: 't1', title: 'Baseline Sync', status: 'completed', stage: 'beginner', pos: { x: 10, y: 5 } },
      { id: 't2', title: 'Data Structures', status: 'completed', stage: 'beginner', pos: { x: 35, y: 15 } },
      { id: 't3', title: 'System Design', status: 'active', stage: 'intermediate', pos: { x: 25, y: 40 } },
      { id: 't4', title: 'Cloud Scaling', status: 'locked', stage: 'advanced', pos: { x: 50, y: 55 } },
      { id: 't5', title: 'AGI Protocols', status: 'locked', stage: 'expert', pos: { x: 85, y: 80 } },
    ]
  },
  {
    id: 'comm',
    title: 'Soft Power Matrix',
    description: 'Verify your capacity for strategic persuasion.',
    nodes: [
      { id: 'c1', title: 'Clarity Audit', status: 'completed', stage: 'beginner', pos: { x: 15, y: 10 } },
      { id: 'c2', title: 'Pitch Sync', status: 'active', stage: 'intermediate', pos: { x: 45, y: 30 } },
      { id: 'c3', title: 'Negotiation', status: 'locked', stage: 'advanced', pos: { x: 30, y: 60 } },
      { id: 'c4', title: 'Leadership', status: 'locked', stage: 'expert', pos: { x: 70, y: 85 } },
    ]
  }
];

function CurvedPath({ nodes, color, progress }) {
  // Generate a smooth path through points
  const d = nodes.reduce((acc, node, i) => {
    if (i === 0) return `M ${node.pos.x}% ${node.pos.y}%`;
    const prev = nodes[i - 1];
    // Bezier control points for smoothness
    const middleX = (prev.pos.x + node.pos.x) / 2;
    return `${acc} C ${middleX}% ${prev.pos.y}%, ${middleX}% ${node.pos.y}%, ${node.pos.x}% ${node.pos.y}%`;
  }, "");

  return (
    <svg className="absolute inset-0 w-full h-full pointer-events-none overflow-visible">
      <defs>
        <linearGradient id={`grad-${color}`} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor={color} stopOpacity="0.2" />
          <stop offset="100%" stopColor={color} stopOpacity="0.6" />
        </linearGradient>
      </defs>
      {/* Background path */}
      <path
        d={d}
        fill="none"
        stroke="var(--color-surface-muted)"
        strokeWidth="6"
        strokeLinecap="round"
        className="opacity-50"
      />
      {/* Animated progress path */}
      <motion.path
        d={d}
        fill="none"
        stroke={color}
        strokeWidth="6"
        strokeLinecap="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: progress }}
        transition={{ duration: 2, ease: "easeInOut" }}
        style={{ filter: `drop-shadow(0 0 8px ${color}40)` }}
      />
    </svg>
  );
}

function JourneyNode({ node, color }) {
  const isCompleted = node.status === 'completed';
  const isActive = node.status === 'active';
  const isLocked = node.status === 'locked';

  const stageInfo = STAGES.find(s => s.id === node.stage);
  const nodeColor = isLocked ? 'var(--color-text-dim)' : color;

  return (
    <div 
      className="absolute -translate-x-1/2 -translate-y-1/2 z-20"
      style={{ left: `${node.pos.x}%`, top: `${node.pos.y}%` }}
    >
      <Tooltip
        content={
          <div className="p-2 space-y-1">
            <Badge size="xs" variant={isCompleted ? 'success' : isLocked ? 'neutral' : 'primary'}>{node.status.toUpperCase()}</Badge>
            <p className="font-bold text-sm text-white">{node.title}</p>
            <p className="text-[10px] text-white/60">Stage: {stageInfo.label}</p>
          </div>
        }
      >
        <motion.div
           whileHover={{ scale: 1.15, rotate: 5 }}
           whileTap={{ scale: 0.95 }}
           className={clsx(
             "w-12 h-12 rounded-2xl flex items-center justify-center border-2 transition-all duration-300 relative group cursor-pointer",
             isCompleted ? "bg-white border-transparent shadow-xl" :
             isActive ? "bg-white border-brand shadow-2xl ring-4 ring-brand/10 animate-pulse" :
             "bg-surface-muted border-border grayscale opacity-60"
           )}
        >
          {/* Glass effect for nodes */}
          <div className="absolute inset-0 rounded-2xl bg-white/40 backdrop-blur-sm -z-10" />
          
          <div className={clsx(
            "p-2.5 rounded-xl flex items-center justify-center",
            isCompleted ? "bg-brand/10" : isActive ? "bg-brand" : "bg-transparent"
          )}>
            {isCompleted ? <ShieldCheck className="w-5 h-5 text-brand" /> :
             isActive ? <Flag className="w-5 h-5 text-white" /> :
             <Lock className="w-4 h-4 text-text-dim" />}
          </div>

          {/* Active Glow */}
          {isActive && (
            <div className="absolute inset-0 rounded-2xl bg-brand/20 blur-xl -z-20 animate-pulse" />
          )}
        </motion.div>
      </Tooltip>
      <div className="absolute top-14 left-1/2 -translate-x-1/2 whitespace-nowrap">
        <span className={clsx(
          "text-[9px] font-bold uppercase tracking-widest px-2 py-1 rounded bg-surface/80 border border-border shadow-sm",
          isActive ? "text-brand" : "text-text-muted"
        )}>
          {node.title}
        </span>
      </div>
    </div>
  );
}

export default function JourneyPage() {
  const [activePath, setActivePath] = useState(CAREER_PATHS[0].id);
  const currentPath = CAREER_PATHS.find(p => p.id === activePath);
  
  const completedNodes = currentPath.nodes.filter(n => n.status === 'completed').length;
  const progress = completedNodes / (currentPath.nodes.length - 1);

  return (
    <div className="max-w-7xl mx-auto space-y-10 pb-20">
      <DashboardHeader 
        title="Evolution Terminal"
        subtitle="Strategic mapping of your neural industrial progression."
        badge="Protocol: Journey"
        action={
            <div className="flex bg-surface-muted rounded-xl p-1 border border-border">
                {CAREER_PATHS.map(p => (
                    <button
                        key={p.id}
                        onClick={() => setActivePath(p.id)}
                        className={clsx(
                            "px-4 py-1.5 rounded-lg text-xs font-bold uppercase tracking-widest transition-all",
                            activePath === p.id ? "bg-white text-brand shadow-sm" : "text-text-dim hover:text-text"
                        )}
                    >
                        {p.title}
                    </button>
                ))}
            </div>
        }
      />

      <div className="grid lg:grid-cols-12 gap-10">
        {/* Journey Viewport — The "Game" UI */}
        <div className="lg:col-span-8 space-y-8">
            <Card className="relative h-[600px] overflow-hidden bg-white border-2 border-border shadow-2xl p-0 group">
                {/* Dynamic Background Noise/Patter */}
                <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'radial-gradient(var(--color-border) 1px, transparent 1px)', backgroundSize: '32px 32px' }} />
                
                {/* Header Overlay */}
                <div className="absolute top-6 left-6 z-30">
                    <h3 className="text-xl font-bold font-heading text-text tracking-tight">{currentPath.title}</h3>
                    <p className="text-xs text-text-muted font-medium">{currentPath.description}</p>
                </div>

                {/* The Path Container */}
                <div className="absolute inset-0 p-20">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={activePath}
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 1.05 }}
                            transition={{ duration: 0.5 }}
                            className="relative w-full h-full"
                        >
                            <CurvedPath nodes={currentPath.nodes} color="var(--color-brand)" progress={progress} />
                            {currentPath.nodes.map(node => (
                                <JourneyNode key={node.id} node={node} color="var(--color-brand)" />
                            ))}
                        </motion.div>
                    </AnimatePresence>
                </div>

                {/* Progress Stats Overlay */}
                <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between z-30 pointer-events-none">
                    <div className="flex gap-4">
                        {STAGES.map(s => (
                            <div key={s.id} className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-surface/90 border border-border/50 shadow-sm backdrop-blur-md">
                                <s.icon className="w-3.5 h-3.5 text-text-dim" />
                                <span className="text-[9px] font-bold uppercase tracking-widest text-text-dim">{s.label}</span>
                            </div>
                        ))}
                    </div>
                    <Badge variant="primary" size="lg" className="bg-brand text-white border-none px-6 py-2 shadow-xl shadow-brand/20 uppercase tracking-widest text-[10px] font-bold">
                        Phase Completion: {Math.round(progress * 100)}%
                    </Badge>
                </div>
            </Card>
        </div>

        {/* Info & CTA Column */}
        <div className="lg:col-span-4 space-y-8">
            <Card className="bg-text text-white p-8 relative overflow-hidden group shadow-2xl">
                <div className="absolute top-0 right-0 p-4 opacity-10 rotate-12 transition-transform group-hover:rotate-45">
                    <Rocket className="w-24 h-24" />
                </div>
                <div className="relative z-10 space-y-6">
                    <div className="space-y-2">
                        <p className="text-[10px] font-bold text-brand-light uppercase tracking-[0.2em]">Next Milestone</p>
                        <h4 className="text-2xl font-bold font-heading tracking-tight text-white/70">Industrial Architecture Verification</h4>
                    </div>
                    <p className="text-sm text-white/70 leading-relaxed font-medium">
                        Your technical path requires a high-fidelity mapping of system integrity protocols to unlock the next neural stage.
                    </p>
                    <div className="pt-2">
                        <button className="w-full h-12 bg-white text-brand rounded-xl font-bold text-xs uppercase tracking-widest flex items-center justify-center gap-2 hover:bg-white/90 transition-all shadow-xl shadow-white/5">
                            Launch Assessment <ArrowRight className="w-4 h-4" />
                        </button>
                    </div>
                </div>
            </Card>

            {/* Achievement / Stats */}
            <div className="grid grid-cols-2 gap-4">
                <Card className="flex flex-col items-center justify-center text-center p-6 space-y-2">
                    <div className="w-9 h-9 rounded-xl bg-brand/10 flex items-center justify-center mb-1">
                        <Star className="w-5 h-5 text-brand" />
                    </div>
                    <p className="text-[10px] font-bold text-text-muted uppercase tracking-widest">Achievements</p>
                    <p className="text-2xl font-bold font-tabular text-text">12</p>
                </Card>
                <Card className="flex flex-col items-center justify-center text-center p-6 space-y-2">
                    <div className="w-9 h-9 rounded-xl bg-surface-muted flex items-center justify-center mb-1">
                        <Clock className="w-5 h-5 text-text-dim" />
                    </div>
                    <p className="text-[10px] font-bold text-text-muted uppercase tracking-widest">Active Hours</p>
                    <p className="text-2xl font-bold font-tabular text-text">43</p>
                </Card>
            </div>

            <Card className="bg-surface-muted/30 border-dashed border-2 p-6 flex items-start gap-4">
                <Info className="w-5 h-5 text-text-dim shrink-0 mt-0.5" />
                <div>
                    <h5 className="text-xs font-bold text-text uppercase tracking-widest mb-1">Journey Protocol</h5>
                    <p className="text-xs text-text-muted leading-relaxed font-medium">Paths are calculated based on your current DNA signal and verified skills. New nodes appear as you synchronize with the ecosystem.</p>
                </div>
            </Card>
        </div>
      </div>
    </div>
  );
}

// Re-using some icons from the context
const ArrowRight = (props) => <Rocket {...props} className={clsx(props.className, "rotate-90")} />;
