import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useSkillVerification } from "../hooks/useSkillVerification";
import { clsx } from "clsx";
import {
  Award,
  Clock,
  CheckCircle2,
  XCircle,
  Calendar,
  Video,
  Plus,
  Trash2,
  Shield,
  Star,
  Code2,
  Sparkles,
  Trophy,
  TrendingUp,
  User,
  LayoutGrid,
  Zap,
  Filter,
  Brain,
  Cloud,
  Lock,
  ChevronRight,
  ChevronLeft,
  Loader2,
  MessageSquare,
  Briefcase
} from "lucide-react";
import Card, { CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "../components/ui/Card";
import Button from "../components/ui/Button";
import Badge from "../components/ui/Badge";
import Input from "../components/ui/Input";
import Select from "../components/ui/Select";
import DashboardHeader from "../components/dashboard/DashboardHeader";
import StatCard from "../components/dashboard/StatCard";
import { useMemo } from "react";

const DOMAINS = [
  { id: "frontend", name: "Frontend Development", icon: Code2 },
  { id: "backend", name: "Backend Development", icon: Zap },
  { id: "fullstack", name: "Full Stack Development", icon: Sparkles },
  { id: "mobile", name: "Mobile Development", icon: User },
  { id: "devops", name: "DevOps", icon: Shield },
  { id: "datascience", name: "Data Science", icon: TrendingUp },
  { id: "ml", name: "Machine Learning", icon: Brain },
  { id: "cloud", name: "Cloud Computing", icon: Cloud },
  { id: "security", name: "Cybersecurity", icon: Lock },
  { id: "database", name: "Database Management", icon: LayoutGrid },
];

const TECHNOLOGIES = {
  frontend: ["React", "Vue", "Angular", "Next.js", "TypeScript", "Tailwind CSS", "Svelte"],
  backend: ["Node.js", "Python", "Java", "Go", "Ruby", "PHP", "C#"],
  fullstack: ["MERN Stack", "MEAN Stack", "Django + React", "Laravel + Vue", "Next.js Full Stack"],
  mobile: ["React Native", "Flutter", "Swift", "Kotlin", "iOS", "Android"],
  devops: ["Docker", "Kubernetes", "Jenkins", "GitHub Actions", "AWS", "Azure", "GCP"],
  datascience: ["Python", "R", "SQL", "Pandas", "NumPy", "Tableau"],
  ml: ["TensorFlow", "PyTorch", "Scikit-learn", "Keras", "OpenAI"],
  cloud: ["AWS", "Azure", "GCP", "Terraform", "CloudFormation"],
  security: ["Penetration Testing", "Security Auditing", "Compliance", "Ethical Hacking"],
  database: ["PostgreSQL", "MongoDB", "MySQL", "Redis", "Elasticsearch"],
};

const TIME_SLOTS = ["09:00 AM", "10:00 AM", "11:00 AM", "12:00 PM", "02:00 PM", "03:00 PM", "04:00 PM", "05:00 PM", "06:00 PM", "07:00 PM"];

function RequestForm({ onSubmit, onCancel }) {
  const [step, setStep] = useState(1);
  const [domain, setDomain] = useState("");
  const [technologies, setTechnologies] = useState([]);
  const [preferredDate, setPreferredDate] = useState("");
  const [preferredTime, setPreferredTime] = useState("");
  const [notes, setNotes] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const toggleTechnology = (tech) => {
    setTechnologies((prev) => prev.includes(tech) ? prev.filter((t) => t !== tech) : [...prev, tech]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!domain || !preferredDate || !preferredTime) return;
    setSubmitting(true);
    const result = await onSubmit({
      domain: DOMAINS.find((d) => d.id === domain)?.name || domain,
      technologies,
      technology: technologies.join(", "),
      preferredDate,
      preferredTime,
      notes,
    });
    setSubmitting(false);
    if (result.success) onCancel();
  };

  return (
    <Card className="max-w-xl mx-auto border-none shadow-xl bg-white animate-in fade-in slide-in-from-bottom-4 duration-500">
      <CardHeader border={true} className="pb-6">
          <div className="flex items-center justify-between">
              <div>
                  <CardTitle>Skill Verification Request</CardTitle>
                  <CardDescription>Step {step} of 3 • Selection and Scheduling</CardDescription>
              </div>
              <div className="flex gap-1.5 px-1">
                  {[1, 2, 3].map(s => (
                      <div key={s} className={clsx("w-6 h-1 rounded-full transition-colors", s <= step ? "bg-brand" : "bg-border")} />
                  ))}
              </div>
          </div>
      </CardHeader>
      
      <CardContent className="py-6 min-h-[320px]">
        {step === 1 && (
            <div className="grid grid-cols-2 gap-3">
                {DOMAINS.map((d) => (
                    <button
                        key={d.id}
                        type="button"
                        onClick={() => setDomain(d.id)}
                        className={clsx(
                            "flex flex-col items-start p-6 rounded-2xl border transition-all text-left group",
                            domain === d.id ? "border-brand bg-brand-subtle ring-2 ring-brand/10 shadow-lg shadow-brand/5" : "border-border hover:border-brand-subtle hover:shadow-md bg-white"
                        )}
                    >
                        <d.icon className={clsx("w-6 h-6 mb-4", domain === d.id ? "text-brand" : "text-text-muted group-hover:text-brand-subtle")} />
                        <span className={clsx("text-sm font-bold tracking-tight", domain === d.id ? "text-text" : "text-text-muted")}>{d.name}</span>
                    </button>
                ))}
            </div>
        )}

        {step === 2 && (
            <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2">
                <div>
                    <label className="text-xs font-semibold text-text uppercase tracking-wide mb-3 block">Relevant Stack</label>
                    <div className="flex flex-wrap gap-2">
                        {TECHNOLOGIES[domain]?.map(tech => (
                            <button
                                key={tech}
                                type="button"
                                onClick={() => toggleTechnology(tech)}
                                className={clsx(
                                    "px-4 py-2 rounded-xl text-xs font-bold tracking-tight transition-all border",
                                    technologies.includes(tech) ? "bg-brand text-white border-brand shadow-lg shadow-brand/20" : "bg-white text-text-muted border-border hover:border-brand-subtle"
                                )}
                            >
                                {tech}
                            </button>
                        ))}
                    </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                    <Input label="Target Date" type="date" value={preferredDate} onChange={(e) => setPreferredDate(e.target.value)} />
                    <Select 
                        label="Preferred Slot"
                        icon={Clock}
                        value={preferredTime}
                        onChange={(e) => setPreferredTime(e.target.value)}
                    >
                        <option value="">Select Time</option>
                        {TIME_SLOTS.map(t => <option key={t} value={t}>{t}</option>)}
                    </Select>
                </div>
            </div>
        )}

        {step === 3 && (
            <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2">
                <div className="flex flex-col gap-1.5">
                    <label className="text-sm font-medium text-text">Contextual Notes (Optional)</label>
                    <textarea 
                        className="w-full min-h-[120px] p-4 border border-border rounded-lg text-sm outline-none focus:border-brand focus:ring-2 focus:ring-brand/10 transition-colors"
                        placeholder="Mention specific projects or focus areas for the interviewer..."
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                    />
                </div>
                <Card className="bg-surface-muted/50 border-dashed">
                    <div className="text-xs space-y-2 p-1">
                        <p><span className="font-semibold text-text-muted">DOMAIN:</span> {DOMAINS.find(d => d.id === domain)?.name}</p>
                        <p><span className="font-semibold text-text-muted">SCHEDULE:</span> {preferredDate} at {preferredTime}</p>
                        <p><span className="font-semibold text-text-muted">FOCUS:</span> {technologies.length > 0 ? technologies.join(", ") : "Not specified"}</p>
                    </div>
                </Card>
            </div>
        )}
      </CardContent>

      <CardFooter className="flex justify-between bg-surface-muted/50">
          {step > 1 ? (
              <Button variant="outline" size="sm" onClick={() => setStep(step-1)}>Back</Button>
          ) : (
              <Button variant="ghost" size="sm" onClick={onCancel}>Cancel</Button>
          )}
          
          {step < 3 ? (
              <Button size="sm" onClick={() => setStep(step+1)} disabled={step===1 && !domain} iconRight={ChevronRight}>Continue</Button>
          ) : (
              <Button size="sm" loading={submitting} onClick={handleSubmit}>Request Session</Button>
          )}
      </CardFooter>
    </Card>
  );
}

function RequestCard({ request, onCancel, isJoinable }) {
  const navigate = useNavigate();
  
  const getStatus = (status) => {
    switch(status) {
        case 'pending': return { label: 'Awaiting Review', variant: 'neutral', icon: Clock };
        case 'accepted': return { label: 'Request Approved', variant: 'info', icon: Shield };
        case 'scheduled': return { label: 'Session Scheduled', variant: 'primary', icon: Calendar };
        case 'in-progress': return { label: 'Call Active', variant: 'success', icon: Video };
        case 'completed': return { label: 'Evaluation Complete', variant: 'success', icon: CheckCircle2 };
        case 'declined': return { label: 'Request Declined', variant: 'error', icon: XCircle };
        default: return { label: status, variant: 'neutral', icon: Clock };
    }
  };

  const s = getStatus(request.status);
  const canJoin = ["accepted", "scheduled", "in-progress"].includes(request.status);

  return (
    <Card hover className="overflow-hidden p-6 transition-all border-border/50">
        <div className="flex items-center justify-between mb-5">
            <Badge variant={s.variant} size="sm" className="font-bold">
                <s.icon className="w-3 h-3 mr-1.5" /> {s.label}
            </Badge>
            {request.status === 'pending' && (
                <button 
                  onClick={() => onCancel(request._id)} 
                  className="p-1.5 rounded-lg hover:bg-danger-light text-text-dim hover:text-danger transition-colors"
                  aria-label="Cancel request"
                >
                    <Trash2 className="w-4 h-4" />
                </button>
            )}
        </div>

        <div className="mb-6">
            <h4 className="text-sm font-bold text-text mb-1">{request.domain}</h4>
            <div className="flex items-center gap-2">
                <p className="text-[10px] text-text-muted font-mono bg-surface-muted px-2 py-0.5 rounded font-bold uppercase tracking-tight">
                    {request.technology || 'General'}
                </p>
            </div>
        </div>

        {request.scheduledDate && (
            <div className="p-3 bg-brand-subtle/50 border border-brand/10 rounded-xl mb-6 flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-white flex items-center justify-center text-brand shadow-sm">
                    <Calendar className="w-4 h-4" />
                </div>
                <div>
                    <p className="text-[10px] font-bold text-brand uppercase tracking-widest">Appointment</p>
                    <p className="text-sm font-bold text-text leading-tight mt-0.5">
                        {new Date(request.scheduledDate).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })} at {request.scheduledTime}
                    </p>
                </div>
            </div>
        )}

        {canJoin && (
            <Button 
                className="w-full h-10 shadow-lg shadow-brand/10" 
                size="sm" 
                icon={Video} 
                disabled={!isJoinable(request)}
                onClick={() => navigate(`/interview/${request._id}`)}
            >
                {isJoinable(request) ? 'Join Video Call' : 'Awaiting Schedule'}
            </Button>
        )}

        {request.status === 'completed' && request.result && (
            <div className="mt-4 pt-4 border-t border-border space-y-5">
                <div className="flex items-center justify-between">
                    <Badge variant={request.result.passed ? 'success' : 'error'} className="font-bold">
                        {request.result.passed ? 'Certified' : 'Retake Recommended'}
                    </Badge>
                    <span className="text-xs font-mono font-bold text-text bg-surface-muted px-2 py-1 rounded">{request.result.score || '0'}/100</span>
                </div>
                
                {request.result.metrics && (
                   <div className="grid grid-cols-2 gap-x-4 gap-y-3 p-3 bg-surface-muted/30 rounded-xl border border-border/50">
                      {[
                        { id: 'technical', label: 'Technical', icon: Zap },
                        { id: 'communication', label: 'Comm.', icon: MessageSquare },
                        { id: 'problemSolving', label: 'Logic', icon: Brain },
                        { id: 'readiness', label: 'Ready', icon: Briefcase }
                      ].map(m => (
                        <div key={m.id} className="flex flex-col gap-1">
                           <div className="flex items-center gap-1.5">
                              <m.icon className="w-2.5 h-2.5 text-text-dim" />
                              <span className="text-[10px] font-bold text-text-muted uppercase tracking-tighter">{m.label}</span>
                           </div>
                           <div className="flex gap-0.5">
                              {[1, 2, 3, 4, 5].map(s => (
                                <Star key={s} className={clsx("w-2 h-2", (request.result.metrics[m.id] || 0) >= s ? "fill-brand text-brand" : "text-border")} />
                              ))}
                           </div>
                        </div>
                      ))}
                   </div>
                )}

                {request.result.feedback && (
                    <div className="space-y-1.5">
                        <p className="text-[10px] font-bold text-text-dim uppercase tracking-widest">Interviewer Feedback</p>
                        <p className="text-[11px] text-text-muted italic leading-relaxed">
                            "{request.result.feedback}"
                        </p>
                    </div>
                )}
            </div>
        )}
    </Card>
  );
}

function BadgeCard({ badge }) {
    return (
        <Card hover padding="sm" className="group flex items-center gap-4 transition-all">
            <div className="w-12 h-12 rounded-xl bg-brand text-white flex items-center justify-center shrink-0 shadow-md group-hover:scale-110 transition-transform">
                <Trophy className="w-6 h-6" />
            </div>
            <div className="min-w-0 flex-1">
                <h4 className="text-sm font-semibold text-text truncate font-heading">{badge.badgeId.name}</h4>
                <div className="flex items-center gap-2 mt-1">
                    <Badge variant="primary" size="sm" className="font-mono text-[10px]">{badge.level}</Badge>
                    <span className="text-[10px] font-medium text-text-dim uppercase tracking-wide">Issued {new Date(badge.issuedAt).getFullYear()}</span>
                </div>
            </div>
        </Card>
    );
}

export default function SkillVerificationPage() {
  const [showForm, setShowForm] = useState(false);
  const [activeTab, setActiveTab] = useState("scheduled");
  const { 
    requests, 
    badges, 
    loading: verificationLoading, 
    cancelRequest, 
    refreshRequests,
    createRequest 
  } = useSkillVerification();

  const isJoinable = (req) => {
    if (req.status === 'in-progress') return true;
    if (!req.scheduledDate || !req.scheduledTime) {
      return ["accepted", "scheduled"].includes(req.status);
    }

    const scheduledDateTime = new Date(req.scheduledDate);
    const [time, period] = req.scheduledTime.split(' ');
    let [hours, minutes] = time.split(':').map(Number);
    if (period === 'PM' && hours < 12) hours += 12;
    if (period === 'AM' && hours === 12) hours = 0;
    
    scheduledDateTime.setHours(hours, minutes, 0, 0);
    
    const now = new Date();
    const diff = scheduledDateTime - now;
    
    return diff <= 5 * 60 * 1000; 
  };

  const tabs = [
    { id: "pending", label: "Pending", icon: Clock },
    { id: "scheduled", label: "Scheduled", icon: Calendar },
    { id: "badges", label: "Earned Badges", icon: Award }
  ];

  const filteredRequests = useMemo(() => {
    if (activeTab === 'pending') return requests.filter(r => r.status === 'pending');
    if (activeTab === 'scheduled') return requests.filter(r => ['accepted', 'scheduled', 'in-progress'].includes(r.status));
    return [];
  }, [requests, activeTab]);

  const handleCancel = async (requestId) => {
    if (window.confirm("Are you sure you want to cancel this verification request?")) {
      await cancelRequest(requestId);
      refreshRequests();
    }
  };

  if (verificationLoading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px]">
        <Loader2 className="w-8 h-8 text-brand animate-spin mb-4" />
        <p className="text-sm font-medium text-text-muted">Loading technical dossier…</p>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      <DashboardHeader 
        title="Technical Dossier"
        subtitle="Manage your industrial verifications and technical certifications."
        actions={!showForm && (
          <Button onClick={() => setShowForm(true)} icon={Plus} size="sm">New Request</Button>
        )}
      />

      {showForm ? (
          <div className="py-2">
              <RequestForm onSubmit={createRequest} onCancel={() => setShowForm(false)} />
          </div>
      ) : (
          <div className="grid lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-8 space-y-6">
                <div className="flex gap-4 p-1 bg-surface-muted rounded-xl w-fit mb-8 shadow-inner">
                  {tabs.map(t => (
                    <button
                      key={t.id}
                      onClick={() => setActiveTab(t.id)}
                      className={clsx(
                        "flex items-center gap-2 px-6 py-2.5 rounded-lg text-sm font-bold transition-all",
                        activeTab === t.id 
                          ? "bg-white text-brand shadow-sm" 
                          : "text-text-muted hover:text-text hover:bg-white/50"
                      )}
                    >
                      <t.icon className="w-4 h-4" />
                      {t.label}
                    </button>
                  ))}
                </div>

                {activeTab === 'badges' ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {badges.length > 0 ? (
                      badges.map(badge => (
                        <BadgeCard key={badge._id} badge={badge} />
                      ))
                    ) : (
                       <div className="col-span-full py-20 text-center bg-surface-muted/30 border-2 border-dashed border-border rounded-3xl">
                         <Award className="w-12 h-12 text-border mx-auto mb-4" />
                         <p className="text-text-muted font-bold">No badges earned yet. Unlock your potential!</p>
                       </div>
                    )}
                  </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {filteredRequests.length > 0 ? (
                        filteredRequests.map(request => (
                          <RequestCard 
                            key={request._id} 
                            request={request} 
                            onCancel={handleCancel} 
                            isJoinable={isJoinable}
                          />
                        ))
                      ) : (
                        <div className="col-span-full py-20 text-center bg-surface-muted/30 border-2 border-dashed border-border rounded-3xl">
                          <Clock className="w-12 h-12 text-border mx-auto mb-4" />
                          <p className="text-text-muted font-bold">No {activeTab} requests found.</p>
                        </div>
                      )}

                      {activeTab === 'pending' && (
                        <button 
                          onClick={() => setShowForm(true)}
                          className="h-[300px] border-2 border-dashed border-border rounded-3xl flex flex-col items-center justify-center gap-4 hover:border-brand hover:bg-brand/5 transition-all group"
                        >
                            <div className="w-12 h-12 rounded-2xl bg-surface-muted flex items-center justify-center group-hover:scale-110 transition-transform">
                                <Plus className="w-6 h-6 text-text-dim group-hover:text-brand" />
                            </div>
                            <div className="text-center px-6">
                                <p className="font-bold text-text mb-1">Request Verification</p>
                                <p className="text-xs text-text-muted">Get certified by industrial experts</p>
                            </div>
                        </button>
                      )}
                    </div>
                )}
              </div>

              <div className="lg:col-span-4 space-y-6">
                  <Card className="bg-text text-white border-none shadow-xl overflow-hidden relative">
                        <div className="absolute top-0 right-0 p-4 opacity-10">
                          <Filter className="w-20 h-20" />
                        </div>
                        <div className="relative z-10 flex items-start gap-4 p-2">
                            <div className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center shrink-0">
                                <Zap className="w-5 h-5 text-brand-light" aria-hidden="true" />
                            </div>
                            <div>
                                <h4 className="text-sm text-white font-semibold">Verification Guide</h4>
                                <p className="text-xs text-white/70 mt-3 leading-relaxed">
                                    Sessions are conducted via AI proctoring or industrial mentors. Ensure your technical workspace is ready for coding tasks.
                                </p>
                            </div>
                        </div>
                  </Card>

                  <Card>
                      <CardHeader border={false} className="mb-4">
                        <CardTitle className="text-sm">Requirements Checklist</CardTitle>
                      </CardHeader>
                      <ul className="space-y-4">
                          {[
                              { label: 'Network', value: '5Mbps Stable', ok: true },
                              { label: 'Environment', value: 'Quiet Area', ok: true },
                              { label: 'Workspace', value: 'Shared Screen', ok: true },
                              { label: 'Identity', value: 'College ID', ok: true },
                          ].map((item, i) => (
                              <li key={i} className="flex items-center justify-between">
                                  <span className="text-xs font-medium text-text-muted uppercase tracking-wide">{item.label}</span>
                                  <div className="flex items-center gap-2">
                                      <span className="text-xs font-semibold text-text">{item.value}</span>
                                      <CheckCircle2 className="w-3.5 h-3.5 text-success" />
                                  </div>
                              </li>
                          ))}
                      </ul>
                  </Card>
              </div>
          </div>
      )}
    </div>
  );
}
