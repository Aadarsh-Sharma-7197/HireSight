import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useSkillVerification } from "../hooks/useSkillVerification";
import Card from "../components/ui/Card";
import Button from "../components/ui/Button";
import Badge from "../components/ui/Badge";
import {
  Award,
  Clock,
  CheckCircle,
  XCircle,
  Calendar,
  Video,
  Plus,
  X,
  ChevronRight,
  Loader2,
  Shield,
  Star,
  Briefcase,
  Code,
  MessageSquare,
  Sparkles,
  Trophy,
  TrendingUp,
  User,
  ChevronDown,
  ChevronUp,
} from "lucide-react";

const DOMAINS = [
  { id: "frontend", name: "Frontend Development", icon: "🎨" },
  { id: "backend", name: "Backend Development", icon: "⚙️" },
  { id: "fullstack", name: "Full Stack Development", icon: "🚀" },
  { id: "mobile", name: "Mobile Development", icon: "📱" },
  { id: "devops", name: "DevOps", icon: "🔧" },
  { id: "datascience", name: "Data Science", icon: "📊" },
  { id: "ml", name: "Machine Learning", icon: "🤖" },
  { id: "cloud", name: "Cloud Computing", icon: "☁️" },
  { id: "security", name: "Cybersecurity", icon: "🔒" },
  { id: "database", name: "Database Management", icon: "🗄️" },
];

const TECHNOLOGIES = {
  frontend: [
    "React",
    "Vue",
    "Angular",
    "Next.js",
    "TypeScript",
    "Tailwind CSS",
    "Svelte",
  ],
  backend: ["Node.js", "Python", "Java", "Go", "Ruby", "PHP", "C#"],
  fullstack: [
    "MERN Stack",
    "MEAN Stack",
    "Django + React",
    "Laravel + Vue",
    "Next.js Full Stack",
  ],
  mobile: ["React Native", "Flutter", "Swift", "Kotlin", "iOS", "Android"],
  devops: [
    "Docker",
    "Kubernetes",
    "Jenkins",
    "GitHub Actions",
    "AWS",
    "Azure",
    "GCP",
  ],
  datascience: ["Python", "R", "SQL", "Pandas", "NumPy", "Tableau"],
  ml: ["TensorFlow", "PyTorch", "Scikit-learn", "Keras", "OpenAI"],
  cloud: ["AWS", "Azure", "GCP", "Terraform", "CloudFormation"],
  security: [
    "Penetration Testing",
    "Security Auditing",
    "Compliance",
    "Ethical Hacking",
  ],
  database: ["PostgreSQL", "MongoDB", "MySQL", "Redis", "Elasticsearch"],
};

const TIME_SLOTS = [
  "09:00 AM",
  "10:00 AM",
  "11:00 AM",
  "12:00 PM",
  "02:00 PM",
  "03:00 PM",
  "04:00 PM",
  "05:00 PM",
  "06:00 PM",
  "07:00 PM",
];

// Animated Counter Component
// eslint-disable-next-line no-unused-vars
function AnimatedCounter({ value, label, icon: Icon, color }) {
  return (
    <Card className="border border-border hover:border-accent/20 transition-all duration-300 hover:-translate-y-0.5">
      <div className="flex items-center gap-4 p-4">
        <div
          className={`w-12 h-12 rounded-xl ${color} flex items-center justify-center shadow-sm`}
        >
          <Icon className="w-6 h-6 text-white" />
        </div>
        <div>
          <p className="text-2xl font-bold text-text font-display">{value}</p>
          <p className="text-sm text-text-light">{label}</p>
        </div>
      </div>
    </Card>
  );
}

// Request Form Component
function RequestForm({ onSubmit, onCancel }) {
  const [step, setStep] = useState(1);
  const [domain, setDomain] = useState("");
  const [technologies, setTechnologies] = useState([]);
  const [preferredDate, setPreferredDate] = useState("");
  const [preferredTime, setPreferredTime] = useState("");
  const [notes, setNotes] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const toggleTechnology = (tech) => {
    setTechnologies((prev) =>
      prev.includes(tech) ? prev.filter((t) => t !== tech) : [...prev, tech],
    );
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

    if (result.success) {
      onCancel();
    }
  };

  const nextStep = () => setStep((s) => Math.min(s + 1, 3));
  const prevStep = () => setStep((s) => Math.max(s - 1, 1));

  return (
    <Card className="border border-border shadow-lg overflow-hidden max-w-2xl mx-auto">
      {/* Header */}
      <div className="bg-surface-raised border-b border-border p-6">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center">
            <Shield className="w-5 h-5 text-accent" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-text font-display">
              Request Verification
            </h3>
            <p className="text-sm text-text-light">Step {step} of 3</p>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="flex gap-2">
          {[1, 2, 3].map((s) => (
            <div
              key={s}
              className={`h-1.5 flex-1 rounded-full transition-all duration-300 ${
                s <= step ? "bg-accent" : "bg-surface-tertiary"
              }`}
            />
          ))}
        </div>
      </div>

      <form onSubmit={handleSubmit} className="p-6">
        {/* Step 1: Domain Selection */}
        {step === 1 && (
          <div className="space-y-4 animate-in fade-in duration-300">
            <div>
              <label className="block text-sm font-medium text-text mb-3">
                Select Your Domain <span className="text-error">*</span>
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {DOMAINS.map((d) => (
                  <button
                    key={d.id}
                    type="button"
                    onClick={() => setDomain(d.id)}
                    className={`p-4 rounded-xl border-2 text-left transition-all duration-200 ${
                      domain === d.id
                        ? "border-accent bg-accent-subtle shadow-md"
                        : "border-border bg-surface hover:border-accent/30 hover:bg-surface-raised"
                    }`}
                  >
                    <span className="text-2xl mb-2 block">{d.icon}</span>
                    <span
                      className={`text-sm font-medium ${domain === d.id ? "text-accent" : "text-text"}`}
                    >
                      {d.name}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Step 2: Technologies & Scheduling */}
        {step === 2 && (
          <div className="space-y-6 animate-in fade-in duration-300">
            {/* Technologies */}
            <div>
              <label className="block text-sm font-medium text-text mb-3">
                Technologies/Skills{" "}
                <span className="text-text-lighter">
                  (Select all that apply)
                </span>
              </label>
              <div className="flex flex-wrap gap-2">
                {TECHNOLOGIES[domain]?.map((tech) => (
                  <button
                    key={tech}
                    type="button"
                    onClick={() => toggleTechnology(tech)}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                      technologies.includes(tech)
                        ? "bg-accent text-white shadow-sm"
                        : "bg-surface-raised text-text-light border border-border hover:border-accent/30"
                    }`}
                  >
                    {tech}
                  </button>
                ))}
              </div>
            </div>

            {/* Scheduling */}
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-text mb-2">
                  Preferred Date <span className="text-error">*</span>
                </label>
                <input
                  type="date"
                  required
                  min={new Date().toISOString().split("T")[0]}
                  value={preferredDate}
                  onChange={(e) => setPreferredDate(e.target.value)}
                  className="w-full bg-surface border border-border rounded-lg px-4 py-2.5 text-text outline-none focus:border-accent focus:ring-2 focus:ring-accent/20 transition-all"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-text mb-2">
                  Preferred Time <span className="text-error">*</span>
                </label>
                <select
                  required
                  value={preferredTime}
                  onChange={(e) => setPreferredTime(e.target.value)}
                  className="w-full bg-surface border border-border rounded-lg px-4 py-2.5 text-text outline-none focus:border-accent focus:ring-2 focus:ring-accent/20 transition-all"
                >
                  <option value="">Select time</option>
                  {TIME_SLOTS.map((time) => (
                    <option key={time} value={time}>
                      {time}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        )}

        {/* Step 3: Additional Notes */}
        {step === 3 && (
          <div className="space-y-4 animate-in fade-in duration-300">
            <div>
              <label className="block text-sm font-medium text-text mb-2">
                Additional Notes{" "}
                <span className="text-text-lighter">(Optional)</span>
              </label>
              <textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Tell us about your experience, specific topics you'd like to cover, or any questions you have..."
                rows={4}
                className="w-full bg-surface border border-border rounded-lg px-4 py-3 text-text outline-none focus:border-accent focus:ring-2 focus:ring-accent/20 transition-all resize-none"
              />
            </div>

            {/* Summary */}
            <div className="bg-surface-raised rounded-xl p-4 space-y-2">
              <p className="text-sm font-medium text-text">Request Summary</p>
              <div className="text-sm text-text-light space-y-1">
                <p>
                  <span className="text-text">Domain:</span>{" "}
                  {DOMAINS.find((d) => d.id === domain)?.name}
                </p>
                {technologies.length > 0 && (
                  <p>
                    <span className="text-text">Technologies:</span>{" "}
                    {technologies.join(", ")}
                  </p>
                )}
                <p>
                  <span className="text-text">Preferred:</span> {preferredDate}{" "}
                  at {preferredTime}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Navigation */}
        <div className="flex gap-3 pt-6 mt-6 border-t border-border">
          {step > 1 ? (
            <Button
              type="button"
              onClick={prevStep}
              variant="secondary"
              className="flex-1"
            >
              Back
            </Button>
          ) : (
            <Button
              type="button"
              onClick={onCancel}
              variant="secondary"
              className="flex-1"
            >
              Cancel
            </Button>
          )}

          {step < 3 ? (
            <Button
              type="button"
              onClick={nextStep}
              variant="primary"
              className="flex-1"
              disabled={step === 1 && !domain}
            >
              Continue
              <ChevronRight className="w-4 h-4 ml-1" />
            </Button>
          ) : (
            <Button
              type="submit"
              variant="primary"
              loading={submitting}
              disabled={!preferredDate || !preferredTime}
              className="flex-1"
            >
              Submit Request
            </Button>
          )}
        </div>
      </form>
    </Card>
  );
}

// Request Card Component
function RequestCard({ request, onCancel }) {
  const navigate = useNavigate();
  const [expanded, setExpanded] = useState(false);

  const getStatusConfig = (status) => {
    const configs = {
      pending: {
        color: "bg-warning/10 text-warning border-warning/20",
        icon: Clock,
        label: "Pending Review",
      },
      accepted: {
        color: "bg-info/10 text-info border-info/20",
        icon: CheckCircle,
        label: "Accepted",
      },
      scheduled: {
        color: "bg-accent/10 text-accent border-accent/20",
        icon: Calendar,
        label: "Scheduled",
      },
      "in-progress": {
        color: "bg-orange-500/10 text-orange-600 border-orange-500/20",
        icon: Video,
        label: "In Progress",
      },
      completed: {
        color: "bg-success/10 text-success border-success/20",
        icon: CheckCircle,
        label: "Completed",
      },
      declined: {
        color: "bg-error/10 text-error border-error/20",
        icon: XCircle,
        label: "Declined",
      },
      cancelled: {
        color: "bg-text-lighter/10 text-text-lighter",
        icon: XCircle,
        label: "Cancelled",
      },
    };
    return configs[status] || configs.pending;
  };

  const statusConfig = getStatusConfig(request.status);
  const StatusIcon = statusConfig.icon;
  const canJoin =
    request.status === "scheduled" || request.status === "in-progress";

  return (
    <Card className="border border-border hover:border-accent/20 transition-all duration-300 overflow-hidden">
      {/* Header */}
      <div className="p-5">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-3">
            <Badge className={statusConfig.color}>
              <StatusIcon className="w-3.5 h-3.5 mr-1.5" />
              {statusConfig.label}
            </Badge>
            <span className="text-xs text-text-lighter">
              {new Date(request.createdAt).toLocaleDateString()}
            </span>
          </div>
          {request.status === "pending" && (
            <button
              onClick={() => onCancel(request._id)}
              className="text-text-lighter hover:text-error transition-colors p-1"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Domain & Tech */}
        <div className="mb-4">
          <h3 className="text-lg font-semibold text-text font-display mb-1">
            {request.domain}
          </h3>
          {request.technology && (
            <p className="text-sm text-text-light">{request.technology}</p>
          )}
        </div>

        {/* Scheduled Info */}
        {request.scheduledDate && (
          <div className="bg-accent-subtle border border-accent/20 rounded-lg p-3 mb-4">
            <div className="flex items-center gap-2 mb-1">
              <Calendar className="w-4 h-4 text-accent" />
              <span className="text-sm font-medium text-accent">
                Interview Scheduled
              </span>
            </div>
            <p className="text-sm text-text-light ml-6">
              {new Date(request.scheduledDate).toLocaleDateString(undefined, {
                weekday: "long",
                month: "short",
                day: "numeric",
              })}{" "}
              at {request.scheduledTime}
            </p>
          </div>
        )}

        {/* Join Button */}
        {canJoin && (
          <Button
            onClick={() => navigate(`/interview/${request._id}`)}
            variant="primary"
            className="w-full mb-4"
            icon={Video}
          >
            {request.status === "in-progress"
              ? "Rejoin Interview"
              : "Join Interview"}
          </Button>
        )}

        {/* Expandable Details */}
        {request.notes && (
          <div className="border-t border-border pt-3">
            <button
              onClick={() => setExpanded(!expanded)}
              className="flex items-center gap-2 text-sm text-text-light hover:text-text transition-colors"
            >
              {expanded ? (
                <ChevronUp className="w-4 h-4" />
              ) : (
                <ChevronDown className="w-4 h-4" />
              )}
              {expanded ? "Hide Details" : "View Details"}
            </button>

            {expanded && (
              <div className="mt-3 text-sm text-text-light animate-in fade-in slide-in-from-top-2">
                <p className="text-text font-medium mb-1">Your Notes:</p>
                <p>{request.notes}</p>
              </div>
            )}
          </div>
        )}

        {/* Result */}
        {request.status === "completed" && request.result && (
          <div className="mt-4 pt-4 border-t border-border">
            <div className="flex items-center gap-2 mb-2">
              {request.result.passed ? (
                <Badge className="bg-success/10 text-success border-success/20">
                  <Trophy className="w-3.5 h-3.5 mr-1.5" />
                  Passed
                </Badge>
              ) : (
                <Badge className="bg-error/10 text-error border-error/20">
                  <XCircle className="w-3.5 h-3.5 mr-1.5" />
                  Not Passed
                </Badge>
              )}
              {request.result.score && (
                <span className="text-sm text-text-light">
                  Score: {request.result.score}/100
                </span>
              )}
            </div>
            {request.result.feedback && (
              <p className="text-sm text-text-light mt-2">
                {request.result.feedback}
              </p>
            )}
          </div>
        )}
      </div>
    </Card>
  );
}

// Badge Card Component
function BadgeCard({ badge }) {
  const levelColors = {
    beginner: {
      bg: "bg-emerald-500/10",
      border: "border-emerald-500/20",
      text: "text-emerald-600",
    },
    intermediate: {
      bg: "bg-blue-500/10",
      border: "border-blue-500/20",
      text: "text-blue-600",
    },
    advanced: {
      bg: "bg-purple-500/10",
      border: "border-purple-500/20",
      text: "text-purple-600",
    },
    expert: {
      bg: "bg-amber-500/10",
      border: "border-amber-500/20",
      text: "text-amber-600",
    },
  };

  const colors = levelColors[badge.level] || levelColors.beginner;

  return (
    <Card
      className={`border-2 ${colors.border} ${colors.bg} hover:shadow-lg hover:-translate-y-1 transition-all duration-300 overflow-hidden group`}
    >
      <div className="p-5">
        <div className="flex items-start gap-4">
          <div className="w-14 h-14 rounded-2xl bg-linear-to-br from-accent to-primary-600 flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
            <Award className="w-7 h-7 text-white" />
          </div>
          <div className="flex-1 min-w-0">
            <h4 className="font-semibold text-text font-display truncate">
              {badge.badgeId.name}
            </h4>
            <p className="text-sm text-text-light line-clamp-2 mt-1">
              {badge.badgeId.description}
            </p>
            <div className="flex items-center gap-2 mt-3">
              <Badge
                className={`${colors.bg} ${colors.text} ${colors.border} capitalize`}
              >
                {badge.level}
              </Badge>
              <span className="text-xs text-text-lighter">
                {new Date(badge.issuedAt).toLocaleDateString()}
              </span>
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
}

// Badges Showcase Section
function BadgesShowcase({ badges }) {
  const [filter, setFilter] = useState("all");

  const filteredBadges =
    filter === "all" ? badges : badges.filter((b) => b.level === filter);

  const levelCounts = {
    all: badges.length,
    beginner: badges.filter((b) => b.level === "beginner").length,
    intermediate: badges.filter((b) => b.level === "intermediate").length,
    advanced: badges.filter((b) => b.level === "advanced").length,
    expert: badges.filter((b) => b.level === "expert").length,
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-linear-to-br from-amber-400 to-orange-500 flex items-center justify-center shadow-lg">
            <Trophy className="w-6 h-6 text-white" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-text font-display">
              Your Badges
            </h2>
            <p className="text-text-light">
              {badges.length} verified achievement
              {badges.length !== 1 ? "s" : ""}
            </p>
          </div>
        </div>

        {/* Level Filter */}
        <div className="flex flex-wrap gap-2">
          {[
            { id: "all", label: "All", count: levelCounts.all },
            { id: "beginner", label: "Beginner", count: levelCounts.beginner },
            {
              id: "intermediate",
              label: "Intermediate",
              count: levelCounts.intermediate,
            },
            { id: "advanced", label: "Advanced", count: levelCounts.advanced },
            { id: "expert", label: "Expert", count: levelCounts.expert },
          ].map(({ id, label, count }) => (
            <button
              key={id}
              onClick={() => setFilter(id)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                filter === id
                  ? "bg-accent text-white shadow-sm"
                  : "bg-surface-raised text-text-light border border-border hover:border-accent/30"
              }`}
            >
              {label} ({count})
            </button>
          ))}
        </div>
      </div>

      {/* Badges Grid */}
      {filteredBadges.length > 0 ? (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredBadges.map((badge) => (
            <BadgeCard key={badge._id} badge={badge} />
          ))}
        </div>
      ) : (
        <Card className="border border-dashed border-border text-center py-12">
          <div className="w-16 h-16 rounded-full bg-surface-raised flex items-center justify-center mx-auto mb-4">
            <Award className="w-8 h-8 text-text-lighter" />
          </div>
          <h3 className="text-lg font-semibold text-text mb-2">
            No Badges Yet
          </h3>
          <p className="text-text-light">
            Complete skill verifications to earn your first badge!
          </p>
        </Card>
      )}
    </div>
  );
}

// Main Component
export default function SkillVerificationPage() {
  const [showForm, setShowForm] = useState(false);
  const [activeTab, setActiveTab] = useState("requests"); // "requests" | "badges"
  const { requests, badges, loading, createRequest, cancelRequest } =
    useSkillVerification();

  const activeRequests = requests.filter((r) =>
    ["pending", "accepted", "scheduled", "in-progress"].includes(r.status),
  );
  const completedRequests = requests.filter((r) => r.status === "completed");

  const handleCreateRequest = async (data) => {
    return await createRequest(data);
  };

  const handleCancelRequest = async (requestId) => {
    if (window.confirm("Are you sure you want to cancel this request?")) {
      await cancelRequest(requestId);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="flex items-center gap-3 text-text-light">
          <Loader2 className="w-6 h-6 animate-spin" />
          <span>Loading...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-text font-display tracking-tight">
            Skill Verification
          </h1>
          <p className="text-text-light mt-1">
            Get your skills verified by industry experts and earn badges
          </p>
        </div>
        {!showForm && (
          <Button onClick={() => setShowForm(true)} icon={Plus} size="lg">
            New Request
          </Button>
        )}
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <AnimatedCounter
          value={activeRequests.length}
          label="Active Requests"
          icon={Clock}
          color="bg-accent"
        />
        <AnimatedCounter
          value={completedRequests.length}
          label="Completed"
          icon={CheckCircle}
          color="bg-success"
        />
        <AnimatedCounter
          value={badges.length}
          label="Badges Earned"
          icon={Award}
          color="bg-warning"
        />
        <AnimatedCounter
          value={`${Math.min(badges.length * 10, 100)}%`}
          label="Profile Strength"
          icon={TrendingUp}
          color="bg-info"
        />
      </div>

      {/* Tabs */}
      <div className="flex gap-2 border-b border-border">
        <button
          onClick={() => setActiveTab("requests")}
          className={`px-6 py-3 text-sm font-medium transition-all duration-200 border-b-2 ${
            activeTab === "requests"
              ? "border-accent text-accent"
              : "border-transparent text-text-light hover:text-text"
          }`}
        >
          My Requests
        </button>
        <button
          onClick={() => setActiveTab("badges")}
          className={`px-6 py-3 text-sm font-medium transition-all duration-200 border-b-2 ${
            activeTab === "badges"
              ? "border-accent text-accent"
              : "border-transparent text-text-light hover:text-text"
          }`}
        >
          My Badges
          {badges.length > 0 && (
            <span className="ml-2 px-2 py-0.5 bg-accent/10 text-accent rounded-full text-xs">
              {badges.length}
            </span>
          )}
        </button>
      </div>

      {/* Content */}
      {activeTab === "requests" ? (
        <>
          {/* Request Form */}
          {showForm && (
            <div className="mb-8">
              <RequestForm
                onSubmit={handleCreateRequest}
                onCancel={() => setShowForm(false)}
              />
            </div>
          )}

          {/* Active Requests */}
          {activeRequests.length > 0 && (
            <div className="space-y-4">
              <h2 className="text-lg font-semibold text-text font-display">
                Active Requests
              </h2>
              <div className="grid md:grid-cols-2 gap-4">
                {activeRequests.map((request) => (
                  <RequestCard
                    key={request._id}
                    request={request}
                    onCancel={handleCancelRequest}
                  />
                ))}
              </div>
            </div>
          )}

          {/* Completed Requests */}
          {completedRequests.length > 0 && (
            <div className="space-y-4">
              <h2 className="text-lg font-semibold text-text font-display">
                Completed
              </h2>
              <div className="grid md:grid-cols-2 gap-4">
                {completedRequests.map((request) => (
                  <RequestCard
                    key={request._id}
                    request={request}
                    onCancel={() => {}}
                  />
                ))}
              </div>
            </div>
          )}

          {/* Empty State */}
          {!showForm && requests.length === 0 && (
            <Card className="border border-dashed border-border text-center py-16">
              <div className="w-20 h-20 rounded-full bg-surface-raised flex items-center justify-center mx-auto mb-4">
                <Sparkles className="w-10 h-10 text-text-lighter" />
              </div>
              <h3 className="text-xl font-semibold text-text mb-2 font-display">
                Start Your Verification Journey
              </h3>
              <p className="text-text-light max-w-md mx-auto mb-6">
                Get your skills verified by industry experts and earn badges to
                showcase on your profile.
              </p>
              <Button onClick={() => setShowForm(true)} icon={Plus} size="lg">
                Request Verification
              </Button>
            </Card>
          )}
        </>
      ) : (
        <BadgesShowcase badges={badges} />
      )}
    </div>
  );
}
