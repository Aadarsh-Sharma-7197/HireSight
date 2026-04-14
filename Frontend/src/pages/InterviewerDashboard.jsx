import { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useInterviewerVerification } from "../hooks/useSkillVerification";
import { useAuth } from "../context/AuthContext";
import Button from "../components/ui/Button";
import {
  Inbox,
  CheckCircle,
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
} from "lucide-react";

/* ═══════════════════════════════════════════════
   CONSTANTS
   ═══════════════════════════════════════════════ */

const STATUS_CONFIG = {
  pending: {
    label: "Pending",
    icon: Clock,
    color: "bg-amber-50 text-amber-600 border-amber-200",
    dot: "bg-amber-500",
  },
  accepted: {
    label: "Accepted",
    icon: CheckCircle,
    color: "bg-blue-50 text-blue-600 border-blue-200",
    dot: "bg-blue-500",
  },
  scheduled: {
    label: "Scheduled",
    icon: Calendar,
    color: "bg-purple-50 text-purple-600 border-purple-200",
    dot: "bg-purple-500",
  },
  "in-progress": {
    label: "In Progress",
    icon: Video,
    color: "bg-orange-50 text-orange-600 border-orange-200",
    dot: "bg-orange-500",
  },
  completed: {
    label: "Completed",
    icon: Award,
    color: "bg-emerald-50 text-emerald-600 border-emerald-200",
    dot: "bg-emerald-500",
  },
  declined: {
    label: "Declined",
    icon: X,
    color: "bg-red-50 text-red-600 border-red-200",
    dot: "bg-red-500",
  },
};

const BADGE_LEVELS = ["beginner", "intermediate", "advanced", "expert"];

const SIDEBAR_ITEMS = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { id: "all", label: "Requests", icon: Inbox },
  { id: "scheduled", label: "Schedule", icon: Calendar },
  { id: "completed", label: "Completed", icon: Award },
  { id: "reports", label: "Reports", icon: FileText },
];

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

function getGreeting() {
  const h = new Date().getHours();
  if (h < 12) return "Good Morning";
  if (h < 17) return "Good Afternoon";
  return "Good Evening";
}

/* ═══════════════════════════════════════════════
   STATUS BADGE
   ═══════════════════════════════════════════════ */

function StatusBadge({ status }) {
  const config = STATUS_CONFIG[status] || STATUS_CONFIG.pending;
  const Icon = config.icon;
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium border ${config.color}`}
    >
      <span className={`w-1.5 h-1.5 rounded-full ${config.dot}`} />
      <Icon className="w-3.5 h-3.5" />
      {config.label}
    </span>
  );
}

/* ═══════════════════════════════════════════════
   STAT CARD (Redesigned — matches reference)
   ═══════════════════════════════════════════════ */

function StatCard({
  title,
  value,
  icon: Icon,
  trend,
  trendUp = true,
  color = "accent",
}) {
  const colors = {
    accent: { iconBg: "bg-accent/15", iconText: "text-accent" },
    amber: { iconBg: "bg-amber-100", iconText: "text-amber-600" },
    purple: { iconBg: "bg-purple-100", iconText: "text-purple-600" },
    orange: { iconBg: "bg-orange-100", iconText: "text-orange-600" },
    emerald: { iconBg: "bg-emerald-100", iconText: "text-emerald-600" },
    blue: { iconBg: "bg-blue-100", iconText: "text-blue-600" },
  };
  const c = colors[color] || colors.accent;

  return (
    <div className="bg-surface rounded-2xl border border-border p-5 flex items-center gap-4 hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300 group">
      <div
        className={`w-12 h-12 rounded-xl ${c.iconBg} ${c.iconText} flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-110`}
      >
        <Icon className="w-6 h-6" />
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-xs text-text-lighter font-medium uppercase tracking-wider truncate">
          {title}
        </p>
        <div className="flex items-baseline gap-2 mt-0.5">
          <p className="text-2xl font-bold text-text font-display">{value}</p>
          {trend && (
            <span
              className={`text-[11px] font-semibold flex items-center gap-0.5 ${trendUp ? "text-emerald-600" : "text-red-500"}`}
            >
              {trendUp ? "↗" : "↘"} {trend}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════
   PERFORMANCE CHART (SVG Area Chart)
   ═══════════════════════════════════════════════ */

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
  const P = { t: 15, r: 20, b: 28, l: 40 };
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

  const gridSteps = [0, 0.25, 0.5, 0.75, 1];

  return (
    <div className="bg-surface rounded-2xl border border-border p-6">
      <div className="flex items-center justify-between mb-5">
        <h3 className="font-semibold text-text font-display text-base">
          Performance Analytics
        </h3>
        <div className="flex items-center gap-5">
          <div className="flex items-center gap-1.5 text-xs text-text-light">
            <span className="w-3 h-[3px] bg-accent rounded-full" />
            Requests
          </div>
          <div className="flex items-center gap-1.5 text-xs text-text-light">
            <span className="w-3 h-[3px] bg-emerald-500 rounded-full" />
            Completed
          </div>
          <span className="text-xs text-text-lighter border border-border rounded-lg px-3 py-1 font-medium">
            This Month ▾
          </span>
        </div>
      </div>

      <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto">
        <defs>
          <linearGradient id="grad-request" x1="0" y1="0" x2="0" y2="1">
            <stop
              offset="0%"
              stopColor="var(--color-accent)"
              stopOpacity="0.18"
            />
            <stop
              offset="100%"
              stopColor="var(--color-accent)"
              stopOpacity="0"
            />
          </linearGradient>
          <linearGradient id="grad-completed" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#10b981" stopOpacity="0.12" />
            <stop offset="100%" stopColor="#10b981" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Grid lines */}
        {gridSteps.map((f, i) => {
          const y = P.t + ph * (1 - f);
          return (
            <g key={i}>
              <line
                x1={P.l}
                y1={y}
                x2={W - P.r}
                y2={y}
                stroke="var(--color-border)"
                strokeDasharray="3,3"
              />
              <text
                x={P.l - 6}
                y={y + 3.5}
                textAnchor="end"
                fontSize="9"
                fill="var(--color-text-lighter)"
                fontFamily="var(--font-mono)"
              >
                {Math.round(maxVal * f)}
              </text>
            </g>
          );
        })}

        {/* Areas */}
        <path d={makeArea(points)} fill="url(#grad-request)" />
        <path d={makeArea(compPoints)} fill="url(#grad-completed)" />

        {/* Lines */}
        <path
          d={makePath(points)}
          fill="none"
          stroke="var(--color-accent)"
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
          opacity="0.75"
        />

        {/* Dots on request line */}
        {points.map((p, i) => (
          <g key={i}>
            <circle
              cx={p.x}
              cy={p.y}
              r="4"
              fill="white"
              stroke="var(--color-accent)"
              strokeWidth="2"
            />
            {/* Tooltip box for latest month */}
            {i === points.length - 1 && monthlyData[i].total > 0 && (
              <g>
                <rect
                  x={p.x - 40}
                  y={p.y - 30}
                  width="80"
                  height="22"
                  rx="6"
                  fill="var(--color-text)"
                  opacity="0.9"
                />
                <text
                  x={p.x}
                  y={p.y - 15}
                  textAnchor="middle"
                  fontSize="10"
                  fill="white"
                  fontFamily="var(--font-mono)"
                  fontWeight="600"
                >
                  {monthlyData[i].total} interviews
                </text>
              </g>
            )}
          </g>
        ))}

        {/* X-axis labels */}
        {monthlyData.map((d, i) => (
          <text
            key={i}
            x={P.l + (i / (monthlyData.length - 1)) * pw}
            y={H - 6}
            textAnchor="middle"
            fontSize="10"
            fill="var(--color-text-lighter)"
            fontFamily="var(--font-body)"
          >
            {d.label}
          </text>
        ))}
      </svg>
    </div>
  );
}

/* ═══════════════════════════════════════════════
   ACTIVITY FEED ("Important News")
   ═══════════════════════════════════════════════ */

function ActivityFeed({ requests }) {
  const scheduled = requests
    .filter((r) => r.status === "scheduled" && r.scheduledDate)
    .sort((a, b) => new Date(a.scheduledDate) - new Date(b.scheduledDate))
    .slice(0, 3);

  const recent = requests
    .filter((r) => r.status === "pending")
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .slice(0, 2);

  const items = [
    ...scheduled.map((r) => ({
      avatar: r.studentProfile?.name?.charAt(0)?.toUpperCase() || "?",
      title: `Interview with ${r.studentProfile?.name || "Student"}`,
      desc: r.domain,
      time:
        new Date(r.scheduledDate).toLocaleDateString(undefined, {
          month: "short",
          day: "numeric",
        }) + (r.scheduledTime ? ` · ${r.scheduledTime}` : ""),
      colorBg: "bg-purple-100",
      colorText: "text-purple-700",
    })),
    ...recent.map((r) => ({
      avatar: r.studentProfile?.name?.charAt(0)?.toUpperCase() || "?",
      title: `New request from ${r.studentProfile?.name || "Student"}`,
      desc: r.domain,
      time: formatTimeAgo(r.createdAt),
      colorBg: "bg-amber-100",
      colorText: "text-amber-700",
    })),
  ];

  return (
    <div className="bg-surface rounded-2xl border border-border p-6 h-full">
      <div className="flex items-center justify-between mb-5">
        <h3 className="font-semibold text-text font-display text-base">
          Upcoming Interviews
        </h3>
        <button className="p-1 rounded-md hover:bg-surface-raised text-text-lighter hover:text-text transition-colors">
          <MoreVertical className="w-4 h-4" />
        </button>
      </div>

      <div className="space-y-5">
        {items.length > 0 ? (
          items.map((item, i) => (
            <div key={i} className="flex items-start gap-3 group">
              <div
                className={`w-10 h-10 rounded-full ${item.colorBg} ${item.colorText} flex items-center justify-center shrink-0 font-bold text-sm`}
              >
                {item.avatar}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-text truncate leading-snug">
                  {item.title}
                </p>
                <p className="text-xs text-text-light truncate">{item.desc}</p>
              </div>
              <div className="flex items-center gap-1 text-[11px] text-text-lighter shrink-0 whitespace-nowrap mt-0.5">
                <Clock3 className="w-3 h-3" />
                {item.time}
              </div>
            </div>
          ))
        ) : (
          <div className="text-center py-10">
            <div className="w-14 h-14 rounded-full bg-surface-raised flex items-center justify-center mx-auto mb-3">
              <Calendar className="w-7 h-7 text-text-lighter" />
            </div>
            <p className="text-sm text-text-light font-medium">
              No upcoming interviews
            </p>
            <p className="text-xs text-text-lighter mt-1">
              Accept requests to get started
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════
   REQUEST TABLE ROW
   ═══════════════════════════════════════════════ */

function RequestTableRow({ request, onClick }) {
  const navigate = useNavigate();
  const canJoin =
    request.status === "scheduled" || request.status === "in-progress";

  return (
    <tr
      className="hover:bg-surface-raised/50 transition-colors cursor-pointer border-b border-border last:border-b-0"
      onClick={onClick}
    >
      <td className="px-6 py-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center">
            <span className="text-sm font-bold text-accent">
              {request.studentProfile?.name?.charAt(0).toUpperCase() || "?"}
            </span>
          </div>
          <div>
            <p className="font-semibold text-text text-sm">
              {request.studentProfile?.name || "Unknown"}
            </p>
            <p className="text-xs text-text-light">
              {request.studentProfile?.email || "No email"}
            </p>
          </div>
        </div>
      </td>
      <td className="px-6 py-4">
        <span className="text-sm text-text font-medium">{request.domain}</span>
        {request.technology && (
          <p className="text-xs text-text-light mt-0.5">{request.technology}</p>
        )}
      </td>
      <td className="px-6 py-4">
        <StatusBadge status={request.status} />
      </td>
      <td className="px-6 py-4">
        {request.scheduledDate ? (
          <div className="text-sm text-text">
            <p>{new Date(request.scheduledDate).toLocaleDateString()}</p>
            <p className="text-xs text-text-light">{request.scheduledTime}</p>
          </div>
        ) : request.preferredDate ? (
          <div className="text-sm text-text">
            <p>{new Date(request.preferredDate).toLocaleDateString()}</p>
            <p className="text-xs text-text-light">Preferred</p>
          </div>
        ) : (
          <span className="text-sm text-text-light">—</span>
        )}
      </td>
      <td className="px-6 py-4">
        <div className="flex items-center gap-2 justify-end">
          {canJoin && (
            <Button
              size="sm"
              variant="primary"
              icon={Video}
              onClick={(e) => {
                e.stopPropagation();
                navigate(`/interview/${request._id}`);
              }}
            >
              Join
            </Button>
          )}
          <button
            className="p-2 hover:bg-surface-raised rounded-lg text-text-light hover:text-text transition-colors"
            onClick={(e) => {
              e.stopPropagation();
              onClick();
            }}
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </td>
    </tr>
  );
}

/* ═══════════════════════════════════════════════
   STUDENT PROFILE SECTION (for modal)
   ═══════════════════════════════════════════════ */

function StudentProfileSection({ profile }) {
  const [expanded, setExpanded] = useState(false);
  return (
    <div className="bg-surface-raised rounded-xl overflow-hidden">
      <button
        onClick={() => setExpanded(!expanded)}
        className="w-full p-4 flex items-center justify-between hover:bg-surface-secondary transition-colors"
      >
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center">
            <span className="text-lg font-bold text-accent">
              {profile.name.charAt(0).toUpperCase()}
            </span>
          </div>
          <div className="text-left">
            <h4 className="font-semibold text-text font-display">
              {profile.name}
            </h4>
            <p className="text-sm text-text-light">{profile.email}</p>
          </div>
        </div>
        {expanded ? (
          <ChevronUp className="w-5 h-5 text-text-light" />
        ) : (
          <ChevronDown className="w-5 h-5 text-text-light" />
        )}
      </button>
      {expanded && (
        <div className="px-4 pb-4 pt-2 border-t border-border">
          <div className="grid grid-cols-2 gap-4 text-sm">
            {profile.college && (
              <div>
                <p className="text-text-light text-xs uppercase tracking-wider mb-1">
                  College
                </p>
                <p className="text-text font-medium">{profile.college}</p>
              </div>
            )}
            {profile.branch && (
              <div>
                <p className="text-text-light text-xs uppercase tracking-wider mb-1">
                  Branch
                </p>
                <p className="text-text font-medium">{profile.branch}</p>
              </div>
            )}
            {profile.year && (
              <div>
                <p className="text-text-light text-xs uppercase tracking-wider mb-1">
                  Year
                </p>
                <p className="text-text font-medium">{profile.year}</p>
              </div>
            )}
            {profile.phone && (
              <div>
                <p className="text-text-light text-xs uppercase tracking-wider mb-1">
                  Phone
                </p>
                <p className="text-text font-medium">{profile.phone}</p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

/* ═══════════════════════════════════════════════
   BADGE ASSIGNMENT FORM
   ═══════════════════════════════════════════════ */

function BadgeAssignmentForm({ onSubmit, onCancel }) {
  const [badges, setBadges] = useState([{ name: "", level: "beginner" }]);
  const [feedback, setFeedback] = useState("");
  const [score, setScore] = useState("");
  const [passed, setPassed] = useState(true);

  const addBadge = () =>
    setBadges([...badges, { name: "", level: "beginner" }]);
  const removeBadge = (index) =>
    setBadges(badges.filter((_, i) => i !== index));
  const updateBadge = (index, field, value) => {
    const updated = [...badges];
    updated[index][field] = value;
    setBadges(updated);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validBadges = badges.filter((b) => b.name.trim() !== "");
    onSubmit({
      passed,
      score: score ? parseInt(score) : null,
      feedback,
      badges: validBadges.map((b) => ({ name: b.name, level: b.level })),
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="flex gap-2">
        <button
          type="button"
          onClick={() => setPassed(true)}
          className={`flex-1 py-2 px-4 rounded-lg text-sm font-medium transition-colors ${
            passed
              ? "bg-emerald-500 text-white"
              : "bg-surface-raised text-text-light border border-border"
          }`}
        >
          <CheckSquare className="w-4 h-4 inline mr-2" />
          Passed
        </button>
        <button
          type="button"
          onClick={() => setPassed(false)}
          className={`flex-1 py-2 px-4 rounded-lg text-sm font-medium transition-colors ${
            !passed
              ? "bg-red-500 text-white"
              : "bg-surface-raised text-text-light border border-border"
          }`}
        >
          <XSquare className="w-4 h-4 inline mr-2" />
          Not Passed
        </button>
      </div>

      {passed && (
        <>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <label className="text-sm font-medium text-text">
                Assign Badges
              </label>
              <button
                type="button"
                onClick={addBadge}
                className="text-sm text-accent hover:text-accent-hover flex items-center gap-1"
              >
                <Plus className="w-4 h-4" />
                Add Badge
              </button>
            </div>
            {badges.map((badge, index) => (
              <div key={index} className="flex gap-2">
                <input
                  type="text"
                  placeholder="Badge name (e.g., React Expert)"
                  value={badge.name}
                  onChange={(e) => updateBadge(index, "name", e.target.value)}
                  className="flex-1 bg-surface border border-border rounded-lg px-3 py-2 text-sm text-text outline-none focus:border-accent"
                />
                <select
                  value={badge.level}
                  onChange={(e) => updateBadge(index, "level", e.target.value)}
                  className="bg-surface border border-border rounded-lg px-3 py-2 text-sm text-text outline-none focus:border-accent"
                >
                  {BADGE_LEVELS.map((level) => (
                    <option key={level} value={level}>
                      {level.charAt(0).toUpperCase() + level.slice(1)}
                    </option>
                  ))}
                </select>
                {badges.length > 1 && (
                  <button
                    type="button"
                    onClick={() => removeBadge(index)}
                    className="p-2 text-error hover:bg-error/10 rounded-lg"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                )}
              </div>
            ))}
          </div>
          <div>
            <label className="block text-sm font-medium text-text mb-2">
              Score (Optional)
            </label>
            <input
              type="number"
              min="0"
              max="100"
              placeholder="0-100"
              value={score}
              onChange={(e) => setScore(e.target.value)}
              className="w-full bg-surface border border-border rounded-lg px-4 py-2 text-text outline-none focus:border-accent"
            />
          </div>
        </>
      )}

      <div>
        <label className="block text-sm font-medium text-text mb-2">
          Feedback
        </label>
        <textarea
          value={feedback}
          onChange={(e) => setFeedback(e.target.value)}
          placeholder="Provide constructive feedback to the student..."
          rows={3}
          className="w-full bg-surface border border-border rounded-lg px-4 py-2 text-text outline-none focus:border-accent resize-none"
        />
      </div>

      <div className="flex gap-3 pt-2">
        <Button
          type="button"
          onClick={onCancel}
          variant="secondary"
          className="flex-1"
        >
          Cancel
        </Button>
        <Button type="submit" variant="primary" className="flex-1">
          Complete Interview
        </Button>
      </div>
    </form>
  );
}

/* ═══════════════════════════════════════════════
   REQUEST DETAIL MODAL
   ═══════════════════════════════════════════════ */

function RequestDetailModal({
  request,
  onClose,
  onAccept,
  onDecline,
  onSchedule,
  onStart,
  onComplete,
  navigate,
}) {
  const [scheduleDate, setScheduleDate] = useState("");
  const [scheduleTime, setScheduleTime] = useState("");
  const canJoin =
    request.status === "scheduled" || request.status === "in-progress";

  const handleScheduleSubmit = (e) => {
    e.preventDefault();
    onSchedule(request._id, { date: scheduleDate, time: scheduleTime });
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-surface rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div className="px-6 py-4 border-b border-border flex items-center justify-between bg-surface-raised">
          <div className="flex items-center gap-3">
            <StatusBadge status={request.status} />
            <span className="text-text-light text-sm">
              Request #{request._id.slice(-6)}
            </span>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-surface-secondary rounded-lg transition-colors"
          >
            <X className="w-5 h-5 text-text-light" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto max-h-[calc(90vh-80px)]">
          <div className="mb-6">
            <StudentProfileSection profile={request.studentProfile} />
          </div>

          <div className="space-y-4 mb-6">
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-surface-raised rounded-xl p-4">
                <p className="text-xs text-text-light uppercase tracking-wider mb-1">
                  Domain
                </p>
                <p className="font-semibold text-text">{request.domain}</p>
              </div>
              <div className="bg-surface-raised rounded-xl p-4">
                <p className="text-xs text-text-light uppercase tracking-wider mb-1">
                  Submitted
                </p>
                <p className="font-semibold text-text">
                  {new Date(request.createdAt).toLocaleDateString()}
                </p>
              </div>
            </div>

            {request.technology && (
              <div className="bg-surface-raised rounded-xl p-4">
                <p className="text-xs text-text-light uppercase tracking-wider mb-1">
                  Technologies
                </p>
                <p className="text-text">{request.technology}</p>
              </div>
            )}

            {(request.preferredDate || request.preferredTime) && (
              <div className="bg-amber-50 border border-amber-200 rounded-xl p-4">
                <p className="text-sm font-medium text-amber-700 mb-2 flex items-center gap-2">
                  <Star className="w-4 h-4" />
                  Student&apos;s Preferred Schedule
                </p>
                <div className="text-sm text-amber-600 space-y-1">
                  {request.preferredDate && (
                    <p>
                      <span className="font-medium">Date:</span>{" "}
                      {new Date(request.preferredDate).toLocaleDateString(
                        undefined,
                        {
                          weekday: "long",
                          year: "numeric",
                          month: "long",
                          day: "numeric",
                        },
                      )}
                    </p>
                  )}
                  {request.preferredTime && (
                    <p>
                      <span className="font-medium">Time:</span>{" "}
                      {request.preferredTime}
                    </p>
                  )}
                </div>
              </div>
            )}

            {request.notes && (
              <div className="bg-surface-raised rounded-xl p-4">
                <p className="text-xs text-text-light uppercase tracking-wider mb-2 flex items-center gap-2">
                  <MessageSquare className="w-4 h-4" />
                  Student Notes
                </p>
                <p className="text-sm text-text">{request.notes}</p>
              </div>
            )}

            {request.scheduledDate && (
              <div className="bg-purple-50 border border-purple-200 rounded-xl p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-purple-700 mb-1 flex items-center gap-2">
                      <Calendar className="w-4 h-4" />
                      Interview Scheduled
                    </p>
                    <p className="text-text font-display text-lg">
                      {new Date(request.scheduledDate).toLocaleDateString(
                        undefined,
                        {
                          weekday: "long",
                          month: "long",
                          day: "numeric",
                        },
                      )}
                    </p>
                    <p className="text-text-light">
                      at {request.scheduledTime}
                    </p>
                  </div>
                  {canJoin && (
                    <Button
                      onClick={() => navigate(`/interview/${request._id}`)}
                      variant="primary"
                      icon={Video}
                    >
                      Join
                    </Button>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Actions */}
          {request.status === "pending" && (
            <div className="flex gap-3 pt-4 border-t border-border">
              <Button
                onClick={() => onDecline(request._id)}
                variant="outline"
                className="flex-1"
              >
                Decline
              </Button>
              <Button
                onClick={() => onAccept(request._id)}
                variant="primary"
                className="flex-1"
              >
                Accept Request
              </Button>
            </div>
          )}

          {request.status === "accepted" && (
            <div className="pt-4 border-t border-border">
              <form onSubmit={handleScheduleSubmit} className="space-y-4">
                <p className="font-semibold text-text mb-3">
                  Schedule Interview
                </p>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-text mb-2">
                      Date
                    </label>
                    <input
                      type="date"
                      required
                      value={scheduleDate}
                      onChange={(e) => setScheduleDate(e.target.value)}
                      className="w-full bg-surface border border-border rounded-lg px-4 py-2 text-text outline-none focus:border-accent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-text mb-2">
                      Time
                    </label>
                    <input
                      type="time"
                      required
                      value={scheduleTime}
                      onChange={(e) => setScheduleTime(e.target.value)}
                      className="w-full bg-surface border border-border rounded-lg px-4 py-2 text-text outline-none focus:border-accent"
                    />
                  </div>
                </div>
                <Button type="submit" variant="primary" className="w-full">
                  <Calendar className="w-4 h-4 mr-2" />
                  Schedule Interview
                </Button>
              </form>
            </div>
          )}

          {request.status === "scheduled" && (
            <div className="flex gap-3 pt-4 border-t border-border">
              <Button
                onClick={() => onStart(request._id)}
                variant="primary"
                icon={Play}
                className="flex-1"
              >
                Start Interview
              </Button>
            </div>
          )}

          {request.status === "in-progress" && (
            <div className="pt-4 border-t border-border">
              <p className="font-semibold text-text mb-4">Complete Interview</p>
              <BadgeAssignmentForm
                onSubmit={(data) => onComplete(request._id, data)}
                onCancel={onClose}
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════
   MAIN DASHBOARD
   ═══════════════════════════════════════════════ */

export default function InterviewerDashboard() {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const [activeSection, setActiveSection] = useState("dashboard");
  const [selectedRequest, setSelectedRequest] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const {
    pendingRequests,
    assignedRequests,
    stats,
    fetchPendingRequests,
    fetchAssignedRequests,
    fetchDashboardStats,
    acceptRequest,
    declineRequest,
    scheduleInterview,
    startInterview,
    completeInterview,
  } = useInterviewerVerification();

  useEffect(() => {
    fetchPendingRequests();
    fetchAssignedRequests();
    fetchDashboardStats();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /* ── Handlers ── */

  const handleAccept = async (requestId) => {
    const result = await acceptRequest(requestId);
    if (result.success) setSelectedRequest(null);
  };

  const handleDecline = async (requestId) => {
    const reason = window.prompt("Reason for declining:");
    if (reason !== null) {
      const result = await declineRequest(requestId, reason);
      if (result.success) setSelectedRequest(null);
    }
  };

  const handleSchedule = async (requestId, data) => {
    const result = await scheduleInterview(requestId, data);
    if (result.success) setSelectedRequest(null);
  };

  const handleStart = async (requestId) => {
    const result = await startInterview(requestId);
    if (result.success) navigate(`/interview/${requestId}`);
  };

  const handleComplete = async (requestId, data) => {
    const result = await completeInterview(requestId, data);
    if (result.success) setSelectedRequest(null);
  };

  const handleLogout = async () => {
    await logout();
    navigate("/");
  };

  /* ── Data ── */

  const allRequests = [...pendingRequests, ...assignedRequests];

  // Determine table filter based on sidebar section
  const tableFilter =
    activeSection === "dashboard" || activeSection === "all"
      ? "all"
      : activeSection === "reports"
        ? "all"
        : activeSection;

  const filteredRequests =
    tableFilter === "all"
      ? allRequests
      : tableFilter === "pending"
        ? pendingRequests
        : assignedRequests.filter((r) => r.status === tableFilter);

  const searchedRequests = filteredRequests.filter(
    (r) =>
      r.studentProfile?.name
        ?.toLowerCase()
        .includes(searchQuery.toLowerCase()) ||
      r.domain?.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  // For dashboard view, show most recent 5
  const displayRequests =
    activeSection === "dashboard"
      ? searchedRequests.slice(0, 5)
      : searchedRequests;

  const statCards = [
    {
      title: "Total Requests",
      value: allRequests.length,
      icon: Inbox,
      color: "accent",
      trend:
        pendingRequests.length > 0 ? `${pendingRequests.length} new` : null,
      trendUp: true,
    },
    {
      title: "Pending",
      value: stats?.byStatus?.pending || 0,
      icon: Clock,
      color: "amber",
    },
    {
      title: "Scheduled",
      value: assignedRequests.filter((r) => r.status === "scheduled").length,
      icon: Calendar,
      color: "purple",
    },
    {
      title: "In Progress",
      value: assignedRequests.filter((r) => r.status === "in-progress").length,
      icon: Video,
      color: "orange",
    },
    {
      title: "Completed",
      value: stats?.totalCompleted || 0,
      icon: Award,
      color: "emerald",
      trend: `${stats?.successRate || 0}% pass`,
      trendUp: (stats?.successRate || 0) >= 50,
    },
  ];

  /* ── Render ── */

  return (
    <div className="flex h-screen bg-bg overflow-hidden">
      {/* ═══ Mobile sidebar overlay ═══ */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/30 z-30 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* ═══════════════════════════════════
           SIDEBAR
         ═══════════════════════════════════ */}
      <aside
        className={`${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        } lg:translate-x-0 fixed lg:relative z-40 w-64 h-screen bg-surface border-r border-border flex flex-col transition-transform duration-300 shrink-0`}
      >
        {/* Logo */}
        <Link
          to="/"
          className="h-16 flex items-center px-5 border-b border-border shrink-0 gap-2.5"
        >
          <div className="w-8 h-8 bg-linear-to-br from-accent to-primary-600 rounded-lg flex items-center justify-center shrink-0 shadow-sm">
            <span className="text-white font-bold text-sm font-display">H</span>
          </div>
          <span className="text-lg font-bold text-text font-display tracking-tight">
            HireSight
          </span>
        </Link>

        {/* Nav */}
        <nav className="flex-1 py-4 px-3 space-y-1 overflow-y-auto">
          {SIDEBAR_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  setActiveSection(item.id);
                  setSidebarOpen(false);
                }}
                className={`group flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium w-full text-left transition-all duration-200 ${
                  isActive
                    ? "bg-accent text-white shadow-md shadow-accent/20"
                    : "text-text-light hover:bg-surface-raised hover:text-text"
                }`}
              >
                <item.icon
                  className={`w-[18px] h-[18px] shrink-0 transition-transform duration-200 group-hover:scale-105`}
                />
                {item.label}
              </button>
            );
          })}

          {/* Divider */}
          <div className="!mt-6 border-t border-border pt-4">
            <button className="group flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium w-full text-left text-text-light hover:bg-surface-raised hover:text-text transition-all duration-200">
              <Settings className="w-[18px] h-[18px] shrink-0" />
              Settings
            </button>
          </div>
        </nav>

        {/* User section */}
        <div className="p-3 border-t border-border space-y-1">
          <div className="flex items-center gap-3 px-3 py-2.5 rounded-xl">
            <div className="w-9 h-9 rounded-full bg-accent/10 flex items-center justify-center shrink-0 border border-accent/20">
              <span className="text-sm font-bold text-accent font-display">
                {user?.name?.charAt(0).toUpperCase()}
              </span>
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-semibold text-text truncate font-display">
                {user?.name}
              </p>
              <p className="text-xs text-text-lighter truncate">Interviewer</p>
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="group flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium w-full text-left text-red-500 hover:bg-red-50 transition-all duration-200"
          >
            <LogOut className="w-[18px] h-[18px] shrink-0 transition-transform duration-200 group-hover:-translate-x-0.5" />
            Log Out
          </button>
        </div>
      </aside>

      {/* ═══════════════════════════════════
           MAIN CONTENT AREA
         ═══════════════════════════════════ */}
      <div className="flex-1 overflow-y-auto">
        {/* ─── Top Bar ─── */}
        <header className="sticky top-0 z-20 bg-surface/80 backdrop-blur-xl border-b border-border">
          <div className="flex items-center justify-between px-6 lg:px-8 h-16">
            {/* Left: Hamburger + Search */}
            <div className="flex items-center gap-4 flex-1">
              <button
                className="lg:hidden p-2 -ml-2 rounded-lg hover:bg-surface-raised text-text-light"
                onClick={() => setSidebarOpen(true)}
              >
                <Menu className="w-5 h-5" />
              </button>
              <div className="relative w-full max-w-sm">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-lighter" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search students, domains..."
                  className="w-full bg-surface-secondary border-0 rounded-xl pl-10 pr-4 py-2.5 text-sm text-text outline-none focus:ring-2 focus:ring-accent/20 transition-all placeholder:text-text-lighter"
                />
              </div>
            </div>

            {/* Right: Notifications + User */}
            <div className="flex items-center gap-4 ml-4">
              <button className="relative p-2 rounded-xl hover:bg-surface-raised text-text-light transition-colors">
                <Bell className="w-5 h-5" />
                {pendingRequests.length > 0 && (
                  <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-accent rounded-full border-2 border-surface animate-pulse" />
                )}
              </button>
              <div className="flex items-center gap-3 pl-3 border-l border-border">
                <div className="w-9 h-9 rounded-full bg-accent/10 flex items-center justify-center border border-accent/20">
                  <span className="text-sm font-bold text-accent font-display">
                    {user?.name?.charAt(0).toUpperCase()}
                  </span>
                </div>
                <div className="hidden sm:block">
                  <p className="text-sm font-semibold text-text leading-tight">
                    {user?.name}
                  </p>
                  <p className="text-[11px] text-text-lighter">Interviewer</p>
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* ─── Page Content ─── */}
        <div className="px-6 lg:px-8 py-6 space-y-6">
          {/* Page Title */}
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-text font-display tracking-tight">
                Dashboard Overview
              </h1>
              <p className="text-sm text-text-light mt-0.5">
                {getGreeting()}, {user?.name?.split(" ")[0]}! Here&apos;s your
                interview summary.
              </p>
            </div>
          </div>

          {/* ─── Stat Cards ─── */}
          <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
            {statCards.map((card, i) => (
              <StatCard key={i} {...card} />
            ))}
          </div>

          {/* ─── Chart + Activity Row ─── */}
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_340px] gap-6">
            <PerformanceChart requests={allRequests} />
            <ActivityFeed requests={allRequests} />
          </div>

          {/* ─── Requests Table ─── */}
          <div className="bg-surface rounded-2xl border border-border overflow-hidden">
            {/* Table Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-border">
              <h3 className="font-semibold text-text font-display text-base">
                {activeSection === "dashboard"
                  ? "Recent Requests"
                  : "All Requests"}
              </h3>
              {activeSection === "dashboard" && searchedRequests.length > 5 && (
                <button
                  onClick={() => setActiveSection("all")}
                  className="flex items-center gap-1 text-sm text-accent font-medium hover:underline"
                >
                  View all
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            {/* Table */}
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="bg-surface-raised/60 border-b border-border">
                    <th className="px-6 py-3 text-left text-xs font-semibold text-text-light uppercase tracking-wider">
                      Student
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-text-light uppercase tracking-wider">
                      Domain
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-text-light uppercase tracking-wider">
                      Status
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-text-light uppercase tracking-wider">
                      Schedule
                    </th>
                    <th className="px-6 py-3 text-right text-xs font-semibold text-text-light uppercase tracking-wider">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {displayRequests.length > 0 ? (
                    displayRequests.map((request) => (
                      <RequestTableRow
                        key={request._id}
                        request={request}
                        onClick={() => setSelectedRequest(request)}
                      />
                    ))
                  ) : (
                    <tr>
                      <td colSpan={5} className="px-6 py-16 text-center">
                        <div className="w-16 h-16 rounded-full bg-surface-raised flex items-center justify-center mx-auto mb-4">
                          <Filter className="w-8 h-8 text-text-lighter" />
                        </div>
                        <h3 className="text-lg font-semibold text-text mb-2">
                          No Requests Found
                        </h3>
                        <p className="text-text-light text-sm">
                          {searchQuery
                            ? "Try adjusting your search"
                            : `No ${tableFilter === "all" ? "" : tableFilter + " "}requests yet`}
                        </p>
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>

      {/* ═══ Detail Modal ═══ */}
      {selectedRequest && (
        <RequestDetailModal
          request={selectedRequest}
          onClose={() => setSelectedRequest(null)}
          onAccept={handleAccept}
          onDecline={handleDecline}
          onSchedule={handleSchedule}
          onStart={handleStart}
          onComplete={handleComplete}
          navigate={navigate}
        />
      )}
    </div>
  );
}
