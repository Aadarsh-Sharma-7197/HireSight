import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useInterviewerVerification } from "../hooks/useSkillVerification";
import Card from "../components/ui/Card";
import Button from "../components/ui/Button";
import Badge from "../components/ui/Badge";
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
  Trophy,
  Clock3,
  ChevronDown,
  ChevronUp,
  Plus,
  Minus,
} from "lucide-react";

const STATUS_TABS = [
  { id: "pending", label: "Pending", icon: Inbox },
  { id: "accepted", label: "Accepted", icon: CheckCircle },
  { id: "scheduled", label: "Scheduled", icon: Calendar },
  { id: "in-progress", label: "In Progress", icon: Video },
  { id: "completed", label: "Completed", icon: Award },
];

const BADGE_LEVELS = ["beginner", "intermediate", "advanced", "expert"];

// Stats Card Component
function StatsCard({ title, value, icon: Icon, trend }) {
  return (
    <Card className="border border-border hover:border-accent/20 transition-all duration-300 hover:-translate-y-0.5">
      <div className="p-5">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-sm font-medium text-text-light mb-1">{title}</p>
            <p className="text-3xl font-bold text-text font-display">{value}</p>
            {trend && (
              <p className="text-xs text-success mt-1 flex items-center gap-1">
                <TrendingUp className="w-3 h-3" />
                {trend}
              </p>
            )}
          </div>
          <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center">
            <Icon className="w-6 h-6 text-accent" />
          </div>
        </div>
      </div>
    </Card>
  );
}

// Student Profile Section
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
        <div className="px-4 pb-4 border-t border-border animate-in fade-in slide-in-from-top-2">
          <div className="grid grid-cols-2 gap-3 mt-3 text-sm">
            {profile.college && (
              <div className="flex items-center gap-2 text-text-light">
                <GraduationCap className="w-4 h-4" />
                <span>{profile.college}</span>
              </div>
            )}
            {profile.branch && (
              <div className="flex items-center gap-2 text-text-light">
                <Briefcase className="w-4 h-4" />
                <span>{profile.branch}</span>
              </div>
            )}
            {profile.year && (
              <div className="flex items-center gap-2 text-text-light">
                <Clock3 className="w-4 h-4" />
                <span>Year {profile.year}</span>
              </div>
            )}
          </div>

          {profile.skills && profile.skills.length > 0 && (
            <div className="mt-3 pt-3 border-t border-border">
              <p className="text-xs text-text-light mb-2">Student Skills</p>
              <div className="flex flex-wrap gap-1">
                {profile.skills.map((skill, idx) => (
                  <span
                    key={idx}
                    className="text-xs bg-surface px-2 py-1 rounded text-text-light border border-border"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

// Badge Assignment Form
function BadgeAssignmentForm({ onSubmit, onCancel }) {
  const [badges, setBadges] = useState([{ name: "", level: "beginner" }]);
  const [feedback, setFeedback] = useState("");
  const [score, setScore] = useState("");
  const [passed, setPassed] = useState(true);

  const addBadge = () => {
    setBadges([...badges, { name: "", level: "beginner" }]);
  };

  const removeBadge = (index) => {
    setBadges(badges.filter((_, i) => i !== index));
  };

  const updateBadge = (index, field, value) => {
    const updated = badges.map((b, i) =>
      i === index ? { ...b, [field]: value } : b,
    );
    setBadges(updated);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validBadges = badges.filter((b) => b.name.trim() !== "");
    onSubmit({
      passed,
      score: parseInt(score) || null,
      feedback,
      badges: validBadges.map((b) => ({ name: b.name, level: b.level })),
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {/* Pass/Fail Toggle */}
      <div className="flex gap-2">
        <button
          type="button"
          onClick={() => setPassed(true)}
          className={`flex-1 py-3 rounded-lg font-medium transition-all ${
            passed
              ? "bg-success text-white shadow-sm"
              : "bg-surface-raised text-text-light border border-border"
          }`}
        >
          <CheckCircle className="w-4 h-4 inline mr-2" />
          Passed
        </button>
        <button
          type="button"
          onClick={() => setPassed(false)}
          className={`flex-1 py-3 rounded-lg font-medium transition-all ${
            !passed
              ? "bg-error text-white shadow-sm"
              : "bg-surface-raised text-text-light border border-border"
          }`}
        >
          <XSquare className="w-4 h-4 inline mr-2" />
          Not Passed
        </button>
      </div>

      {passed && (
        <>
          {/* Badges */}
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

          {/* Score */}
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

      {/* Feedback */}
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

      {/* Actions */}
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
          Submit Result
        </Button>
      </div>
    </form>
  );
}

// Request Detail Modal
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
  const [showBadgeForm, setShowBadgeForm] = useState(false);

  if (!request) return null;

  const handleScheduleSubmit = (e) => {
    e.preventDefault();
    onSchedule(request._id, {
      date: scheduleDate,
      time: scheduleTime,
      roomId: `interview-${request._id}`,
    });
  };

  const handleCompleteSubmit = (data) => {
    onComplete(request._id, data);
    setShowBadgeForm(false);
  };

  const canJoin =
    request.status === "scheduled" || request.status === "in-progress";

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-surface rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl">
        {/* Header */}
        <div className="sticky top-0 bg-surface border-b border-border p-6 flex items-center justify-between z-10">
          <div className="flex items-center gap-3">
            <Badge
              className={
                request.status === "pending"
                  ? "bg-warning/10 text-warning"
                  : request.status === "accepted"
                    ? "bg-info/10 text-info"
                    : request.status === "scheduled"
                      ? "bg-accent/10 text-accent"
                      : request.status === "in-progress"
                        ? "bg-orange-500/10 text-orange-600"
                        : "bg-success/10 text-success"
              }
            >
              {request.status.charAt(0).toUpperCase() + request.status.slice(1)}
            </Badge>
            <span className="text-sm text-text-light">
              ID: {request._id.slice(-8).toUpperCase()}
            </span>
          </div>
          <button
            onClick={onClose}
            className="w-10 h-10 rounded-full hover:bg-surface-raised flex items-center justify-center transition-colors"
          >
            <X className="w-5 h-5 text-text-light" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          {/* Student Profile */}
          <StudentProfileSection profile={request.studentProfile} />

          {/* Request Details */}
          <div className="grid sm:grid-cols-2 gap-4">
            <div className="bg-surface-raised rounded-xl p-4">
              <p className="text-xs text-text-light uppercase tracking-wider mb-1">
                Domain
              </p>
              <p className="font-semibold text-text font-display">
                {request.domain}
              </p>
            </div>
            {request.technology && (
              <div className="bg-surface-raised rounded-xl p-4">
                <p className="text-xs text-text-light uppercase tracking-wider mb-1">
                  Technology
                </p>
                <p className="font-semibold text-text">{request.technology}</p>
              </div>
            )}
          </div>

          {/* Student Preferences */}
          {(request.preferredDate || request.preferredTime) && (
            <div className="bg-accent-subtle border border-accent/20 rounded-xl p-4">
              <p className="text-sm font-medium text-accent mb-2 flex items-center gap-2">
                <Star className="w-4 h-4" />
                Student&apos;s Preferred Schedule
              </p>
              <div className="text-sm text-text-light space-y-1">
                {request.preferredDate && (
                  <p>
                    <span className="text-text">Date:</span>{" "}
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
                    <span className="text-text">Time:</span>{" "}
                    {request.preferredTime}
                  </p>
                )}
              </div>
            </div>
          )}

          {/* Notes */}
          {request.notes && (
            <div className="bg-surface-raised rounded-xl p-4">
              <p className="text-xs text-text-light uppercase tracking-wider mb-2 flex items-center gap-2">
                <MessageSquare className="w-4 h-4" />
                Student Notes
              </p>
              <p className="text-sm text-text">{request.notes}</p>
            </div>
          )}

          {/* Scheduled Info */}
          {request.scheduledDate && (
            <div className="bg-accent-subtle border border-accent/20 rounded-xl p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-accent mb-1 flex items-center gap-2">
                    <Calendar className="w-4 h-4" />
                    Interview Scheduled
                  </p>
                  <p className="text-text font-display">
                    {new Date(request.scheduledDate).toLocaleDateString(
                      undefined,
                      {
                        weekday: "long",
                        month: "long",
                        day: "numeric",
                      },
                    )}
                  </p>
                  <p className="text-text-light">at {request.scheduledTime}</p>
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

          {/* Timeline */}
          {request.requestHistory && request.requestHistory.length > 0 && (
            <div>
              <p className="text-sm font-semibold text-text mb-3">Timeline</p>
              <div className="space-y-2">
                {request.requestHistory.slice(-3).map((event, idx) => (
                  <div key={idx} className="flex items-start gap-3 text-sm">
                    <div className="w-2 h-2 rounded-full bg-accent mt-2" />
                    <div>
                      <p className="text-text">{event.details}</p>
                      <p className="text-xs text-text-light">
                        {new Date(event.timestamp).toLocaleString()}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Actions */}
          {request.status === "pending" && (
            <div className="flex gap-3 pt-4 border-t border-border">
              <Button
                onClick={() => onDecline(request._id)}
                variant="secondary"
                className="flex-1"
              >
                <XSquare className="w-4 h-4 mr-2" />
                Decline
              </Button>
              <Button
                onClick={() => onAccept(request._id)}
                variant="primary"
                className="flex-1"
              >
                <CheckSquare className="w-4 h-4 mr-2" />
                Accept
              </Button>
            </div>
          )}

          {request.status === "accepted" && (
            <form
              onSubmit={handleScheduleSubmit}
              className="space-y-4 pt-4 border-t border-border"
            >
              <p className="font-semibold text-text">Schedule Interview</p>
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-text-light mb-2">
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
                  <label className="block text-sm font-medium text-text-light mb-2">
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
                Schedule
              </Button>
            </form>
          )}

          {request.status === "scheduled" && (
            <div className="pt-4 border-t border-border">
              <Button
                onClick={() => onStart(request._id)}
                variant="primary"
                className="w-full"
              >
                <Play className="w-4 h-4 mr-2" />
                Start Interview
              </Button>
            </div>
          )}

          {request.status === "in-progress" && !showBadgeForm && (
            <div className="pt-4 border-t border-border">
              <Button
                onClick={() => setShowBadgeForm(true)}
                variant="primary"
                className="w-full"
              >
                <Trophy className="w-4 h-4 mr-2" />
                Complete & Award Badges
              </Button>
            </div>
          )}

          {showBadgeForm && (
            <div className="pt-4 border-t border-border">
              <p className="font-semibold text-text mb-4">Interview Result</p>
              <BadgeAssignmentForm
                onSubmit={handleCompleteSubmit}
                onCancel={() => setShowBadgeForm(false)}
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// Request Card
function RequestCard({ request, onClick }) {
  const getStatusBadge = (status) => {
    const configs = {
      pending: { class: "bg-warning/10 text-warning", icon: Clock },
      accepted: { class: "bg-info/10 text-info", icon: CheckCircle },
      scheduled: { class: "bg-accent/10 text-accent", icon: Calendar },
      "in-progress": { class: "bg-orange-500/10 text-orange-600", icon: Video },
      completed: { class: "bg-success/10 text-success", icon: Award },
      declined: { class: "bg-error/10 text-error", icon: X },
    };
    return configs[status] || configs.pending;
  };

  const statusConfig = getStatusBadge(request.status);
  const StatusIcon = statusConfig.icon;

  return (
    <Card
      className="border border-border hover:border-accent/30 cursor-pointer transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md"
      onClick={onClick}
    >
      <div className="p-5">
        <div className="flex items-start justify-between mb-3">
          <Badge className={statusConfig.class}>
            <StatusIcon className="w-3.5 h-3.5 mr-1.5" />
            {request.status.charAt(0).toUpperCase() + request.status.slice(1)}
          </Badge>
          <ChevronRight className="w-5 h-5 text-text-lighter" />
        </div>

        <h3 className="font-semibold text-text font-display mb-1">
          {request.domain}
        </h3>
        <p className="text-sm text-text-light mb-3">
          {request.studentProfile.name}
        </p>

        {request.preferredDate && (
          <div className="flex items-center gap-2 text-sm text-text-light">
            <Star className="w-4 h-4 text-accent" />
            <span>
              Prefers {new Date(request.preferredDate).toLocaleDateString()}
            </span>
          </div>
        )}

        {request.scheduledDate && (
          <div className="mt-3 pt-3 border-t border-border flex items-center gap-2 text-sm">
            <Calendar className="w-4 h-4 text-accent" />
            <span className="text-text-light">
              {new Date(request.scheduledDate).toLocaleDateString()} at{" "}
              {request.scheduledTime}
            </span>
          </div>
        )}
      </div>
    </Card>
  );
}

// Main Dashboard
export default function InterviewerDashboard() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("pending");
  const [selectedRequest, setSelectedRequest] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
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

  const filteredRequests =
    activeTab === "pending"
      ? pendingRequests
      : assignedRequests.filter((r) => r.status === activeTab);

  const searchedRequests = filteredRequests.filter(
    (r) =>
      r.studentProfile?.name
        ?.toLowerCase()
        .includes(searchQuery.toLowerCase()) ||
      r.domain?.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  return (
    <div className="min-h-screen bg-bg">
      {/* Header */}
      <header className="bg-surface border-b border-border sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center">
                <Briefcase className="w-5 h-5 text-accent" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-text font-display">
                  Interviewer Portal
                </h1>
                <p className="text-xs text-text-light">
                  Skill Verification Dashboard
                </p>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <StatsCard
            title="Pending"
            value={stats?.byStatus?.pending || 0}
            icon={Inbox}
          />
          <StatsCard
            title="Accepted"
            value={stats?.byStatus?.accepted || 0}
            icon={CheckCircle}
          />
          <StatsCard
            title="Completed"
            value={stats?.totalCompleted || 0}
            icon={Award}
            trend="This month"
          />
          <StatsCard
            title="Success Rate"
            value={`${stats?.successRate || 0}%`}
            icon={TrendingUp}
          />
        </div>

        {/* Tabs & Search */}
        <div className="bg-surface rounded-xl border border-border p-4 mb-6">
          <div className="flex flex-col lg:flex-row lg:items-center gap-4">
            <div className="flex flex-wrap gap-2">
              {STATUS_TABS.map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                      activeTab === tab.id
                        ? "bg-accent text-white shadow-sm"
                        : "bg-surface-raised text-text-light hover:bg-surface-secondary"
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <div className="relative flex-1 lg:max-w-md lg:ml-auto">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-text-lighter" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by name or domain..."
                className="w-full bg-surface-raised border border-border rounded-xl pl-12 pr-4 py-3 text-text outline-none focus:border-accent focus:ring-2 focus:ring-accent/20 transition-all"
              />
            </div>
          </div>
        </div>

        {/* Requests Grid */}
        {searchedRequests.length > 0 ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {searchedRequests.map((request) => (
              <RequestCard
                key={request._id}
                request={request}
                onClick={() => setSelectedRequest(request)}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <div className="w-20 h-20 rounded-full bg-surface-raised flex items-center justify-center mx-auto mb-4">
              <Filter className="w-10 h-10 text-text-lighter" />
            </div>
            <h3 className="text-lg font-semibold text-text mb-2">
              No Requests Found
            </h3>
            <p className="text-text-light">
              {searchQuery
                ? "Try adjusting your search"
                : `No ${activeTab} requests`}
            </p>
          </div>
        )}
      </main>

      {/* Detail Modal */}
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
