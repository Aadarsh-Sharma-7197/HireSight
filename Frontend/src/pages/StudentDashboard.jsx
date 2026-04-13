import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import {
  Dna,
  BadgeCheck,
  FileText,
  ArrowRight,
  CheckCircle2,
  Clock,
  Bell,
  MoreVertical,
  Activity,
  Users,
  Github,
  Linkedin,
  Code2,
  Edit2,
  Check,
  X,
} from "lucide-react";
import Button from "../components/ui/Button";
import Badge from "../components/ui/Badge";

function ConnectedProfiles({ api, user, setUser }) {
  const [isEditing, setIsEditing] = useState(false);
  const [links, setLinks] = useState({
    github: user?.socialLinks?.github || "",
    linkedin: user?.socialLinks?.linkedin || "",
    leetcode: user?.socialLinks?.leetcode || "",
  });

  const [githubData, setGithubData] = useState(null);
  const [leetcodeData, setLeetcodeData] = useState(null);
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

  useEffect(() => {
    const fetchGithub = async () => {
      if (!links.github) {
        setGithubData(null);
        return;
      }
      try {
        const res = await fetch(`https://api.github.com/users/${links.github}`);
        if (res.ok) {
          const data = await res.json();
          setGithubData(data);
        } else {
          setGithubData(null);
        }
      } catch {
        setGithubData(null);
      }
    };
    fetchGithub();
  }, [links.github, isEditing]);

  useEffect(() => {
    const fetchLeetcode = async () => {
      if (!links.leetcode) {
        setLeetcodeData(null);
        return;
      }
      try {
        const res = await fetch(
          `https://leetcode-stats-api.herokuapp.com/${links.leetcode}`,
        );
        if (res.ok) {
          const data = await res.json();
          if (data.status === "success") {
            setLeetcodeData(data);
          } else {
            setLeetcodeData(null);
          }
        } else {
          setLeetcodeData(null);
        }
      } catch {
        setLeetcodeData(null);
      }
    };
    fetchLeetcode();
  }, [links.leetcode, isEditing]);

  const handleSave = async () => {
    setSaving(true);
    try {
      const { data } = await api.put("/auth/profile", { socialLinks: links });
      if (setUser) setUser(data); // update global context if possible, or just local
      setIsEditing(false);
    } catch (error) {
      console.error("Failed to update profile", error);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="mt-10">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-text font-display">
          Linked Profiles
        </h2>
        {!isEditing ? (
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setIsEditing(true)}
            icon={Edit2}
            className="py-1 px-2 text-xs"
          >
            Edit Connections
          </Button>
        ) : (
          <div className="flex gap-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsEditing(false)}
              icon={X}
              className="py-1 px-2 text-xs"
            >
              Cancel
            </Button>
            <Button
              variant="primary"
              size="sm"
              onClick={handleSave}
              loading={saving}
              icon={Check}
              className="py-1 px-2 text-xs"
            >
              Save
            </Button>
          </div>
        )}
      </div>

      {isEditing ? (
        <div className="grid gap-4 bg-surface border border-border rounded-2xl p-5">
          <div className="space-y-4">
            <div>
              <label className="text-xs font-semibold text-text-lighter uppercase tracking-wider mb-1 block">
                GitHub Username
              </label>
              <div className="flex items-center bg-bg border border-border rounded-lg overflow-hidden">
                <div className="px-3 py-2 text-text-lighter border-r border-border bg-surface">
                  <Github className="w-4 h-4" />
                </div>
                <input
                  value={links.github}
                  onChange={(e) =>
                    setLinks({ ...links, github: e.target.value })
                  }
                  placeholder="e.g. torvalds"
                  className="flex-1 bg-transparent px-3 py-2 text-sm text-text outline-none focus:bg-surface-secondary"
                />
              </div>
            </div>
            <div>
              <label className="text-xs font-semibold text-text-lighter uppercase tracking-wider mb-1 block">
                LinkedIn Username
              </label>
              <div className="flex items-center bg-bg border border-border rounded-lg overflow-hidden">
                <div className="px-3 py-2 text-text-lighter border-r border-border bg-surface">
                  <Linkedin className="w-4 h-4" />
                </div>
                <input
                  value={links.linkedin}
                  onChange={(e) =>
                    setLinks({ ...links, linkedin: e.target.value })
                  }
                  placeholder="e.g. in/johndoe"
                  className="flex-1 bg-transparent px-3 py-2 text-sm text-text outline-none focus:bg-surface-secondary"
                />
              </div>
            </div>
            <div>
              <label className="text-xs font-semibold text-text-lighter uppercase tracking-wider mb-1 block">
                LeetCode Username
              </label>
              <div className="flex items-center bg-bg border border-border rounded-lg overflow-hidden">
                <div className="px-3 py-2 text-text-lighter border-r border-border bg-surface">
                  <Code2 className="w-4 h-4" />
                </div>
                <input
                  value={links.leetcode}
                  onChange={(e) =>
                    setLinks({ ...links, leetcode: e.target.value })
                  }
                  placeholder="e.g. johndoe"
                  className="flex-1 bg-transparent px-3 py-2 text-sm text-text outline-none focus:bg-surface-secondary"
                />
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {/* GITHUB */}
          <div className="border border-border bg-surface rounded-2xl p-5 flex flex-col items-center justify-center text-center relative overflow-hidden group hover:border-text/20 transition-all duration-300">
            {links.github ? (
              <>
                <a
                  href={`https://github.com/${links.github}`}
                  target="_blank"
                  rel="noreferrer"
                  className="absolute top-2 right-2 p-1.5 rounded-full hover:bg-surface-secondary text-text-lighter hover:text-text transition-colors z-20"
                >
                  <ArrowRight className="w-3 h-3 -rotate-45" />
                </a>
                {githubData?.avatar_url ? (
                  <img
                    src={githubData.avatar_url}
                    alt="github avatar"
                    className="w-12 h-12 rounded-full mb-3 border border-border"
                  />
                ) : (
                  <Github className="w-8 h-8 text-text mb-3" />
                )}
                <h4 className="font-semibold text-text">
                  {githubData?.name || links.github}
                </h4>
                <p className="text-text-lighter text-xs mb-2">
                  @{links.github}
                </p>
                {githubData ? (
                  <div className="flex gap-4 mt-2 text-xs text-text-light font-mono">
                    <div className="flex flex-col items-center">
                      <span className="font-bold text-text text-sm">
                        {githubData.public_repos}
                      </span>
                      <span className="text-[10px] uppercase tracking-wider opacity-80">
                        Repos
                      </span>
                    </div>
                    <div className="flex flex-col items-center">
                      <span className="font-bold text-text text-sm">
                        {githubData.followers}
                      </span>
                      <span className="text-[10px] uppercase tracking-wider opacity-80">
                        Followers
                      </span>
                    </div>
                  </div>
                ) : (
                  <div className="mt-2 text-xs text-text-light font-mono px-3 py-1 bg-surface-secondary rounded border border-border">
                    Linked
                  </div>
                )}
                <a
                  href={`https://github.com/${links.github}`}
                  target="_blank"
                  rel="noreferrer"
                  className="absolute inset-0 z-10"
                />
              </>
            ) : (
              <>
                <Github className="w-8 h-8 text-text-lighter mb-3 opacity-50" />
                <h4 className="font-medium text-text-lighter mb-1">GitHub</h4>
                <p className="text-xs text-text-lighter/60">Not connected</p>
              </>
            )}
          </div>

          {/* LINKEDIN */}
          <div className="border border-border bg-surface rounded-2xl p-5 flex flex-col items-center justify-center text-center relative overflow-hidden group hover:border-text/20 transition-all duration-300">
            {links.linkedin ? (
              <>
                <a
                  href={`https://linkedin.com/${links.linkedin.startsWith("in/") ? links.linkedin : "in/" + links.linkedin}`}
                  target="_blank"
                  rel="noreferrer"
                  className="absolute top-2 right-2 p-1.5 rounded-full hover:bg-surface-secondary text-text-lighter hover:text-text transition-colors z-20"
                >
                  <ArrowRight className="w-3 h-3 -rotate-45" />
                </a>
                <div className="w-12 h-12 rounded-full bg-[#0A66C2]/10 text-[#0A66C2] flex items-center justify-center mb-3">
                  <Linkedin className="w-6 h-6" />
                </div>
                <h4 className="font-semibold text-text">LinkedIn Profile</h4>
                <p className="text-text-lighter text-xs mb-2 truncate max-w-full px-2">
                  {links.linkedin}
                </p>
                <div className="mt-2 text-[10px] text-text-light font-mono px-3 py-1 bg-surface-secondary rounded-full border border-border flex items-center gap-1.5 uppercase font-semibold">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>{" "}
                  Identity Linked
                </div>
                <a
                  href={`https://linkedin.com/${links.linkedin.startsWith("in/") ? links.linkedin : "in/" + links.linkedin}`}
                  target="_blank"
                  rel="noreferrer"
                  className="absolute inset-0 z-10"
                />
              </>
            ) : (
              <>
                <Linkedin className="w-8 h-8 text-text-lighter mb-3 opacity-50" />
                <h4 className="font-medium text-text-lighter mb-1">LinkedIn</h4>
                <p className="text-xs text-text-lighter/60">Not connected</p>
              </>
            )}
          </div>

          {/* LEETCODE */}
          <div className="border border-border bg-surface rounded-2xl p-5 flex flex-col items-center justify-center text-center relative overflow-hidden group hover:border-text/20 transition-all duration-300">
            {links.leetcode ? (
              <>
                <a
                  href={`https://leetcode.com/${links.leetcode}`}
                  target="_blank"
                  rel="noreferrer"
                  className="absolute top-2 right-2 p-1.5 rounded-full hover:bg-surface-secondary text-text-lighter hover:text-text transition-colors z-20"
                >
                  <ArrowRight className="w-3 h-3 -rotate-45" />
                </a>
                <div className="w-12 h-12 rounded-full bg-[#FFA116]/10 text-[#FFA116] flex items-center justify-center mb-3">
                  <Code2 className="w-6 h-6" />
                </div>
                <h4 className="font-semibold text-text">{links.leetcode}</h4>
                <p className="text-text-lighter text-xs mb-2">LeetCode Core</p>
                {leetcodeData && leetcodeData.status !== "error" ? (
                  <div className="flex gap-2 mt-2 text-[10px] text-text-light font-mono bg-surface-secondary rounded p-1.5 border border-border w-full justify-between px-2 uppercase tracking-wide">
                    <div className="flex flex-col items-center border-r border-border pr-2 w-1/3">
                      <div className="font-bold text-[#00B8A3] text-sm">
                        {leetcodeData.easySolved || 0}
                      </div>
                      Easy
                    </div>
                    <div className="flex flex-col items-center border-r border-border pr-2 w-1/3">
                      <div className="font-bold text-[#FFC01E] text-sm">
                        {leetcodeData.mediumSolved || 0}
                      </div>
                      Med
                    </div>
                    <div className="flex flex-col items-center w-1/3">
                      <div className="font-bold text-[#FF375F] text-sm">
                        {leetcodeData.hardSolved || 0}
                      </div>
                      Hard
                    </div>
                  </div>
                ) : (
                  <div className="mt-2 text-xs text-text-light font-mono px-3 py-1 bg-surface-secondary rounded border border-border">
                    {leetcodeData
                      ? "User data hidden/invalid"
                      : "Loading stats..."}
                  </div>
                )}
                <a
                  href={`https://leetcode.com/${links.leetcode}`}
                  target="_blank"
                  rel="noreferrer"
                  className="absolute inset-0 z-10"
                />
              </>
            ) : (
              <>
                <Code2 className="w-8 h-8 text-text-lighter mb-3 opacity-50" />
                <h4 className="font-medium text-text-lighter mb-1">LeetCode</h4>
                <p className="text-xs text-text-lighter/60">Not connected</p>
              </>
            )}
          </div>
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
            secondaryDomains: data.report.domainFit?.secondaryDomains || [],
          });
        } else {
          setDnaStatus(data.status === "pending" ? "pending" : "not_started");
          setDomainSummary(null);
        }
      } catch {
        setDnaStatus("not_started");
        setDomainSummary(null);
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
      }
    };
    fetchStats();
  }, [api]);

  const stats = [
    {
      label: "Career DNA",
      value: dashboardStats?.careerDna?.completed ? "Synchronized" : "Pending",
      icon: dashboardStats?.careerDna?.completed ? CheckCircle2 : Clock,
      active: dashboardStats?.careerDna?.completed || false,
    },
    {
      label: "Curriculum",
      value: dashboardStats?.curriculumInsight?.completed
        ? "Analyzed"
        : "Pending",
      icon: dashboardStats?.curriculumInsight?.completed ? CheckCircle2 : Clock,
      active: dashboardStats?.curriculumInsight?.completed || false,
    },
    {
      label: "Activities",
      value: dashboardStats?.recentActivities?.length
        ? `${dashboardStats.recentActivities.length} Logged`
        : "—",
      icon: Activity,
      active: dashboardStats?.recentActivities?.length > 0,
    },
    {
      label: "Readiness Index",
      value: dashboardStats?.readinessScore
        ? `${dashboardStats.readinessScore}%`
        : "N/A",
      icon: FileText,
      active: dashboardStats?.readinessScore > 0,
    },
  ];

  return (
    <div className="min-h-screen bg-bg flex justify-center w-full px-2 sm:px-6 py-6">
      <div className="max-w-7xl w-full grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-8">
        {/* MAIN COLUMN */}
        <div className="flex flex-col">
          {/* Hero Banner */}
          <div className="bg-white border border-border rounded-2xl p-6 sm:p-7 text-text mb-8 relative overflow-hidden">
            {/* Subtle light flares */}
            <div className="absolute top-0 right-0 w-100 h-100 bg-accent/10 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/4 pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-75 h-75 bg-surface-secondary rounded-full blur-[60px] translate-y-1/2 -translate-x-1/2 pointer-events-none" />

            <div className="relative z-10 max-w-xl">
              <p className="text-text-lighter font-mono text-[10px] tracking-[0.2em] uppercase mb-2.5">
                Core Subsystem
              </p>
              <h2 className="text-2xl sm:text-[1.75rem] font-bold font-display tracking-tight mb-3 leading-tight text-text">
                Sharpen Your Trajectory with Career DNA
              </h2>
              <p className="text-text-light text-sm mb-5 max-w-lg leading-relaxed">
                Map your cognitive patterns and uncover the technical domains
                you were naturally built to excel in.
              </p>

              {dnaStatus === "completed" && domainSummary && (
                <div className="mb-5 rounded-lg border border-border bg-surface-secondary px-3.5 py-2.5">
                  <p className="text-[10px] uppercase tracking-[0.18em] text-text-lighter font-mono">
                    Suggested Domain
                  </p>
                  <p className="mt-1 text-base sm:text-lg font-semibold text-text font-display leading-snug">
                    {domainSummary.primaryDomain}
                  </p>
                  <p className="text-xs text-text-light mt-0.5">
                    Confidence: {domainSummary.confidence}%
                  </p>
                </div>
              )}

              <Link to="/dashboard/career-dna">
                <Button variant="primary" className="text-sm px-4 py-2">
                  {dnaStatus === "completed" ? "View Career DNA" : "Start Now"}{" "}
                  <ArrowRight className="w-4 h-4 ml-1" />
                </Button>
              </Link>
            </div>
          </div>

          {/* Horizontal Stats Row */}
          <div className="flex flex-wrap gap-4 mb-10">
            {stats.map((stat, i) => (
              <div
                key={i}
                className="flex-1 min-w-35 bg-surface-secondary rounded-full border border-border px-4 py-2.5 flex items-center gap-3"
              >
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${stat.active ? "bg-accent/10 text-accent" : "bg-surface text-text-lighter border border-border"}`}
                >
                  <stat.icon className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-[10px] text-text-lighter font-mono uppercase tracking-wider">
                    {stat.label}
                  </p>
                  <p className="text-sm font-semibold text-text">
                    {stat.value}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <ConnectedProfiles
            api={api}
            user={localUser}
            setUser={setLocalUser}
          />

          {/* Lower section table placeholder */}
          <div className="mt-10">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-text font-display">
                Your Activity
              </h2>
              <Link
                to="/dashboard/reports"
                className="text-xs text-accent font-medium cursor-pointer hover:underline"
              >
                See all
              </Link>
            </div>
            {!dashboardStats?.recentActivities ||
            dashboardStats.recentActivities.length === 0 ? (
              <div className="w-full border border-border rounded-xl bg-surface p-6 flex flex-col items-center justify-center text-center min-h-37.5">
                <Activity className="w-6 h-6 text-text-lighter mb-2" />
                <p className="text-sm text-text-light">
                  No recent activity found. Start with Career DNA!
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                {dashboardStats.recentActivities
                  .slice(0, 5)
                  .map((activity, i) => (
                    <div
                      key={i}
                      className="flex items-start gap-4 p-4 bg-surface border border-border rounded-xl"
                    >
                      <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center shrink-0">
                        <Activity className="w-5 h-5 text-accent" />
                      </div>
                      <div className="flex-1">
                        <p className="font-semibold text-text text-sm">
                          {activity.title}
                        </p>
                        {activity.description && (
                          <p className="text-xs text-text-light mt-1">
                            {activity.description}
                          </p>
                        )}
                        <p className="text-xs text-text-lighter mt-1">
                          {new Date(activity.date).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                  ))}
              </div>
            )}
          </div>
        </div>

        {/* RIGHT SIDEBAR COLUMN */}
        <div className="hidden lg:flex flex-col border-l border-border pl-8 py-2 border-dashed">
          <div className="flex items-center justify-end gap-5 mb-10">
            <div className="relative">
              <Bell className="w-5 h-5 text-text-light" />
              <div className="absolute top-0 right-0 w-2 h-2 bg-accent rounded-full border border-surface" />
            </div>
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-surface border border-border flex items-center justify-center overflow-hidden">
                <span className="text-sm font-bold text-text">
                  {user?.name?.charAt(0).toUpperCase()}
                </span>
              </div>
              <div className="flex items-center gap-1">
                <span className="text-sm font-medium text-text">
                  {user?.name?.split(" ")[0]}
                </span>
              </div>
            </div>
          </div>

          <div className="mb-6 flex items-center justify-between">
            <h3 className="font-semibold text-text">Statistic</h3>
            <MoreVertical className="w-4 h-4 text-text-lighter" />
          </div>

          <div className="flex flex-col items-center mb-8">
            {/* Circular Chart */}
            <div className="w-32 h-32 rounded-full border-[6px] border-surface-secondary border-t-accent border-r-accent flex items-center justify-center mb-4 relative">
              <div className="absolute -top-1 -right-1 bg-accent text-white text-[10px] font-bold px-1.5 rounded-full border-2 border-surface">
                {dashboardStats?.readinessScore || 0}%
              </div>
              <div className="w-20 h-20 bg-surface border border-border rounded-full flex items-center justify-center">
                <span className="text-2xl font-bold font-mono text-text">
                  {dashboardStats?.readinessScore || 0}%
                </span>
              </div>
            </div>
            <h4 className="font-bold text-text font-display text-lg mb-1">
              Good Morning {user?.name?.split(" ")[0]}{" "}
              <span role="img" aria-label="fire">
                🔥
              </span>
            </h4>
            <p className="text-xs text-text-light text-center px-4">
              {dashboardStats?.readinessScore >= 70
                ? "Great progress! Keep it up!"
                : dashboardStats?.readinessScore >= 40
                  ? "You're making progress. Keep going!"
                  : "Start your assessments to boost readiness!"}
            </p>
          </div>

          {/* Chart Placeholder Box */}
          <div className="w-full h-32 border border-border border-dashed rounded-xl flex items-center justify-center mb-10 bg-surface-secondary/30">
            <div className="flex items-end gap-3 h-16">
              <div className="w-6 bg-accent/20 rounded-t h-[40%]" />
              <div className="w-6 bg-accent/40 rounded-t h-[70%]" />
              <div className="w-6 bg-accent rounded-t h-full" />
              <div className="w-6 bg-accent/20 rounded-t h-[30%]" />
            </div>
          </div>

          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-text">Suggested Paths</h3>
            <div className="w-6 h-6 rounded-full border border-border flex items-center justify-center">
              <span className="text-text-lighter text-xs">+</span>
            </div>
          </div>

          <div className="flex flex-col gap-3">
            {dashboardStats?.careerDna?.primaryDomain ? (
              <>
                <div className="flex items-center justify-between p-3 border border-border rounded-xl">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-surface-secondary flex items-center justify-center">
                      <Users className="w-4 h-4 text-text-lighter" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-text mt-1">
                        {dashboardStats.careerDna.primaryDomain}
                      </p>
                      <p className="text-[10px] text-text-light uppercase tracking-widest font-mono">
                        Your Primary Domain
                      </p>
                    </div>
                  </div>
                  <span className="text-xs font-semibold text-accent border border-accent/20 bg-accent/5 px-2 py-1 rounded-lg">
                    {dashboardStats.careerDna.confidence}%
                  </span>
                </div>
                {dashboardStats.careerDna.secondaryDomains
                  ?.slice(0, 2)
                  .map((domain, i) => (
                    <div
                      key={i}
                      className="flex items-center justify-between p-3 border border-border rounded-xl"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-surface-secondary flex items-center justify-center">
                          <Users className="w-4 h-4 text-text-lighter" />
                        </div>
                        <div>
                          <p className="text-sm font-medium text-text mt-1">
                            {domain}
                          </p>
                          <p className="text-[10px] text-text-light uppercase tracking-widest font-mono">
                            Alternative Path
                          </p>
                        </div>
                      </div>
                      <span className="text-xs font-semibold text-text-lighter border border-border bg-surface-secondary px-2 py-1 rounded-lg">
                        Explore
                      </span>
                    </div>
                  ))}
              </>
            ) : (
              <div className="text-center py-8">
                <p className="text-sm text-text-lighter">
                  Complete Career DNA to see suggested paths
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
