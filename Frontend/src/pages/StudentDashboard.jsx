import { useEffect, useState } from "react";
import { clsx } from "clsx";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import {
  Dna,
  BadgeCheck,
  FileText,
  ArrowRight,
  Clock,
  Bell,
  Activity,
  Github,
  Linkedin,
  Code2,
  Edit2,
  X,
  Target,
  ChevronRight,
  TrendingUp,
  CheckCircle2,
  Zap,
} from "lucide-react";
import Button from "../components/ui/Button";
import Badge from "../components/ui/Badge";
import Card, {
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "../components/ui/Card";
import { SkeletonCard } from "../components/ui/Skeleton";

function ProfileLinkCard({ icon: Icon, label, username, active, href }) {
  return (
    <Card
      padding="none"
      className={clsx(
        "relative overflow-hidden transition-all duration-200",
        active
          ? "border-border"
          : "border-dashed border-border opacity-60 hover:opacity-100",
      )}
    >
      <div className="p-5 flex flex-col h-full">
        <div className="flex items-center justify-between mb-3">
          <div
            className={clsx(
              "w-10 h-10 rounded-lg flex items-center justify-center border",
              active
                ? "bg-brand-subtle border-brand/10 text-brand"
                : "bg-surface-muted border-border text-text-dim",
            )}
          >
            <Icon className="w-5 h-5" aria-hidden="true" />
          </div>
          {active && (
            <a
              href={href}
              target="_blank"
              rel="noreferrer"
              className="p-1.5 rounded-md hover:bg-surface-muted text-text-dim hover:text-brand transition-colors duration-150"
              aria-label={`Open ${label} profile`}
            >
              <ArrowRight
                className="w-3.5 h-3.5 -rotate-45"
                aria-hidden="true"
              />
            </a>
          )}
        </div>

        <div className="flex-1">
          <h4 className="text-sm font-semibold text-text mb-1">{label}</h4>
          <p className="text-xs text-text-muted">
            {username || "Not connected"}
          </p>
        </div>

        {active && (
          <div className="mt-4 pt-3 border-t border-border flex items-center justify-between">
            <span className="text-xs text-text-dim">Status</span>
            <Badge variant="success" size="sm">
              Connected
            </Badge>
          </div>
        )}
      </div>
    </Card>
  );
}

function ConnectedProfiles({ api, user, setUser }) {
  const [isEditing, setIsEditing] = useState(false);
  const [links, setLinks] = useState({
    github: user?.socialLinks?.github || "",
    linkedin: user?.socialLinks?.linkedin || "",
    leetcode: user?.socialLinks?.leetcode || "",
  });
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (user?.socialLinks) {
      setLinks({
        github: user.socialLinks.github || "",
        linkedin: user.socialLinks.linkedin || "",
        leetcode: user.socialLinks.leetcode || "",
      });
    }
  }, [user]);

  const handleSave = async () => {
    setSaving(true);
    try {
      const { data } = await api.put("/auth/profile", { socialLinks: links });
      if (setUser) setUser(data);
      setIsEditing(false);
    } catch (error) {
      console.error("Failed to update profile", error);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="mt-8">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-base font-semibold text-text font-heading">
            Connected Profiles
          </h2>
          <p className="text-xs text-text-muted mt-0.5">
            Link your developer accounts for richer analytics
          </p>
        </div>
        <Button
          variant={isEditing ? "outline" : "secondary"}
          size="sm"
          onClick={() => setIsEditing(!isEditing)}
          icon={isEditing ? X : Edit2}
          id="toggle-edit-profiles-btn"
        >
          {isEditing ? "Cancel" : "Edit Profiles"}
        </Button>
      </div>

      {isEditing ? (
        <Card className="bg-surface-muted/50 border-none shadow-none">
          <div className="grid sm:grid-cols-3 gap-4">
            {[
              {
                label: "GitHub Username",
                key: "github",
                placeholder: "username",
              },
              {
                label: "LinkedIn ID",
                key: "linkedin",
                placeholder: "in/username",
              },
              {
                label: "LeetCode Username",
                key: "leetcode",
                placeholder: "username",
              },
            ].map((field) => (
              <div key={field.key} className="space-y-1.5">
                <label
                  htmlFor={`profile-${field.key}`}
                  className="text-xs font-medium text-text-muted"
                >
                  {field.label}
                </label>
                <input
                  id={`profile-${field.key}`}
                  className="w-full h-10 bg-white border border-border rounded-lg px-4 text-sm focus:border-brand focus:ring-2 focus:ring-brand/10 outline-none transition-colors duration-150"
                  value={links[field.key]}
                  onChange={(e) =>
                    setLinks({ ...links, [field.key]: e.target.value })
                  }
                  placeholder={field.placeholder}
                  autoComplete="off"
                  name={`profile-${field.key}`}
                />
              </div>
            ))}
          </div>
          <div className="mt-4 flex justify-end">
            <Button
              size="sm"
              onClick={handleSave}
              loading={saving}
              id="save-profiles-btn"
            >
              Save Changes
            </Button>
          </div>
        </Card>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <ProfileLinkCard
            icon={Github}
            label="GitHub"
            username={links.github}
            active={!!links.github}
            href={`https://github.com/${links.github}`}
          />
          <ProfileLinkCard
            icon={Linkedin}
            label="LinkedIn"
            username={links.linkedin}
            active={!!links.linkedin}
            href={`https://linkedin.com/${links.linkedin.startsWith("in/") ? links.linkedin : "in/" + links.linkedin}`}
          />
          <ProfileLinkCard
            icon={Code2}
            label="LeetCode"
            username={links.leetcode}
            active={!!links.leetcode}
            href={`https://leetcode.com/${links.leetcode}`}
          />
        </div>
      )}
    </div>
  );
}

export default function StudentDashboard() {
  const { user, api } = useAuth();
  const [dnaStatus, setDnaStatus] = useState(null);
  const [domainSummary, setDomainSummary] = useState(null);
  const [dashboardStats, setDashboardStats] = useState(null);
  const [localUser, setLocalUser] = useState(user);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const checkDna = async () => {
      try {
        const { data } = await api.get("/career-dna/report");
        if (data.report) {
          setDnaStatus("completed");
          setDomainSummary({
            primaryDomain:
              data.report.domainFit?.primaryDomain || "Not Available",
            confidence: data.report.domainFit?.confidence || 0,
          });
        } else {
          setDnaStatus(data.status === "pending" ? "pending" : "not_started");
        }
      } catch {
        setDnaStatus("not_started");
      }
    };
    checkDna();
  }, [api]);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const { data } = await api.get("/dossier/stats");
        setDashboardStats(data.stats);
      } catch (err) {
        console.error("Failed to fetch dashboard stats:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, [api]);

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto space-y-6">
        <div className="h-8 w-64 skeleton rounded" />
        <div className="h-4 w-80 skeleton rounded" />
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-8 space-y-6">
            <SkeletonCard lines={4} />
            <div className="grid grid-cols-4 gap-4">
              {[1, 2, 3, 4].map((i) => (
                <SkeletonCard key={i} lines={1} />
              ))}
            </div>
          </div>
          <div className="lg:col-span-4 space-y-6">
            <SkeletonCard lines={3} />
            <SkeletonCard lines={2} />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto space-y-8 animate-in fade-in duration-500">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-text font-heading">
            Welcome back, {user?.name?.split(" ")[0]}
          </h1>
          <p className="text-text-muted mt-1 text-sm">
            Here&rsquo;s an overview of your career progress.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="secondary" size="sm" icon={Bell} id="notif-btn">
            Notifications
          </Button>
          <Link to="/dashboard/reports" id="header-progress-link">
            <Button variant="primary" size="sm" icon={TrendingUp}>
              View Progress
            </Button>
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Main column */}
        <div className="lg:col-span-8 space-y-8 order-2 lg:order-1">
          {/* Career DNA hero card */}
          <Card
            id="dna-hero-card"
            className="bg-brand text-white border-brand shadow-lg relative overflow-hidden ring-1 ring-white/10"
          >
            <div
              className="absolute top-0 right-0 p-8 opacity-10 pointer-events-none"
              aria-hidden="true"
            >
              <Zap className="w-32 h-32" />
            </div>
            <CardHeader border={false}>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-8 h-8 rounded-lg bg-white/20 flex items-center justify-center">
                  <Zap className="w-4 h-4 text-white" />
                </div>
                <Badge
                  variant="outline"
                  className="text-white border-white/30 bg-white/10"
                >
                  {dnaStatus === "completed" ? "Completed" : "Action Required"}
                </Badge>
              </div>
              <CardTitle className="text-white text-xl">
                Domain Alignment
              </CardTitle>
              <CardDescription className="text-white/80 max-w-sm">
                Understand your professional fingerprint and domain
                compatibility.
              </CardDescription>
            </CardHeader>
            <CardContent>
              {dnaStatus === "completed" ? (
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-white/10 rounded-lg p-3 border border-white/10">
                      <p className="text-[10px] text-white/50 uppercase tracking-widest font-bold mb-1">
                        Primary Domain
                      </p>
                      <p className="text-sm font-bold truncate">
                        {domainSummary?.primaryDomain}
                      </p>
                    </div>
                    <div className="bg-white/10 rounded-lg p-3 border border-white/10">
                      <p className="text-[10px] text-white/50 uppercase tracking-widest font-bold mb-1">
                        Confidence
                      </p>
                      <p className="text-sm font-bold font-tabular">
                        {domainSummary?.confidence}%
                      </p>
                    </div>
                  </div>
                  <Link
                    to="/dashboard/career-dna"
                    id="dashboard-dna-report-link"
                  >
                    <Button
                      variant="secondary"
                      size="md"
                      className="w-full bg-white text-brand hover:bg-white/95 border-none font-bold"
                      iconRight={ChevronRight}
                    >
                      View Full Report
                    </Button>
                  </Link>
                </div>
              ) : (
                <Link
                  to="/dashboard/career-dna/questions"
                  id="dashboard-start-dna-link"
                >
                  <Button
                    variant="secondary"
                    size="md"
                    className="w-full bg-white text-brand hover:bg-white/95 border-none font-bold"
                    iconRight={ArrowRight}
                  >
                    Identify DNA
                  </Button>
                </Link>
              )}
            </CardContent>
          </Card>

          {/* Quick stats grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {[
              {
                label: "Readiness",
                value: `${dashboardStats?.readinessScore || 0}%`,
                icon: Target,
              },
              {
                label: "Activities",
                value: dashboardStats?.recentActivities?.length || 0,
                icon: Activity,
              },
              {
                label: "Skills",
                value: dashboardStats?.skillVerifications?.length || 0,
                icon: BadgeCheck,
              },
              {
                label: "Insights",
                value: dashboardStats?.curriculumInsight?.completed
                  ? "Ready"
                  : "Pending",
                icon: FileText,
              },
            ].map((stat, i) => (
              <Card
                key={i}
                padding="sm"
                className="flex flex-col items-center justify-center text-center py-5"
              >
                <div className="w-10 h-10 rounded-lg bg-surface-muted border border-border flex items-center justify-center text-text-muted mb-4">
                  <stat.icon className="w-4 h-4" aria-hidden="true" />
                </div>
                <p className="text-xs font-semibold text-text-muted mb-1">
                  {stat.label}
                </p>
                <p className="text-xl font-bold text-text leading-tight font-tabular">
                  {stat.value}
                </p>
              </Card>
            ))}
          </div>

          {/* Recent activity section */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-base font-semibold text-text font-heading">
                Recent Activity
              </h2>
              <Link
                to="/dashboard/reports"
                id="view-all-activity-link"
                className="text-sm font-medium text-brand hover:text-brand-hover transition-colors duration-150"
              >
                View All
              </Link>
            </div>

            <Card padding="none">
              <div className="divide-y divide-border">
                {!dashboardStats?.recentActivities?.length ? (
                  <div className="p-12 text-center">
                    <Activity
                      className="w-8 h-8 text-text-dim mx-auto mb-3"
                      aria-hidden="true"
                    />
                    <p className="text-sm text-text-muted">
                      No activity recorded yet.
                    </p>
                  </div>
                ) : (
                  dashboardStats.recentActivities
                    .slice(0, 4)
                    .map((activity, i) => (
                      <div
                        key={i}
                        className="px-6 py-4 flex items-center justify-between hover:bg-surface-muted/30 transition-colors duration-150 group"
                      >
                        <div className="flex items-center gap-4 min-w-0">
                          <div className="w-9 h-9 rounded-lg bg-surface-muted border border-border flex items-center justify-center text-brand shrink-0 group-hover:bg-brand-subtle transition-colors">
                            <Activity className="w-4 h-4" aria-hidden="true" />
                          </div>
                          <div className="min-w-0">
                            <p className="text-sm font-semibold text-text truncate">
                              {activity.title}
                            </p>
                            <p className="text-xs text-text-muted truncate">
                              {activity.description}
                            </p>
                          </div>
                        </div>
                        <span className="text-xs font-mono text-text-dim shrink-0 ml-4 font-tabular">
                          {new Intl.DateTimeFormat(undefined, {
                            month: "short",
                            day: "numeric",
                          }).format(new Date(activity.date))}
                        </span>
                      </div>
                    ))
                )}
              </div>
            </Card>
          </div>

          <ConnectedProfiles
            api={api}
            user={localUser}
            setUser={setLocalUser}
          />
        </div>

        {/* Sidebar column */}
        <div className="lg:col-span-4 space-y-6 order-1 lg:order-2">
          {/* Readiness gauge */}
          <Card className="text-center">
            <CardHeader border={false} className="mb-2">
              <CardTitle className="text-sm">Technical Readiness</CardTitle>
            </CardHeader>
            <div className="relative w-32 h-32 mx-auto mb-4 flex items-center justify-center">
              <svg className="w-full h-full -rotate-90" aria-hidden="true">
                <circle
                  cx="64"
                  cy="64"
                  r="58"
                  stroke="currentColor"
                  strokeWidth="8"
                  fill="transparent"
                  className="text-surface-muted"
                />
                <circle
                  cx="64"
                  cy="64"
                  r="58"
                  stroke="currentColor"
                  strokeWidth="8"
                  fill="transparent"
                  strokeDasharray={364.4}
                  strokeDashoffset={
                    364.4 * (1 - (dashboardStats?.readinessScore || 0) / 100)
                  }
                  className="text-brand transition-all duration-1000"
                  strokeLinecap="round"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-2xl font-semibold font-mono font-tabular text-text">
                  {dashboardStats?.readinessScore || 0}%
                </span>
                <span className="text-xs text-text-dim">Score</span>
              </div>
            </div>
            <p className="text-xs text-text-muted px-4 leading-relaxed">
              {(dashboardStats?.readinessScore || 0) >= 70
                ? "Excellent progress. You are in the top 10% of candidates."
                : "Complete more assessments to increase your score."}
            </p>
            <div className="mt-6 px-4 pb-2">
              <Link to="/dashboard/reports" id="sidebar-analytics-link">
                <Button
                  variant="secondary"
                  className="w-full bg-white text-text border-border hover:bg-surface-muted font-bold"
                  size="sm"
                  iconRight={ChevronRight}
                >
                  Full Analytics
                </Button>
              </Link>
            </div>
          </Card>

          {/* Recommendations from Career DNA */}
          <Card id="recommendations-sidebar-card">
            <CardHeader border={false}>
              <CardTitle className="text-sm">Strategic Focus</CardTitle>
            </CardHeader>
            <div className="space-y-3">
              {dashboardStats?.careerDna?.primaryDomain ? (
                <>
                  <div className="p-3 bg-surface-muted border border-border rounded-lg group hover:border-brand/30 transition-colors duration-150">
                    <div className="flex items-center justify-between mb-2">
                      <Badge variant="primary" size="sm">
                        Primary
                      </Badge>
                      <span className="text-xs font-medium text-text font-tabular">
                        {dashboardStats.careerDna.confidence}% Match
                      </span>
                    </div>
                    <h4 className="text-sm font-semibold text-text mb-1">
                      {dashboardStats.careerDna.primaryDomain}
                    </h4>
                    <Link
                      to="/dashboard/reports"
                      className="text-xs font-medium text-brand flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity duration-150"
                    >
                      View Details{" "}
                      <ChevronRight className="w-3 h-3" aria-hidden="true" />
                    </Link>
                  </div>
                  {dashboardStats.careerDna.secondaryDomains
                    ?.slice(0, 1)
                    .map((domain, i) => (
                      <div
                        key={i}
                        className="p-3 border border-border rounded-lg"
                      >
                        <div className="flex items-center justify-between mb-2">
                          <Badge variant="neutral" size="sm">
                            Secondary
                          </Badge>
                        </div>
                        <h4 className="text-sm font-semibold text-text">
                          {domain}
                        </h4>
                      </div>
                    ))}
                </>
              ) : (
                <div className="py-8 text-center border border-dashed border-border rounded-xl">
                  <Target
                    className="w-5 h-5 text-text-dim mx-auto mb-2"
                    aria-hidden="true"
                  />
                  <p className="text-xs text-text-muted px-4 font-medium">
                    Complete mapping to unlock domain insights.
                  </p>
                </div>
              )}
            </div>
          </Card>

          {/* Verification CTA */}
          <Card className="bg-text border-text text-white shadow-lg overflow-hidden relative">
            <div className="absolute top-0 right-0 p-4 opacity-10 rotate-12 pointer-events-none">
              <CheckCircle2 className="w-20 h-20" />
            </div>
            <div className="relative z-10 flex items-start gap-4">
              <div className="w-9 h-9 rounded-lg bg-brand flex items-center justify-center shrink-0">
                <CheckCircle2
                  className="w-5 h-5 text-white"
                  aria-hidden="true"
                />
              </div>
              <div className="flex-1 min-w-0">
                <h4 className="text-sm font-bold text-white">
                  Skill Verification
                </h4>
                <p className="text-xs text-white/70 mt-1 leading-relaxed">
                  Validate your technical skills to unlock institutional
                  endorsements.
                </p>
                <Link
                  to="/dashboard/skill-verification"
                  id="sidebar-verify-link"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-brand-light mt-4 hover:text-white transition-all ring-1 ring-brand-light/20 px-2 py-1 rounded-md bg-brand-light/5"
                >
                  Verify Now{" "}
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
