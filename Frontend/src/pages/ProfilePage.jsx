import { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import {
  Mail,
  Edit2,
  Check,
  X,
  Plus,
  Github,
  Linkedin,
  Code2,
  ExternalLink,
  Briefcase,
  Trash2,
  Building2,
  GraduationCap,
  Calendar,
  ShieldCheck,
  User,
  ChevronRight,
  Info,
  Award,
  Trophy,
} from "lucide-react";
import Card, {
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "../components/ui/Card";
import Badge from "../components/ui/Badge";
import Button from "../components/ui/Button";
import Input from "../components/ui/Input";
import DashboardHeader from "../components/dashboard/DashboardHeader";

/**
 * Premium SaaS Social Profile Link component.
 */
// eslint-disable-next-line no-unused-vars
function SocialProfileLink({ platform, username, icon: Icon, link, stats }) {
  if (!username) return null;
  return (
    <a
      href={link}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex flex-col p-4 bg-white border border-border rounded-xl hover:border-brand/30 transition-all hover:shadow-md"
    >
      <div className="flex items-center justify-between mb-4">
        <div className="w-10 h-10 rounded-lg bg-surface-muted border border-border flex items-center justify-center text-text-muted transition-colors group-hover:text-brand">
          <Icon className="w-5 h-5" />
        </div>
        <ExternalLink className="w-3.5 h-3.5 text-text-dim opacity-0 group-hover:opacity-100 transition-opacity" />
      </div>
      <div>
        <p className="text-[10px] font-semibold text-text-dim uppercase tracking-wider mb-1">
          {platform}
        </p>
        <p className="text-sm font-semibold text-text truncate">@{username}</p>
      </div>
      {stats && (
        <div className="mt-4 pt-4 border-t border-border flex items-center gap-4">
          {stats.map((stat, i) => (
            <div key={i}>
              <p className="text-[10px] font-semibold text-text-dim uppercase tracking-wide">
                {stat.label}
              </p>
              <p className="text-xs font-bold text-text font-tabular">
                {stat.value}
              </p>
            </div>
          ))}
        </div>
      )}
    </a>
  );
}

export default function ProfilePage() {
  const { user, setUser, api } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [githubData, setGithubData] = useState(null);
  const [leetcodeData, setLeetcodeData] = useState(null);
  const [earnedBadges, setEarnedBadges] = useState([]);

  const [formData, setFormData] = useState({
    name: user?.name || "",
    college: user?.college || "",
    branch: user?.branch || "",
    year: user?.year || 1,
    semester: user?.semester || 1,
    phone: user?.phone || "",
    bio: user?.bio || "",
    skills: user?.skills || [],
    socialLinks: {
      github: user?.socialLinks?.github || "",
      linkedin: user?.socialLinks?.linkedin || "",
      leetcode: user?.socialLinks?.leetcode || "",
    },
  });

  const [newSkill, setNewSkill] = useState("");

  useEffect(() => {
    const fetchGithub = async () => {
      if (!formData.socialLinks.github) return;
      try {
        const res = await fetch(
          `https://api.github.com/users/${formData.socialLinks.github}`,
        );
        if (res.ok) {
          const data = await res.json();
          setGithubData({
            repos: data.public_repos,
            followers: data.followers,
          });
        }
      } catch {
        setGithubData(null);
      }
    };

    const fetchLeetcode = async () => {
      if (!formData.socialLinks.leetcode) return;
      try {
        const res = await fetch(
          `https://leetcode-stats-api.herokuapp.com/${formData.socialLinks.leetcode}`,
        );
        if (res.ok) {
          const data = await res.json();
          if (data.status === "success") {
            setLeetcodeData({
              solved: data.totalSolved,
              ranking: data.ranking,
            });
          }
        }
      } catch {
        setLeetcodeData(null);
      }
    };

    fetchGithub();
    fetchLeetcode();
  }, [formData.socialLinks.github, formData.socialLinks.leetcode]);

  // Fetch earned badges from skill verification
  useEffect(() => {
    const fetchBadges = async () => {
      try {
        const { data } = await api.get("/skill-verification/my-badges");
        setEarnedBadges(data.badges || []);
      } catch (error) {
        console.error("Failed to fetch earned badges:", error);
      }
    };
    if (api) fetchBadges();
  }, [api]);

  if (!user) return null;

  const joinDate = user.createdAt
    ? new Intl.DateTimeFormat(undefined, {
        month: "long",
        year: "numeric",
      }).format(new Date(user.createdAt))
    : "Recently joined";

  const handleSave = async () => {
    setSaving(true);
    try {
      const { data } = await api.put("/auth/profile", formData);
      if (setUser) setUser(data);
      setIsEditing(false);
    } catch (error) {
      console.error("Failed to update profile:", error);
    } finally {
      setSaving(false);
    }
  };

  const addSkill = () => {
    if (newSkill.trim() && !formData.skills.includes(newSkill.trim())) {
      setFormData({
        ...formData,
        skills: [...formData.skills, newSkill.trim()],
      });
      setNewSkill("");
    }
  };

  const removeSkill = (s) =>
    setFormData({
      ...formData,
      skills: formData.skills.filter((i) => i !== s),
    });

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      <DashboardHeader
        title="Account Settings"
        subtitle="Manage your identity and professional presence across the HireSight ecosystem."
        badge="Profile"
        icon={User}
        actions={
          !isEditing ? (
            <Button onClick={() => setIsEditing(true)} icon={Edit2} size="sm">
              Edit Profile
            </Button>
          ) : (
            <div className="flex gap-2">
              <Button
                onClick={() => setIsEditing(false)}
                variant="secondary"
                size="sm"
              >
                Cancel
              </Button>
              <Button
                onClick={handleSave}
                loading={saving}
                size="sm"
                icon={Check}
              >
                Save Changes
              </Button>
            </div>
          )
        }
      />

      <div className="grid lg:grid-cols-12 gap-8 items-start animate-in fade-in duration-500">
        {/* Left Column: Personal Info */}
        <div className="lg:col-span-8 space-y-8">
          <Card padding="none" className="overflow-hidden">
            <div className="px-8 py-10 border-b border-border bg-surface-muted/30 relative">
              <div className="flex flex-col sm:flex-row items-center gap-8 relative z-10">
                <div className="w-24 h-24 rounded-[2rem] bg-white border border-border shadow-xl flex items-center justify-center text-4xl font-bold text-brand relative overflow-hidden shrink-0 group ring-4 ring-white shadow-brand/5">
                  {user.name?.charAt(0).toUpperCase()}
                  <div className="absolute inset-x-0 bottom-0 h-1/2 bg-brand/5 group-hover:bg-brand/10 transition-colors"></div>
                </div>
                <div className="text-center sm:text-left min-w-0">
                  <h2 className="text-3xl font-bold text-text tracking-tight font-heading truncate">
                    {user.name}
                  </h2>
                  <div className="flex flex-wrap items-center justify-center sm:justify-start gap-4 mt-2">
                    <span className="flex items-center gap-1.5 text-sm text-text-muted font-medium">
                      <Mail className="w-4 h-4" /> {user.email}
                    </span>
                    <div className="hidden sm:block w-1 h-1 rounded-full bg-border" />
                    <Badge variant="success" size="md">
                      Active Student
                    </Badge>
                  </div>
                </div>
              </div>
            </div>

            <CardContent className="p-8">
              <div className="grid sm:grid-cols-2 gap-x-10 gap-y-8">
                <Input
                  label="Full Name"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  readOnly={!isEditing}
                  className={
                    !isEditing
                      ? "bg-surface-muted shadow-none cursor-default border-transparent font-semibold"
                      : ""
                  }
                />

                <Input
                  label="Phone Number"
                  value={formData.phone}
                  onChange={(e) =>
                    setFormData({ ...formData, phone: e.target.value })
                  }
                  readOnly={!isEditing}
                  placeholder="Not provided"
                  className={
                    !isEditing
                      ? "bg-surface-muted shadow-none cursor-default border-transparent"
                      : ""
                  }
                />

                <div className="sm:col-span-2 space-y-2">
                  <label className="text-sm font-medium text-text block">
                    Professional Bio
                  </label>
                  {isEditing ? (
                    <textarea
                      className="w-full bg-white border border-border rounded-2xl px-4 py-3 text-sm focus:border-brand focus:ring-2 focus:ring-brand/10 outline-none min-h-[120px] transition-all resize-none"
                      value={formData.bio}
                      onChange={(e) =>
                        setFormData({ ...formData, bio: e.target.value })
                      }
                      placeholder="Share your career goals and interests with potential employers..."
                    />
                  ) : (
                    <div className="p-4 bg-surface-muted rounded-2xl border border-transparent">
                      <p className="text-sm text-text-muted leading-relaxed italic">
                        {formData.bio ||
                          "No biography provided. Adding one helps recruiters understand your potential."}
                      </p>
                    </div>
                  )}
                </div>

                <div className="sm:col-span-2 divider h-px bg-border my-2" />

                <Input
                  label="Institutional Affiliation"
                  value={formData.college}
                  onChange={(e) =>
                    setFormData({ ...formData, college: e.target.value })
                  }
                  readOnly={!isEditing}
                  placeholder="University name"
                  icon={Building2}
                  className={
                    !isEditing
                      ? "bg-surface-muted shadow-none border-transparent"
                      : ""
                  }
                />

                <Input
                  label="Academic Domain / Branch"
                  value={formData.branch}
                  onChange={(e) =>
                    setFormData({ ...formData, branch: e.target.value })
                  }
                  readOnly={!isEditing}
                  placeholder="e.g. Computer Science"
                  icon={GraduationCap}
                  className={
                    !isEditing
                      ? "bg-surface-muted shadow-none border-transparent"
                      : ""
                  }
                />
              </div>
            </CardContent>
          </Card>

          <Card className="rounded-3xl">
            <CardHeader border={true} className="pb-6">
              <CardTitle>Skills & Specialized Expertise</CardTitle>
              <CardDescription>
                Industrial badges earned through verification will automatically
                sync here.
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-6 space-y-6">
              {isEditing && (
                <div className="flex gap-2">
                  <Input
                    value={newSkill}
                    onChange={(e) => setNewSkill(e.target.value)}
                    onKeyPress={(e) => e.key === "Enter" && addSkill()}
                    placeholder="Add a technical skill (e.g. React, Python)"
                  />
                  <Button
                    variant="secondary"
                    onClick={addSkill}
                    icon={Plus}
                    className="self-end mb-0.5"
                  >
                    Add
                  </Button>
                </div>
              )}
              <div className="flex flex-wrap gap-2.5">
                {formData.skills.map((skill, idx) => (
                  <Badge
                    key={idx}
                    variant="neutral"
                    size="lg"
                    className="pl-3.5 pr-2.5 py-1.5 flex items-center gap-2.5 font-medium border-border-strong/40 rounded-xl"
                  >
                    {skill}
                    {isEditing && (
                      <button
                        onClick={() => removeSkill(skill)}
                        className="text-text-dim hover:text-danger transition-colors p-0.5"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </Badge>
                ))}
                {!formData.skills.length && (
                  <p className="text-sm text-text-dim italic py-2">
                    No skills added to profile yet.
                  </p>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Earned Verification Badges */}
          <Card className="rounded-3xl">
            <CardHeader border={true} className="pb-6">
              <CardTitle className="flex items-center gap-2">
                <Award className="w-4 h-4 text-brand" />
                Verified Credentials
              </CardTitle>
              <CardDescription>
                Badges earned through successful skill verifications.
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-6">
              {earnedBadges.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {earnedBadges.map((badge, idx) => (
                    <div
                      key={idx}
                      className="flex items-center gap-4 p-4 bg-surface-muted/50 border border-border rounded-xl hover:border-brand/30 transition-all"
                    >
                      <div className="w-12 h-12 rounded-xl bg-brand text-white flex items-center justify-center shrink-0 shadow-md">
                        <Trophy className="w-6 h-6" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <h4 className="text-sm font-semibold text-text truncate font-heading">
                          {badge.badgeId?.name || "Verified Skill"}
                        </h4>
                        <div className="flex items-center gap-2 mt-1">
                          <Badge
                            variant="success"
                            size="sm"
                            className="font-mono text-[10px]"
                          >
                            {badge.level}
                          </Badge>
                          <span className="text-[10px] text-text-dim">
                            {new Date(badge.issuedAt).toLocaleDateString(
                              "en-US",
                              {
                                month: "short",
                                year: "numeric",
                              },
                            )}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8">
                  <Award className="w-10 h-10 text-text-dim mx-auto mb-3 opacity-30" />
                  <p className="text-sm text-text-muted mb-2">
                    No verified credentials yet
                  </p>
                  <p className="text-xs text-text-dim">
                    Complete skill verifications to earn badges
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Right Column: Platform Connections & Metadata */}
        <div className="lg:col-span-4 space-y-6">
          <Card>
            <CardHeader border={true} className="pb-4">
              <CardTitle className="text-sm flex items-center gap-2">
                <Briefcase className="w-4 h-4 text-brand" /> Industrial
                Ecosystem
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-6">
              {isEditing ? (
                <div className="space-y-5">
                  <Input
                    label="GitHub Handle"
                    icon={Github}
                    value={formData.socialLinks.github}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        socialLinks: {
                          ...formData.socialLinks,
                          github: e.target.value,
                        },
                      })
                    }
                  />
                  <Input
                    label="LinkedIn Profile"
                    icon={Linkedin}
                    value={formData.socialLinks.linkedin}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        socialLinks: {
                          ...formData.socialLinks,
                          linkedin: e.target.value,
                        },
                      })
                    }
                  />
                  <Input
                    label="LeetCode Username"
                    icon={Code2}
                    value={formData.socialLinks.leetcode}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        socialLinks: {
                          ...formData.socialLinks,
                          leetcode: e.target.value,
                        },
                      })
                    }
                  />
                </div>
              ) : (
                <div className="space-y-4">
                  <SocialProfileLink
                    platform="GitHub"
                    username={formData.socialLinks.github}
                    icon={Github}
                    link={`https://github.com/${formData.socialLinks.github}`}
                    stats={
                      githubData
                        ? [
                            { label: "Repos", value: githubData.repos },
                            { label: "Followers", value: githubData.followers },
                          ]
                        : null
                    }
                  />
                  <SocialProfileLink
                    platform="LinkedIn"
                    username={formData.socialLinks.linkedin}
                    icon={Linkedin}
                    link={`https://linkedin.com/in/${formData.socialLinks.linkedin}`}
                  />
                  <SocialProfileLink
                    platform="LeetCode"
                    username={formData.socialLinks.leetcode}
                    icon={Code2}
                    link={`https://leetcode.com/${formData.socialLinks.leetcode}`}
                    stats={
                      leetcodeData
                        ? [
                            { label: "Solved", value: leetcodeData.solved },
                            {
                              label: "Global Rank",
                              value: leetcodeData.ranking,
                            },
                          ]
                        : null
                    }
                  />
                  {!formData.socialLinks.github &&
                    !formData.socialLinks.linkedin &&
                    !formData.socialLinks.leetcode && (
                      <div className="py-8 text-center bg-surface-muted/50 rounded-xl border border-dashed border-border px-4">
                        <Info className="w-5 h-5 text-text-dim mx-auto mb-2" />
                        <p className="text-[11px] text-text-muted">
                          Link your professional accounts in Edit mode to reveal
                          ecosystem analytics.
                        </p>
                      </div>
                    )}
                </div>
              )}
            </CardContent>
          </Card>

          <Card className="bg-surface-muted/30 border-dashed border-border">
            <CardContent className="p-5 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold text-text-dim uppercase tracking-wider">
                  Account Reference
                </span>
                <span className="text-[11px] font-mono text-text truncate max-w-[124px] bg-white border border-border px-1.5 py-0.5 rounded shadow-xs">
                  {user.id || user._id}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold text-text-dim uppercase tracking-wider">
                  Onboarded Since
                </span>
                <span className="text-xs font-bold text-text">{joinDate}</span>
              </div>
            </CardContent>
          </Card>

          <div className="p-5 border border-danger/10 bg-danger/5 rounded-xl">
            <h4 className="text-xs font-bold text-danger uppercase tracking-wider mb-2">
              Security & Privacy
            </h4>
            <p className="text-[11px] text-danger/70 mb-4 leading-relaxed">
              Closing your account will permanently delete your verified
              dossiers and badges.
            </p>
            <Button
              variant="ghost"
              size="sm"
              className="w-full text-danger hover:bg-danger/10 hover:text-danger border border-transparent hover:border-danger/10"
              icon={Trash2}
            >
              Deactivate Account
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
