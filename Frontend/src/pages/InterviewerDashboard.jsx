import { useState, useEffect, useMemo, Activity } from "react";
import { useNavigate, Link } from "react-router-dom";
// eslint-disable-next-line no-unused-vars
import { motion, AnimatePresence } from "framer-motion";
import { useInterviewerVerification } from "../hooks/useSkillVerification";
import { useAuth } from "../context/AuthContext";
import Button from "../components/ui/Button";
import Badge from "../components/ui/Badge";
import Input from "../components/ui/Input";
import Select from "../components/ui/Select";
import Card, {
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "../components/ui/Card";
import DashboardHeader from "../components/dashboard/DashboardHeader";
import LoadingState from "../components/dashboard/LoadingState";
import {
  Inbox,
  CheckCircle2,
  Clock,
  Calendar,
  Video,
  X,
  ChevronRight,
  User,
  GraduationCap,
  Mail,
  Award,
  TrendingUp,
  Filter,
  Search,
  Briefcase,
  MessageSquare,
  Play,
  CheckSquare,
  XSquare,
  Star,
  Clock3,
  ChevronDown,
  ChevronUp,
  Plus,
  Minus,
  MoreHorizontal,
  MoreVertical,
  ArrowUpRight,
  LayoutDashboard,
  FileText,
  LogOut,
  Bell,
  Menu,
  Settings,
  Sparkles,
  Zap,
  Info,
  ShieldCheck,
  Brain,
  Monitor,
  RefreshCw,
  AlertCircle,
} from "lucide-react";
import clsx from "clsx";

/* ═══════════════════════════════════════════════
   CONSTANTS
   ═══════════════════════════════════════════════ */

const STATUS_CONFIG = {
  pending: {
    label: "Pending",
    icon: Clock,
    variant: "warning",
    dot: "bg-warning",
  },
  accepted: {
    label: "Accepted",
    icon: CheckCircle2,
    variant: "info",
    dot: "bg-info",
  },
  scheduled: {
    label: "Scheduled",
    icon: Calendar,
    variant: "primary",
    dot: "bg-brand",
  },
  "in-progress": {
    label: "In Progress",
    icon: Video,
    variant: "danger",
    dot: "bg-danger",
  },
  completed: {
    label: "Completed",
    icon: Award,
    variant: "success",
    dot: "bg-success",
  },
  declined: {
    label: "Declined",
    icon: X,
    variant: "neutral",
    dot: "bg-text-dim",
  },
};

const BADGE_LEVELS = ["beginner", "intermediate", "advanced", "expert"];

/* ═══════════════════════════════════════════════
   HELPERS
   ═══════════════════════════════════════════════ */

function formatTimeAgo(dateStr) {
  const d = new Date(dateStr);
  const now = new Date();
  const diff = now - d;
  const mins = Math.floor(diff / 60000);
  const hours = Math.floor(mins / 60);
  const days = Math.floor(hours / 24);
  if (mins < 1) return "Just now";
  if (mins < 60) return `${mins}m ago`;
  if (hours < 24) return `${hours}h ago`;
  if (days < 7) return `${days}d ago`;
  return d.toLocaleDateString();
}

// Domain to badge name mapping (matches backend)
const DOMAIN_BADGE_MAP = {
  "Full-Stack Development": "Full-Stack Developer",
  "Frontend Development": "Frontend Developer",
  "Backend Development": "Backend Developer",
  "Data Science & Analytics": "Data Scientist",
  "Machine Learning / AI": "ML/AI Engineer",
  "DevOps & Cloud Engineering": "DevOps Engineer",
  "Mobile App Development": "Mobile Developer",
  "UI/UX Design": "UI/UX Designer",
  Cybersecurity: "Cybersecurity Analyst",
  "Product Management": "Product Manager",
};

function getBadgeForDomain(domain) {
  return DOMAIN_BADGE_MAP[domain] || `${domain} Specialist`;
}

function getLevelForScore(score) {
  if (score >= 95) return "Expert";
  if (score >= 85) return "Advanced";
  if (score >= 75) return "Intermediate";
  return "Beginner";
}

/* ═══════════════════════════════════════════════
   SUB-COMPONENTS
   ═══════════════════════════════════════════════ */

function StatusBadge({ status }) {
  const config = STATUS_CONFIG[status] || STATUS_CONFIG.pending;
  return (
    <Badge
      variant={config.variant}
      size="sm"
      className="font-bold flex items-center gap-1.5 px-3"
    >
      <span className={`w-1 h-1 rounded-full ${config.dot}`} />
      {config.label}
    </Badge>
  );
}

function ProfessionalStatCard({
  title,
  value,
  // eslint-disable-next-line no-unused-vars
  icon: Icon,
  trend,
  trendUp = true,
}) {
  return (
    <Card
      padding="none"
      className="hover:shadow-lg transition-all border-border/50"
    >
      <CardContent className="p-6">
        <div className="flex items-center justify-between mb-4">
          <div className="w-12 h-12 rounded-xl bg-surface-muted border border-border flex items-center justify-center shrink-0">
            <Icon className="w-6 h-6 text-brand" />
          </div>
          {trend && (
            <div
              className={clsx(
                "flex items-center gap-1 text-[10px] font-bold px-2 py-1 rounded-lg",
                trendUp
                  ? "bg-success-light text-success"
                  : "bg-danger-light text-danger",
              )}
            >
              {trendUp ? (
                <TrendingUp className="w-3 h-3" />
              ) : (
                <Minus className="w-3 h-3" />
              )}
              {trend}
            </div>
          )}
        </div>
        <div className="space-y-1">
          <p className="text-[10px] font-bold text-text-muted uppercase tracking-widest">
            {title}
          </p>
          <p className="text-3xl font-bold text-text font-heading">{value}</p>
        </div>
      </CardContent>
    </Card>
  );
}

function PerformanceChart({ requests }) {
  const monthNames = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ];
  const now = new Date();
  const displayCount = 7;
  const monthlyData = [];

  for (let i = displayCount - 1; i >= 0; i--) {
    const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
    const m = d.getMonth();
    const y = d.getFullYear();
    const total = requests.filter((r) => {
      const rd = new Date(r.createdAt);
      return rd.getMonth() === m && rd.getFullYear() === y;
    }).length;
    const completed = requests.filter((r) => {
      if (r.status !== "completed") return false;
      const rd = new Date(r.createdAt);
      return rd.getMonth() === m && rd.getFullYear() === y;
    }).length;
    monthlyData.push({ label: monthNames[m], total, completed });
  }

  const W = 520;
  const H = 200;
  const P = { t: 20, r: 20, b: 30, l: 40 };
  const pw = W - P.l - P.r;
  const ph = H - P.t - P.b;
  const maxVal = Math.max(...monthlyData.map((d) => d.total), 5);

  const makePoints = (key) =>
    monthlyData.map((d, i) => ({
      x: P.l + (i / (monthlyData.length - 1)) * pw,
      y: P.t + ph - (d[key] / maxVal) * ph,
    }));

  const points = makePoints("total");
  const compPoints = makePoints("completed");

  const makePath = (pts) =>
    pts
      .map(
        (p, i) => `${i === 0 ? "M" : "L"}${p.x.toFixed(1)},${p.y.toFixed(1)}`,
      )
      .join(" ");
  const makeArea = (pts) =>
    `${makePath(pts)} L${pts[pts.length - 1].x.toFixed(1)},${(P.t + ph).toFixed(1)} L${pts[0].x.toFixed(1)},${(P.t + ph).toFixed(1)} Z`;

  return (
    <Card className="h-full border-none shadow-xl bg-white">
      <CardHeader border={true}>
        <div className="flex items-center justify-between">
          <CardTitle className="text-sm">Verification Analytics</CardTitle>
          <div className="flex gap-4">
            <div className="flex items-center gap-1.5 text-[10px] uppercase font-bold text-text-muted">
              <span className="w-2 h-2 rounded-full bg-brand" /> Requests
            </div>
            <div className="flex items-center gap-1.5 text-[10px] uppercase font-bold text-text-muted">
              <span className="w-2 h-2 rounded-full bg-success" /> Completed
            </div>
          </div>
        </div>
      </CardHeader>
      <CardContent className="pt-8 pb-4">
        <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto">
          <defs>
            <linearGradient id="grad-total" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#2563eb" stopOpacity="0.1" />
              <stop offset="100%" stopColor="#2563eb" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="grad-comp" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#10b981" stopOpacity="0.1" />
              <stop offset="100%" stopColor="#10b981" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path d={makeArea(points)} fill="url(#grad-total)" />
          <path d={makeArea(compPoints)} fill="url(#grad-comp)" />
          <path
            d={makePath(points)}
            fill="none"
            stroke="#2563eb"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d={makePath(compPoints)}
            fill="none"
            stroke="#10b981"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            opacity="0.6"
          />
          {monthlyData.map((d, i) => (
            <text
              key={i}
              x={P.l + (i / (monthlyData.length - 1)) * pw}
              y={H - 5}
              textAnchor="middle"
              fontSize="10"
              fill="#94a3b8"
              fontWeight="600"
              className="font-heading uppercase tracking-tighter"
            >
              {d.label}
            </text>
          ))}
          {[0, 0.25, 0.5, 0.75, 1].map((f, i) => {
            const y = P.t + ph * (1 - f);
            return (
              <line
                key={i}
                x1={P.l}
                y1={y}
                x2={W - P.r}
                y2={y}
                stroke="#e2e8f0"
                strokeDasharray="4,4"
              />
            );
          })}
        </svg>
      </CardContent>
    </Card>
  );
}

function UpcomingInterviews({ requests }) {
  const scheduled = requests
    .filter((r) => r.status === "scheduled" && r.scheduledDate)
    .sort((a, b) => new Date(a.scheduledDate) - new Date(b.scheduledDate))
    .slice(0, 4);

  return (
    <Card className="h-full border-none shadow-xl bg-white overflow-hidden">
      <CardHeader border={true}>
        <CardTitle className="text-sm">Scheduled Sessions</CardTitle>
      </CardHeader>
      <div className="divide-y divide-border">
        {scheduled.length > 0 ? (
          scheduled.map((r) => (
            <div
              key={r._id}
              className="p-5 flex items-center justify-between hover:bg-surface-muted/30 transition-all group"
            >
              <div className="flex gap-4 items-center">
                <div className="w-10 h-10 rounded-xl bg-surface-muted border border-border flex items-center justify-center font-bold text-brand shadow-sm">
                  {r.studentProfile?.name?.charAt(0).toUpperCase()}
                </div>
                <div>
                  <p className="text-sm font-bold text-text truncate max-w-[150px]">
                    {r.studentProfile?.name}
                  </p>
                  <p className="text-[10px] text-text-muted font-semibold uppercase">
                    {r.domain}
                  </p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-xs font-bold text-text font-tabular">
                  {new Date(r.scheduledDate).toLocaleDateString(undefined, {
                    month: "short",
                    day: "numeric",
                  })}
                </p>
                <p className="text-[10px] text-brand font-bold uppercase tracking-wider">
                  {r.scheduledTime}
                </p>
              </div>
            </div>
          ))
        ) : (
          <div className="p-12 text-center">
            <Calendar className="w-10 h-10 text-text-dim opacity-10 mx-auto mb-4" />
            <p className="text-sm text-text-muted font-medium">
              No sessions scheduled.
            </p>
          </div>
        )}
      </div>
      <CardFooter border={true} className="bg-surface-muted/30">
        <Button
          variant="ghost"
          size="sm"
          className="w-full text-[10px] font-bold uppercase tracking-widest text-text-muted hover:bg-white"
        >
          View Full Calendar
        </Button>
      </CardFooter>
    </Card>
  );
}

/* ═══════════════════════════════════════════════
   MAIN COMPONENT
   ═══════════════════════════════════════════════ */

export default function InterviewerDashboard() {
  const { user, api: _api } = useAuth();
  const navigate = useNavigate();
  const {
    pendingRequests,
    assignedRequests,
    loading,
    error: _error,
    fetchPendingRequests,
    fetchAssignedRequests,
    fetchDashboardStats,
    acceptRequest,
    declineRequest,
    scheduleInterview,
    startInterview,
    completeInterview,
    stats,
  } = useInterviewerVerification();

  const [activeTab, setActiveTab] = useState("dashboard");
  const [selectedRequest, setSelectedRequest] = useState(null);
  const [schedulingRequest, setSchedulingRequest] = useState(null);
  const [completingRequest, setCompletingRequest] = useState(null);
  const [scheduleData, setScheduleData] = useState({
    date: "",
    time: "",
    notes: "",
  });
  const [toast, setToast] = useState(null);

  // Auto-clear toast
  useEffect(() => {
    if (toast) {
      const timer = setTimeout(() => setToast(null), 5000);
      return () => clearTimeout(timer);
    }
  }, [toast]);

  // Fetch data on mount
  useEffect(() => {
    fetchPendingRequests();
    fetchAssignedRequests();
    fetchDashboardStats();
  }, [fetchPendingRequests, fetchAssignedRequests, fetchDashboardStats]);

  // Unified requests list
  const requests = useMemo(() => {
    const all = [...(pendingRequests || []), ...(assignedRequests || [])];
    return all;
  }, [pendingRequests, assignedRequests]);

  // Action Handlers with Refresh logic
  const handleAccept = async (id) => {
    const res = await acceptRequest(id);
    if (res.success) {
      setToast({
        type: "success",
        message: "Verification slot claimed successfully.",
      });
      setSelectedRequest(null);
    } else {
      setToast({ type: "error", message: res.error });
      if (res.error.includes("no longer available")) {
        fetchPendingRequests();
        setSelectedRequest(null);
      }
    }
  };

  const handleDecline = async (id, reason) => {
    const res = await declineRequest(id, reason);
    if (res.success) {
      setToast({ type: "info", message: "Signal declined." });
      setSelectedRequest(null);
    } else {
      setToast({ type: "error", message: res.error });
    }
  };

  // Filtering logic
  const filteredRequests = requests.filter((r) => {
    if (activeTab === "dashboard") return false;
    if (activeTab === "pending") return r.status === "pending";
    if (activeTab === "scheduled")
      return ["accepted", "scheduled", "in-progress"].includes(r.status);
    if (activeTab === "completed") return r.status === "completed";
    return true;
  });

  const isJoinable = (req) => {
    if (req.status === "in-progress") return true;
    if (!req.scheduledDate || !req.scheduledTime) {
      // If approved but not officially scheduled, allow joining regardless for demo/flexibility
      return ["accepted", "scheduled"].includes(req.status);
    }

    const scheduledDateTime = new Date(req.scheduledDate);
    // Parse time like "09:00 AM"
    const [time, period] = req.scheduledTime.split(" ");
    let [hours, minutes] = time.split(":").map(Number);
    if (period === "PM" && hours < 12) hours += 12;
    if (period === "AM" && hours === 12) hours = 0;

    scheduledDateTime.setHours(hours, minutes, 0, 0);

    const now = new Date();
    const diff = scheduledDateTime - now;

    // Allow joining 5 minutes before scheduled time
    return diff <= 5 * 60 * 1000;
  };

  if (loading && requests.length === 0)
    return (
      <LoadingState
        message="Initialising verification interface..."
        fullScreen
      />
    );

  return (
    <div className="max-w-7xl mx-auto space-y-10 pb-16 relative">
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            className="fixed top-24 left-1/2 -translate-x-1/2 z-[200] min-w-[320px]"
          >
            <div
              className={clsx(
                "p-4 rounded-2xl shadow-2xl border flex items-center gap-3 backdrop-blur-md",
                toast.type === "error"
                  ? "bg-danger/10 border-danger/20 text-danger"
                  : toast.type === "success"
                    ? "bg-success/10 border-success/20 text-success"
                    : "bg-brand/10 border-brand/20 text-brand",
              )}
            >
              {toast.type === "error" ? (
                <XSquare className="w-5 h-5" />
              ) : (
                <ShieldCheck className="w-5 h-5" />
              )}
              <span className="text-sm font-bold tracking-tight">
                {toast.message}
              </span>
              <button
                onClick={() => setToast(null)}
                className="ml-auto p-1 hover:bg-black/5 rounded-lg transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <DashboardHeader
        title={getGreeting() + ", " + user?.name?.split(" ")[0]}
        subtitle="Verification Portal: Analyze student competencies and assign industrial badges."
        badge="Mentor Intelligence"
        icon={ShieldCheck}
        actions={
          <div className="flex gap-2">
            <Button
              variant="secondary"
              size="sm"
              icon={RefreshCw}
              onClick={() => {
                fetchPendingRequests();
                fetchAssignedRequests();
                fetchDashboardStats();
              }}
              loading={loading}
            >
              Refresh Feed
            </Button>
            <Button size="sm" icon={Bell}>
              Alerts{" "}
              <Badge
                variant="primary"
                size="xs"
                className="ml-2 bg-white text-brand border-none"
              >
                3
              </Badge>
            </Button>
          </div>
        }
      />

      {/* Navigation Tabs */}
      <div className="flex items-center gap-1 p-1 bg-surface-muted border border-border rounded-2xl w-fit">
        {[
          { id: "dashboard", label: "Overview", icon: LayoutDashboard },
          { id: "pending", label: "Pending", icon: Inbox },
          { id: "scheduled", label: "Schedule", icon: Calendar },
          { id: "completed", label: "Audit Log", icon: Award },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={clsx(
              "flex items-center gap-2.5 px-6 py-2.5 rounded-xl text-sm font-bold transition-all duration-300",
              activeTab === tab.id
                ? "bg-white text-brand shadow-md shadow-brand/5 ring-1 ring-border"
                : "text-text-muted hover:text-text hover:bg-white/50",
            )}
          >
            <tab.icon className="w-4 h-4" />
            {tab.label}
          </button>
        ))}
      </div>

      {activeTab === "dashboard" ? (
        <div className="space-y-10 animate-in fade-in duration-700">
          {/* Stats Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <ProfessionalStatCard
              title="Total Requests"
              value={stats?.total || 0}
              icon={Inbox}
              trend="+12%"
            />
            <ProfessionalStatCard
              title="Active Sessions"
              value={stats?.active || 0}
              icon={Calendar}
              trend="+2 new"
            />
            <ProfessionalStatCard
              title="Verified Talent"
              value={stats?.completed || 0}
              icon={CheckCircle2}
              color="emerald"
            />
            <ProfessionalStatCard
              title="Industrial Badges"
              value={stats?.badgesAssigned || 0}
              icon={Award}
              color="purple"
            />
          </div>

          {/* Analytics Grid */}
          <div className="grid lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-8">
              <PerformanceChart requests={requests} />
            </div>
            <div className="lg:col-span-4">
              <UpcomingInterviews requests={requests} />
            </div>
          </div>

          {/* Recent Pending Feed */}
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-text font-heading flex items-center gap-3">
                <Clock className="w-5 h-5 text-warning" /> New Verification
                Signals
              </h2>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setActiveTab("pending")}
                iconRight={ChevronRight}
              >
                View All Pending
              </Button>
            </div>

            <Card
              padding="none"
              className="overflow-hidden border-none shadow-premium bg-white"
            >
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead className="bg-surface-muted/50 border-b border-border">
                    <tr>
                      <th className="px-6 py-4 text-[10px] font-bold text-text-muted uppercase tracking-widest">
                        Candidate
                      </th>
                      <th className="px-6 py-4 text-[10px] font-bold text-text-muted uppercase tracking-widest">
                        Domain
                      </th>
                      <th className="px-6 py-4 text-[10px] font-bold text-text-muted uppercase tracking-widest">
                        Status
                      </th>
                      <th className="px-6 py-4 text-[10px] font-bold text-text-muted uppercase tracking-widest">
                        Submission
                      </th>
                      <th className="px-6 py-4"></th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border/50">
                    {requests
                      .filter((r) => r.status === "pending")
                      .slice(0, 5)
                      .map((r) => (
                        <tr
                          key={r._id}
                          className="hover:bg-surface-muted/30 transition-colors group cursor-pointer"
                          onClick={() => setSelectedRequest(r)}
                        >
                          <td className="px-6 py-5">
                            <div className="flex items-center gap-4">
                              <div className="w-9 h-9 rounded-xl bg-surface-muted border border-border flex items-center justify-center font-bold text-brand shadow-sm group-hover:bg-white transition-colors">
                                {r.studentProfile?.name
                                  ?.charAt(0)
                                  .toUpperCase()}
                              </div>
                              <div>
                                <p className="text-sm font-bold text-text">
                                  {r.studentProfile?.name}
                                </p>
                                <p className="text-[10px] text-text-muted font-medium font-tabular">
                                  {r.studentProfile?.email}
                                </p>
                              </div>
                            </div>
                          </td>
                          <td className="px-6 py-5">
                            <p className="text-sm font-bold text-text">
                              {r.domain}
                            </p>
                            <p className="text-[10px] text-text-muted font-semibold uppercase">
                              {r.technology || "Core Fundamentals"}
                            </p>
                          </td>
                          <td className="px-6 py-5">
                            <StatusBadge status={r.status} />
                          </td>
                          <td className="px-6 py-5">
                            <p className="text-sm text-text-muted font- tabular font-semibold">
                              {formatTimeAgo(r.createdAt)}
                            </p>
                          </td>
                          <td className="px-6 py-5 text-right">
                            <Button
                              variant="ghost"
                              size="sm"
                              icon={ChevronRight}
                            />
                          </td>
                        </tr>
                      ))}
                    {requests.filter((r) => r.status === "pending").length ===
                      0 && (
                      <tr>
                        <td colSpan="5" className="px-6 py-16 text-center">
                          <Inbox className="w-10 h-10 text-text-dim opacity-10 mx-auto mb-4" />
                          <p className="text-sm text-text-muted font-medium">
                            No pending verification signals in current cycle.
                          </p>
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </Card>
          </div>
        </div>
      ) : (
        <div className="space-y-6 animate-in fade-in duration-500">
          <Card
            padding="none"
            className="overflow-hidden border-none shadow-premium bg-white"
          >
            <div className="p-6 border-b border-border bg-surface-muted/30 flex flex-col sm:flex-row gap-4 items-center justify-between">
              <div className="relative w-full sm:w-80">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-text-dim" />
                <input
                  type="text"
                  placeholder="Find candidate or domain..."
                  className="w-full pl-12 pr-4 py-2.5 bg-white border border-border rounded-xl text-sm focus:border-brand outline-none transition-all shadow-sm"
                />
              </div>
              <div className="flex gap-2">
                <Button variant="secondary" size="sm" icon={Filter}>
                  Filter
                </Button>
                <Button variant="secondary" size="sm" icon={Activity}>
                  Export
                </Button>
              </div>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead className="bg-white border-b border-border">
                  <tr>
                    <th className="px-6 py-4 text-[10px] font-bold text-text-muted uppercase tracking-widest">
                      Candidate
                    </th>
                    <th className="px-6 py-4 text-[10px] font-bold text-text-muted uppercase tracking-widest">
                      Domain
                    </th>
                    <th className="px-6 py-4 text-[10px] font-bold text-text-muted uppercase tracking-widest">
                      Status
                    </th>
                    <th className="px-6 py-4 text-[10px] font-bold text-text-muted uppercase tracking-widest">
                      Timeline
                    </th>
                    <th className="px-6 py-4"></th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/50">
                  {filteredRequests.map((r) => (
                    <tr
                      key={r._id}
                      className="hover:bg-surface-muted/30 transition-colors group cursor-pointer"
                      onClick={() => setSelectedRequest(r)}
                    >
                      <td className="px-6 py-5">
                        <div className="flex items-center gap-4">
                          <div className="w-9 h-9 rounded-xl bg-surface-muted border border-border flex items-center justify-center font-bold text-brand shadow-sm group-hover:bg-white transition-colors">
                            {r.studentProfile?.name?.charAt(0).toUpperCase()}
                          </div>
                          <div>
                            <p className="text-sm font-bold text-text">
                              {r.studentProfile?.name}
                            </p>
                            <p className="text-[10px] text-text-muted font-medium font-tabular">
                              {r.studentProfile?.email}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-5">
                        <p className="text-sm font-bold text-text">
                          {r.domain}
                        </p>
                        <p className="text-[10px] text-text-muted font-semibold uppercase">
                          {r.technology || "Core Fundamentals"}
                        </p>
                      </td>
                      <td className="px-6 py-5">
                        <StatusBadge status={r.status} />
                      </td>
                      <td className="px-6 py-5">
                        {r.status === "scheduled" ? (
                          <div className="flex flex-col">
                            <span className="text-sm font-bold text-text font-tabular">
                              {new Date(r.scheduledDate).toLocaleDateString()}
                            </span>
                            <span className="text-[10px] text-brand font-bold uppercase">
                              {r.scheduledTime}
                            </span>
                          </div>
                        ) : (
                          <span className="text-sm text-text-muted font-bold font-tabular">
                            {formatTimeAgo(r.createdAt)}
                          </span>
                        )}
                      </td>
                      <td className="px-6 py-5 text-right">
                        <div className="flex justify-end gap-2">
                          {["accepted", "scheduled", "in-progress"].includes(
                            r.status,
                          ) && (
                            <Button
                              size="sm"
                              icon={Video}
                              disabled={!isJoinable(r)}
                              onClick={async (e) => {
                                e.stopPropagation();
                                await startInterview(r._id);
                                navigate(`/interview/${r._id}`);
                              }}
                            >
                              {isJoinable(r) ? "Join Call" : "Wait for Time"}
                            </Button>
                          )}
                          {["scheduled", "in-progress"].includes(r.status) && (
                            <Button
                              variant="secondary"
                              size="sm"
                              icon={CheckCircle2}
                              onClick={(e) => {
                                e.stopPropagation();
                                setCompletingRequest(r);
                              }}
                            >
                              Evaluate
                            </Button>
                          )}
                          {r.status === "pending" && (
                            <Button
                              variant="secondary"
                              size="sm"
                              onClick={(e) => {
                                e.stopPropagation();
                                setSelectedRequest(r);
                              }}
                            >
                              Review
                            </Button>
                          )}
                          {r.status === "accepted" && (
                            <Button
                              variant="secondary"
                              size="sm"
                              icon={Calendar}
                              onClick={(e) => {
                                e.stopPropagation();
                                setSchedulingRequest(r);
                              }}
                            >
                              Schedule
                            </Button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                  {filteredRequests.length === 0 && (
                    <tr>
                      <td colSpan="5" className="px-6 py-20 text-center">
                        <Inbox className="w-12 h-12 text-text-dim opacity-10 mx-auto mb-6" />
                        <h3 className="text-base font-bold text-text-muted">
                          Filtered Segment Empty
                        </h3>
                        <p className="text-sm text-text-dim mt-2 max-w-xs mx-auto">
                          Try adjusting filters or checking other categories in
                          the verification portal.
                        </p>
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </Card>
        </div>
      )}

      {/* --- MODALS (Simplified for Redesign) --- */}
      {/* (Modal implementations preserved with logic but updated UI tokens) */}
      {/* ... preserving all modal logic from original file but applying new classes and components ... */}

      {/* Details/Actions Modal */}
      {selectedRequest && !schedulingRequest && !completingRequest && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-text/80 backdrop-blur-sm animate-in fade-in duration-300">
          <Card className="w-full max-w-2xl border-none shadow-2xl p-0 overflow-hidden bg-white">
            <CardHeader
              border={true}
              className="flex flex-row items-center justify-between p-8"
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-brand/10 flex items-center justify-center text-brand">
                  <Monitor className="w-6 h-6" />
                </div>
                <div>
                  <CardTitle className="text-xl">
                    Verification Synopsis
                  </CardTitle>
                  <CardDescription>
                    Industrial alignment for{" "}
                    {selectedRequest.studentProfile?.name}
                  </CardDescription>
                </div>
              </div>
              <button
                onClick={() => setSelectedRequest(null)}
                className="p-2 hover:bg-surface-muted rounded-xl transition-colors"
              >
                <X className="w-6 h-6 text-text-dim" />
              </button>
            </CardHeader>
            <div className="p-8 space-y-8 max-h-[70vh] overflow-y-auto custom-scrollbar">
              {/* Candidate Identity Dossier */}
              <div className="bg-surface-muted/30 rounded-2xl p-6 border border-border/50">
                <p className="text-[10px] font-bold text-text-muted uppercase tracking-widest mb-4">
                  Academic Identity
                </p>
                <div className="grid grid-cols-2 gap-y-4">
                  <div>
                    <p className="text-[10px] text-text-dim uppercase font-bold">
                      Institution
                    </p>
                    <p className="text-sm font-bold text-text">
                      {selectedRequest.studentProfile?.college ||
                        "Not Disclosed"}
                    </p>
                  </div>
                  <div>
                    <p className="text-[10px] text-text-dim uppercase font-bold">
                      Batch & Branch
                    </p>
                    <p className="text-sm font-bold text-text">
                      Year {selectedRequest.studentProfile?.year || "N/A"} •{" "}
                      {selectedRequest.studentProfile?.branch || "N/A"}
                    </p>
                  </div>
                  <div className="col-span-2">
                    <p className="text-[10px] text-text-dim uppercase font-bold mb-2">
                      Claimed Skillset
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {(selectedRequest.studentProfile?.skills?.length > 0
                        ? selectedRequest.studentProfile.skills
                        : ["Core Fundamentals"]
                      ).map((s, i) => (
                        <Badge
                          key={i}
                          variant="neutral"
                          size="xs"
                          className="bg-white border-border text-text-muted"
                        >
                          {s}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-8">
                <div>
                  <p className="text-[10px] font-bold text-text-muted uppercase tracking-widest mb-2">
                    Subject Domain
                  </p>
                  <p className="text-lg font-bold text-text font-heading">
                    {selectedRequest.domain}
                  </p>
                  <p className="text-sm text-brand font-bold mt-0.5">
                    {selectedRequest.technology || "Core Fundamentals"}
                  </p>
                </div>
                <div>
                  <p className="text-[10px] font-bold text-text-muted uppercase tracking-widest mb-2">
                    Industrial Depth
                  </p>
                  <Badge
                    variant="primary"
                    size="lg"
                    className="font-mono uppercase px-4"
                  >
                    {selectedRequest.level || "Baseline"}
                  </Badge>
                </div>
              </div>

              <div className="bg-surface-muted/30 rounded-2xl p-6 border border-border/50">
                <p className="text-[10px] font-bold text-text-muted uppercase tracking-widest mb-3">
                  Narrative Notes
                </p>
                <p className="text-sm text-text-muted leading-relaxed italic">
                  "
                  {selectedRequest.notes ||
                    "No tactical notes provided by the candidate."}
                  "
                </p>
              </div>

              <div className="space-y-4">
                <p className="text-[10px] font-bold text-text-muted uppercase tracking-widest">
                  Request Lifecycle
                </p>
                <div className="space-y-3 relative before:absolute before:left-[7px] before:top-2 before:bottom-2 before:w-[2px] before:bg-border/50">
                  {selectedRequest.requestHistory?.map((entry, idx) => (
                    <div key={idx} className="relative pl-6">
                      <div className="absolute left-0 top-1.5 w-[16px] h-[16px] rounded-full bg-white border-2 border-brand z-10" />
                      <div className="flex items-center justify-between gap-4">
                        <p className="text-xs font-bold text-text uppercase tracking-tight">
                          {entry.action.replace(/_/g, " ")}
                        </p>
                        <span className="text-[10px] font-mono font-bold text-text-dim">
                          {new Date(entry.timestamp).toLocaleString()}
                        </span>
                      </div>
                      <p className="text-[11px] text-text-muted mt-0.5 leading-relaxed">
                        {entry.details}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 pt-4 border-t border-border sticky bottom-0 bg-white pb-2">
                {selectedRequest.status === "pending" && (
                  <>
                    <Button
                      className="flex-1 h-12"
                      onClick={() => handleAccept(selectedRequest._id)}
                      loading={loading}
                    >
                      Approve Request
                    </Button>
                    <Button
                      variant="secondary"
                      className="flex-1 h-12 border-none bg-danger-light text-danger hover:bg-danger/10"
                      onClick={() => handleDecline(selectedRequest._id)}
                      loading={loading}
                    >
                      Decline Request
                    </Button>
                  </>
                )}
                {(selectedRequest.status === "accepted" ||
                  selectedRequest.status === "scheduled" ||
                  selectedRequest.status === "in-progress") && (
                  <>
                    <Button
                      className="flex-1 h-12"
                      icon={Video}
                      disabled={!isJoinable(selectedRequest)}
                      onClick={async () => {
                        await startInterview(selectedRequest._id);
                        navigate(`/interview/${selectedRequest._id}`);
                      }}
                    >
                      {isJoinable(selectedRequest)
                        ? "Join Video Call"
                        : "Wait for Scheduled Time"}
                    </Button>
                    <Button
                      variant="secondary"
                      className="flex-1 h-12"
                      icon={Calendar}
                      onClick={() => setSchedulingRequest(selectedRequest)}
                    >
                      {selectedRequest.status === "scheduled"
                        ? "Reschedule"
                        : "Schedule Timing"}
                    </Button>
                  </>
                )}
                {(selectedRequest.status === "scheduled" ||
                  selectedRequest.status === "in-progress") && (
                  <Button
                    variant="secondary"
                    className="flex-1 h-12"
                    icon={CheckCircle2}
                    onClick={() => setCompletingRequest(selectedRequest)}
                  >
                    Submit Feedback
                  </Button>
                )}
              </div>
            </div>
          </Card>
        </div>
      )}

      {/* Scheduling Modal */}
      {schedulingRequest && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-text/80 backdrop-blur-sm animate-in fade-in duration-300">
          <Card className="w-full max-w-lg border-none shadow-2xl overflow-hidden bg-white">
            <CardHeader border={true} className="p-8">
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-xl">Configure Session</CardTitle>
                  <CardDescription>
                    Select verification ritual timing
                  </CardDescription>
                </div>
                <button
                  onClick={() => setSchedulingRequest(null)}
                  className="p-2 hover:bg-surface-muted rounded-xl transition-colors"
                >
                  <X className="w-5 h-5 text-text-dim" />
                </button>
              </div>
            </CardHeader>
            <div className="p-8 space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <Input
                  label="Date"
                  type="date"
                  value={scheduleData.date}
                  onChange={(e) =>
                    setScheduleData({ ...scheduleData, date: e.target.value })
                  }
                />
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-bold text-text-muted uppercase tracking-widest">
                    Preferred Slot
                  </label>
                  <select
                    className="h-12 bg-white border border-border rounded-xl px-4 text-sm font-semibold outline-none focus:border-brand ring-offset-2 focus:ring-2 focus:ring-brand/10 transition-all"
                    value={scheduleData.time}
                    onChange={(e) =>
                      setScheduleData({ ...scheduleData, time: e.target.value })
                    }
                  >
                    <option value="">Select Time</option>
                    {[
                      "09:00 AM",
                      "10:30 AM",
                      "12:00 PM",
                      "02:30 PM",
                      "04:00 PM",
                      "05:30 PM",
                      "07:00 PM",
                    ].map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-text-muted uppercase tracking-widest">
                  Protocols / Agenda
                </label>
                <textarea
                  className="w-full min-h-[100px] p-4 bg-white border border-border rounded-xl text-sm font-semibold outline-none focus:border-brand ring-offset-2 focus:ring-2 focus:ring-brand/10 transition-all"
                  placeholder="Add specific instructions for the candidate..."
                  value={scheduleData.notes}
                  onChange={(e) =>
                    setScheduleData({ ...scheduleData, notes: e.target.value })
                  }
                />
              </div>
              <div className="flex gap-4 pt-4">
                <Button
                  className="flex-1 h-12"
                  onClick={async () => {
                    const res = await scheduleInterview(
                      schedulingRequest._id,
                      scheduleData,
                    );
                    if (res.success) {
                      setToast({
                        type: "success",
                        message: "Session locked and synchronized.",
                      });
                      setSchedulingRequest(null);
                    } else {
                      setToast({ type: "error", message: res.error });
                    }
                  }}
                >
                  Lock Session
                </Button>
                <Button
                  variant="secondary"
                  className="flex-1 h-12"
                  onClick={() => setSchedulingRequest(null)}
                >
                  Abort
                </Button>
              </div>
            </div>
          </Card>
        </div>
      )}

      {/* Completion / Evaluation Modal */}
      {completingRequest && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-text/80 backdrop-blur-sm animate-in fade-in duration-300">
          <Card className="w-full max-w-xl border-none shadow-2xl overflow-hidden bg-white">
            <CardHeader border={true} className="p-8">
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-xl">Final Evaluation</CardTitle>
                  <CardDescription>
                    Assign industrial credentials to{" "}
                    {completingRequest.studentProfile?.name}
                  </CardDescription>
                </div>
                <button
                  onClick={() => setCompletingRequest(null)}
                  className="p-2 hover:bg-surface-muted rounded-xl transition-colors"
                >
                  <X className="w-5 h-5 text-text-dim" />
                </button>
              </div>
            </CardHeader>
            <div className="p-8 space-y-6 max-h-[70vh] overflow-y-auto custom-scrollbar">
              <div className="flex items-center justify-between p-4 bg-brand/5 border border-brand/10 rounded-2xl">
                <div className="flex items-center gap-3">
                  <Award className="w-5 h-5 text-brand" />
                  <span className="text-sm font-bold text-text">
                    Certification Result
                  </span>
                </div>
                <div className="flex gap-2 p-1 bg-white border border-border rounded-xl">
                  <button
                    className={clsx(
                      "px-4 py-1.5 rounded-lg text-xs font-bold transition-all",
                      completingRequest.passed
                        ? "bg-success text-white shadow-lg shadow-success/20"
                        : "text-text-muted hover:bg-surface-muted",
                    )}
                    onClick={() =>
                      setCompletingRequest({
                        ...completingRequest,
                        passed: true,
                      })
                    }
                  >
                    PASS
                  </button>
                  <button
                    className={clsx(
                      "px-4 py-1.5 rounded-lg text-xs font-bold transition-all",
                      completingRequest.passed === false
                        ? "bg-danger text-white shadow-lg shadow-danger/20"
                        : "text-text-muted hover:bg-surface-muted",
                    )}
                    onClick={() =>
                      setCompletingRequest({
                        ...completingRequest,
                        passed: false,
                      })
                    }
                  >
                    FAIL
                  </button>
                </div>
              </div>

              {/* Score Threshold Info */}
              <div className="p-4 bg-brand/5 border border-brand/10 rounded-2xl">
                <div className="flex items-start gap-3">
                  <Info className="w-5 h-5 text-brand shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-bold text-text">
                      Automatic Badge Assignment
                    </p>
                    <p className="text-xs text-text-muted mt-1">
                      Students who score{" "}
                      <span className="font-bold text-brand">75 or above</span>{" "}
                      will automatically receive a domain-specific verification
                      badge. The badge level is determined by the score:
                    </p>
                    <div className="flex flex-wrap gap-2 mt-2">
                      <Badge variant="neutral" size="xs" className="bg-white">
                        75-84: Intermediate
                      </Badge>
                      <Badge variant="neutral" size="xs" className="bg-white">
                        85-94: Advanced
                      </Badge>
                      <Badge variant="neutral" size="xs" className="bg-white">
                        95-100: Expert
                      </Badge>
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Input
                    label="Industrial Score (0-100)"
                    type="number"
                    min="0"
                    max="100"
                    value={completingRequest.score || ""}
                    onChange={(e) =>
                      setCompletingRequest({
                        ...completingRequest,
                        score: parseInt(e.target.value) || 0,
                      })
                    }
                  />
                  {/* Real-time badge preview */}
                  {completingRequest.score >= 75 && (
                    <div className="p-3 bg-success-light border border-success/20 rounded-xl animate-in fade-in slide-in-from-top-2 duration-300">
                      <div className="flex items-center gap-2">
                        <Award className="w-4 h-4 text-success" />
                        <span className="text-xs font-bold text-success">
                          Badge will be awarded!
                        </span>
                      </div>
                      <p className="text-[10px] text-success/80 mt-1">
                        Score {completingRequest.score} qualifies for{" "}
                        <span className="font-bold">
                          {getBadgeForDomain(completingRequest.domain)}
                        </span>{" "}
                        ({getLevelForScore(completingRequest.score)})
                      </p>
                    </div>
                  )}
                  {completingRequest.score > 0 &&
                    completingRequest.score < 75 && (
                      <div className="p-3 bg-warning-light border border-warning/20 rounded-xl animate-in fade-in slide-in-from-top-2 duration-300">
                        <div className="flex items-center gap-2">
                          <AlertCircle className="w-4 h-4 text-warning" />
                          <span className="text-xs font-bold text-warning">
                            Score below threshold
                          </span>
                        </div>
                        <p className="text-[10px] text-warning/80 mt-1">
                          Need {75 - completingRequest.score} more points for
                          badge qualification
                        </p>
                      </div>
                    )}
                </div>
                <Select
                  label="Proficiency Band"
                  value={completingRequest.level || "intermediate"}
                  onChange={(e) =>
                    setCompletingRequest({
                      ...completingRequest,
                      level: e.target.value,
                    })
                  }
                >
                  <option value="beginner">Beginner</option>
                  <option value="intermediate">Intermediate</option>
                  <option value="advanced">Advanced</option>
                  <option value="expert">Expert</option>
                </Select>
              </div>

              <div className="p-6 bg-surface-muted/30 rounded-2xl border border-border/50 space-y-6">
                <p className="text-[10px] font-bold text-text-muted uppercase tracking-widest">
                  Performance Metrics (1-5)
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {[
                    {
                      id: "technical",
                      label: "Technical Proficiency",
                      icon: Zap,
                    },
                    {
                      id: "communication",
                      label: "Verbal Communication",
                      icon: MessageSquare,
                    },
                    {
                      id: "problemSolving",
                      label: "Problem Solving",
                      icon: Brain,
                    },
                    {
                      id: "readiness",
                      label: "Industry Readiness",
                      icon: Briefcase,
                    },
                  ].map((metric) => (
                    <div key={metric.id} className="space-y-3">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <metric.icon className="w-3.5 h-3.5 text-brand" />
                          <span className="text-xs font-bold text-text">
                            {metric.label}
                          </span>
                        </div>
                        <span className="text-xs font-bold text-brand">
                          {completingRequest.metrics?.[metric.id] || 0}
                        </span>
                      </div>
                      <div className="flex gap-1.5">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <button
                            key={star}
                            onClick={() =>
                              setCompletingRequest({
                                ...completingRequest,
                                metrics: {
                                  ...(completingRequest.metrics || {
                                    technical: 0,
                                    communication: 0,
                                    problemSolving: 0,
                                    readiness: 0,
                                  }),
                                  [metric.id]: star,
                                },
                              })
                            }
                            className={clsx(
                              "flex-1 h-8 rounded-lg transition-all flex items-center justify-center",
                              (completingRequest.metrics?.[metric.id] || 0) >=
                                star
                                ? "bg-brand text-white shadow-md shadow-brand/10"
                                : "bg-white border border-border text-text-dim hover:border-brand/30",
                            )}
                          >
                            <Star
                              className={clsx(
                                "w-3.5 h-3.5",
                                (completingRequest.metrics?.[metric.id] || 0) >=
                                  star
                                  ? "fill-current"
                                  : "",
                              )}
                            />
                          </button>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Automatic Badge Preview Section */}
              <div className="p-6 bg-surface-muted/30 rounded-2xl border border-border/50 space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Award className="w-4 h-4 text-brand" />
                    <p className="text-xs font-bold text-text-muted uppercase tracking-widest">
                      Automatic Badge Preview
                    </p>
                  </div>
                  <span className="text-[10px] text-text-dim">
                    Based on score & domain
                  </span>
                </div>

                {completingRequest.score >= 75 &&
                completingRequest.passed !== false ? (
                  <div className="p-4 bg-success-light border border-success/20 rounded-xl">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-success/20 flex items-center justify-center">
                        <Award className="w-5 h-5 text-success" />
                      </div>
                      <div>
                        <p className="text-sm font-bold text-text">
                          {getBadgeForDomain(completingRequest.domain)}
                        </p>
                        <p className="text-xs text-success font-semibold">
                          Level: {getLevelForScore(completingRequest.score)} •
                          Auto-assigned on completion
                        </p>
                      </div>
                    </div>
                    <p className="text-[10px] text-text-muted mt-3">
                      This badge will be automatically awarded to{" "}
                      {completingRequest.studentProfile?.name?.split(" ")[0]}{" "}
                      upon completing the evaluation.
                    </p>
                  </div>
                ) : (
                  <div className="p-4 bg-surface-muted/50 border border-border/30 rounded-xl text-center">
                    <Award className="w-6 h-6 text-text-dim mx-auto mb-2 opacity-30" />
                    <p className="text-xs text-text-muted">
                      {completingRequest.score > 0 &&
                      completingRequest.score < 75
                        ? `Score needs to be 75+ for badge qualification (currently ${completingRequest.score})`
                        : "Score 75+ to see badge preview"}
                    </p>
                  </div>
                )}
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-text-muted uppercase tracking-widest">
                  Interviewer Narrative
                </label>
                <textarea
                  className="w-full min-h-[120px] p-4 bg-white border border-border rounded-2xl text-sm font-semibold outline-none focus:border-brand ring-offset-2 focus:ring-2 focus:ring-brand/10 transition-all"
                  placeholder="Describe the candidate's core strengths and areas for tactical improvement..."
                  value={completingRequest.feedback || ""}
                  onChange={(e) =>
                    setCompletingRequest({
                      ...completingRequest,
                      feedback: e.target.value,
                    })
                  }
                />
              </div>

              <div className="flex flex-col sm:flex-row gap-4 pt-4 sticky bottom-0 bg-white pb-2">
                <Button
                  className="flex-1 h-12 shadow-xl shadow-brand/10"
                  disabled={completingRequest.passed === undefined}
                  onClick={async () => {
                    const res = await completeInterview(completingRequest._id, {
                      passed: completingRequest.passed,
                      score: completingRequest.score,
                      level: completingRequest.level || "intermediate",
                      feedback: completingRequest.feedback,
                      badges: completingRequest.selectedBadges || [],
                      metrics: completingRequest.metrics || {
                        technical: 0,
                        communication: 0,
                        problemSolving: 0,
                        readiness: 0,
                      },
                      strengths: [],
                      areasToImprove: [],
                    });
                    if (res.success) {
                      setToast({
                        type: "success",
                        message:
                          "Evaluation synchronized. Industrial credentials issued.",
                      });
                      setCompletingRequest(null);
                      setSelectedRequest(null);
                      fetchDashboardStats();
                      fetchAssignedRequests();
                    } else {
                      setToast({ type: "error", message: res.error });
                    }
                  }}
                >
                  Lock Evaluation
                </Button>
                <Button
                  variant="secondary"
                  className="flex-1 h-12"
                  onClick={() => setCompletingRequest(null)}
                >
                  Abort
                </Button>
              </div>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
}

function getGreeting() {
  const h = new Date().getHours();
  if (h < 12) return "Good Morning";
  if (h < 17) return "Good Afternoon";
  return "Good Evening";
}
