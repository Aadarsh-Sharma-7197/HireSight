import { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import {
  Mail,
  Calendar,
  Hash,
  ShieldCheck,
  User,
  Phone,
  Building2,
  GraduationCap,
  BookOpen,
  Edit2,
  Check,
  X,
  Plus,
  Github,
  Linkedin,
  Code2,
  ExternalLink,
  Briefcase,
  Star,
} from "lucide-react";
import Card from "../components/ui/Card";
import Badge from "../components/ui/Badge";
import Button from "../components/ui/Button";

// Social Profile Card Component
function SocialProfileCard({
  platform,
  username,
  // eslint-disable-next-line no-unused-vars
  icon: Icon,
  color,
  stats,
  link,
}) {
  if (!username) return null;

  return (
    <a
      href={link}
      target="_blank"
      rel="noopener noreferrer"
      className="group block bg-surface border border-border rounded-xl p-4 hover:border-accent/30 transition-all duration-300 hover:shadow-lg"
    >
      <div className="flex items-start justify-between mb-3">
        <div
          className={`w-10 h-10 rounded-lg ${color} flex items-center justify-center`}
        >
          <Icon className="w-5 h-5 text-white" />
        </div>
        <ExternalLink className="w-4 h-4 text-text-lighter opacity-0 group-hover:opacity-100 transition-opacity" />
      </div>
      <p className="text-xs text-text-lighter uppercase tracking-wider mb-1">
        {platform}
      </p>
      <p className="font-semibold text-text mb-2">@{username}</p>
      {stats && (
        <div className="flex flex-wrap gap-2">
          {stats.map((stat, i) => (
            <span
              key={i}
              className="text-xs bg-surface-secondary px-2 py-1 rounded text-text-light"
            >
              {stat.label}:{" "}
              <span className="font-semibold text-text">{stat.value}</span>
            </span>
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

  // Fetch social profile data
  useEffect(() => {
    const fetchGithub = async () => {
      if (!formData.socialLinks.github) {
        setGithubData(null);
        return;
      }
      try {
        const res = await fetch(
          `https://api.github.com/users/${formData.socialLinks.github}`,
        );
        if (res.ok) {
          const data = await res.json();
          setGithubData({
            repos: data.public_repos,
            followers: data.followers,
            following: data.following,
          });
        }
      } catch {
        setGithubData(null);
      }
    };

    const fetchLeetcode = async () => {
      if (!formData.socialLinks.leetcode) {
        setLeetcodeData(null);
        return;
      }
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
              acceptance: data.acceptanceRate,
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

  useEffect(() => {
    if (user) {
      setFormData({
        name: user.name || "",
        college: user.college || "",
        branch: user.branch || "",
        year: user.year || 1,
        semester: user.semester || 1,
        phone: user.phone || "",
        bio: user.bio || "",
        skills: user.skills || [],
        socialLinks: {
          github: user.socialLinks?.github || "",
          linkedin: user.socialLinks?.linkedin || "",
          leetcode: user.socialLinks?.leetcode || "",
        },
      });
    }
  }, [user]);

  if (!user) return null;

  const joinDate = user.createdAt
    ? new Date(user.createdAt).toLocaleDateString("en-US", {
        month: "long",
        year: "numeric",
      })
    : "Recently joined";

  const initial = user.name?.charAt(0).toUpperCase() || "U";

  const handleSave = async () => {
    setSaving(true);
    try {
      const payload = {
        ...formData,
        socialLinks: formData.socialLinks,
      };
      const { data } = await api.put("/auth/profile", payload);
      if (setUser) setUser(data);
      setIsEditing(false);
    } catch (error) {
      console.error("Failed to update profile:", error);
    } finally {
      setSaving(false);
    }
  };

  const handleCancel = () => {
    setFormData({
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
    setIsEditing(false);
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

  const removeSkill = (skillToRemove) => {
    setFormData({
      ...formData,
      skills: formData.skills.filter((skill) => skill !== skillToRemove),
    });
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      {/* Header section */}
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-text font-display tracking-tight">
            Your Profile
          </h1>
          <p className="text-text-light mt-2">
            Manage your account and showcase your professional presence.
          </p>
        </div>
        {!isEditing ? (
          <Button
            onClick={() => setIsEditing(true)}
            icon={Edit2}
            variant="primary"
            className="py-2.5 px-5 text-sm"
          >
            Edit Profile
          </Button>
        ) : (
          <div className="flex gap-3">
            <Button
              onClick={handleCancel}
              icon={X}
              variant="secondary"
              className="py-2.5 px-5 text-sm"
            >
              Cancel
            </Button>
            <Button
              onClick={handleSave}
              icon={Check}
              loading={saving}
              variant="primary"
              className="py-2.5 px-5 text-sm"
            >
              Save Changes
            </Button>
          </div>
        )}
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Left Column - Main Profile */}
        <div className="lg:col-span-2 space-y-6">
          {/* Profile Card */}
          <div>
            <Card
              padding="none"
              className="overflow-hidden border border-border"
            >
              {/* Cover gradient */}
              <div className="h-40 bg-gradient-to-r from-accent/20 via-primary-500/20 to-accent/20 border-b border-border relative overflow-hidden">
                <div
                  className="absolute inset-0 opacity-[0.05]"
                  style={{
                    backgroundImage:
                      "radial-gradient(circle, #000 1px, transparent 1px)",
                    backgroundSize: "20px 20px",
                  }}
                />
              </div>

              <div className="px-8 pb-8">
                {/* Avatar and Badge */}
                <div className="relative -mt-20 flex items-end justify-between mb-6">
                  <div className="w-36 h-36 rounded-2xl bg-surface border-4 border-surface shadow-xl flex items-center justify-center relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-br from-accent/10 to-primary-500/10 flex items-center justify-center">
                      <span className="text-6xl font-bold text-text font-display">
                        {initial}
                      </span>
                    </div>
                  </div>
                  <div className="mb-4">
                    <Badge
                      variant="neutral"
                      className="bg-accent/10 text-accent border-accent/20 px-3 py-1.5"
                    >
                      <ShieldCheck className="w-4 h-4 mr-2" />
                      Verified Student
                    </Badge>
                  </div>
                </div>

                {/* Main Info */}
                <div className="space-y-4 mb-8">
                  {isEditing ? (
                    <div>
                      <label className="text-xs font-semibold text-text-lighter uppercase tracking-wider mb-2 block">
                        Full Name
                      </label>
                      <input
                        type="text"
                        value={formData.name}
                        onChange={(e) =>
                          setFormData({ ...formData, name: e.target.value })
                        }
                        className="w-full bg-bg border border-border rounded-lg px-4 py-3 text-lg text-text outline-none focus:border-accent transition-colors"
                      />
                    </div>
                  ) : (
                    <div>
                      <h2 className="text-3xl font-bold font-display tracking-tight text-text">
                        {user.name}
                      </h2>
                      <div className="flex items-center gap-2 text-text-light mt-1">
                        <Mail className="w-4 h-4 text-text-lighter" />
                        <span>{user.email}</span>
                      </div>
                    </div>
                  )}

                  {/* Bio */}
                  {isEditing ? (
                    <div>
                      <label className="text-xs font-semibold text-text-lighter uppercase tracking-wider mb-2 block">
                        Bio
                      </label>
                      <textarea
                        value={formData.bio}
                        onChange={(e) =>
                          setFormData({ ...formData, bio: e.target.value })
                        }
                        placeholder="Tell us about yourself, your interests, and career goals..."
                        rows={3}
                        className="w-full bg-bg border border-border rounded-lg px-4 py-3 text-text outline-none focus:border-accent transition-colors resize-none"
                      />
                    </div>
                  ) : (
                    formData.bio && (
                      <p className="text-text-light leading-relaxed">
                        {formData.bio}
                      </p>
                    )
                  )}
                </div>

                {/* Academic Info Grid */}
                <div className="grid sm:grid-cols-2 gap-4 mb-6">
                  {/* College */}
                  <div className="p-4 rounded-xl border border-border bg-surface-secondary/30">
                    <label className="text-xs font-semibold text-text-lighter uppercase tracking-wider mb-2 flex items-center gap-2">
                      <Building2 className="w-4 h-4" /> College
                    </label>
                    {isEditing ? (
                      <input
                        type="text"
                        value={formData.college}
                        onChange={(e) =>
                          setFormData({ ...formData, college: e.target.value })
                        }
                        placeholder="e.g. IIT Delhi"
                        className="w-full bg-bg border border-border rounded-lg px-3 py-2 text-sm text-text outline-none focus:border-accent transition-colors"
                      />
                    ) : (
                      <p className="font-medium text-text">
                        {formData.college || "Not specified"}
                      </p>
                    )}
                  </div>

                  {/* Branch */}
                  <div className="p-4 rounded-xl border border-border bg-surface-secondary/30">
                    <label className="text-xs font-semibold text-text-lighter uppercase tracking-wider mb-2 flex items-center gap-2">
                      <GraduationCap className="w-4 h-4" /> Branch
                    </label>
                    {isEditing ? (
                      <input
                        type="text"
                        value={formData.branch}
                        onChange={(e) =>
                          setFormData({ ...formData, branch: e.target.value })
                        }
                        placeholder="e.g. Computer Science"
                        className="w-full bg-bg border border-border rounded-lg px-3 py-2 text-sm text-text outline-none focus:border-accent transition-colors"
                      />
                    ) : (
                      <p className="font-medium text-text">
                        {formData.branch || "Not specified"}
                      </p>
                    )}
                  </div>

                  {/* Year & Semester */}
                  <div className="p-4 rounded-xl border border-border bg-surface-secondary/30">
                    <label className="text-xs font-semibold text-text-lighter uppercase tracking-wider mb-2 flex items-center gap-2">
                      <BookOpen className="w-4 h-4" /> Year & Semester
                    </label>
                    {isEditing ? (
                      <div className="flex gap-2">
                        <select
                          value={formData.year}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              year: parseInt(e.target.value),
                            })
                          }
                          className="flex-1 bg-bg border border-border rounded-lg px-3 py-2 text-sm text-text outline-none focus:border-accent transition-colors"
                        >
                          {[1, 2, 3, 4].map((y) => (
                            <option key={y} value={y}>
                              Year {y}
                            </option>
                          ))}
                        </select>
                        <select
                          value={formData.semester}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              semester: parseInt(e.target.value),
                            })
                          }
                          className="flex-1 bg-bg border border-border rounded-lg px-3 py-2 text-sm text-text outline-none focus:border-accent transition-colors"
                        >
                          {[1, 2, 3, 4, 5, 6, 7, 8].map((s) => (
                            <option key={s} value={s}>
                              Sem {s}
                            </option>
                          ))}
                        </select>
                      </div>
                    ) : (
                      <p className="font-medium text-text">
                        Year {formData.year}, Semester {formData.semester}
                      </p>
                    )}
                  </div>

                  {/* Phone */}
                  <div className="p-4 rounded-xl border border-border bg-surface-secondary/30">
                    <label className="text-xs font-semibold text-text-lighter uppercase tracking-wider mb-2 flex items-center gap-2">
                      <Phone className="w-4 h-4" /> Phone
                    </label>
                    {isEditing ? (
                      <input
                        type="tel"
                        value={formData.phone}
                        onChange={(e) =>
                          setFormData({ ...formData, phone: e.target.value })
                        }
                        placeholder="+91 98765 43210"
                        className="w-full bg-bg border border-border rounded-lg px-3 py-2 text-sm text-text outline-none focus:border-accent transition-colors"
                      />
                    ) : (
                      <p className="font-medium text-text">
                        {formData.phone || "Not specified"}
                      </p>
                    )}
                  </div>
                </div>

                {/* Skills */}
                <div>
                  <label className="text-xs font-semibold text-text-lighter uppercase tracking-wider mb-3 flex items-center gap-2">
                    <Star className="w-4 h-4" /> Skills
                  </label>
                  {isEditing ? (
                    <div className="space-y-3">
                      <div className="flex gap-2">
                        <input
                          type="text"
                          value={newSkill}
                          onChange={(e) => setNewSkill(e.target.value)}
                          onKeyPress={(e) => e.key === "Enter" && addSkill()}
                          placeholder="Add a skill (e.g. React, Python)..."
                          className="flex-1 bg-bg border border-border rounded-lg px-4 py-2.5 text-text outline-none focus:border-accent transition-colors"
                        />
                        <Button
                          onClick={addSkill}
                          icon={Plus}
                          variant="secondary"
                        >
                          Add
                        </Button>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {formData.skills.map((skill, idx) => (
                          <Badge
                            key={idx}
                            variant="neutral"
                            className="bg-accent/10 text-accent border-accent/20 px-3 py-1.5"
                          >
                            {skill}
                            <button
                              onClick={() => removeSkill(skill)}
                              className="ml-2 text-accent/60 hover:text-error"
                            >
                              <X className="w-3.5 h-3.5" />
                            </button>
                          </Badge>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <div className="flex flex-wrap gap-2">
                      {formData.skills.length > 0 ? (
                        formData.skills.map((skill, idx) => (
                          <Badge
                            key={idx}
                            variant="neutral"
                            className="bg-accent/10 text-accent border-accent/20 px-3 py-1.5"
                          >
                            {skill}
                          </Badge>
                        ))
                      ) : (
                        <p className="text-sm text-text-lighter">
                          No skills added yet
                        </p>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </Card>
          </div>
        </div>

        {/* Right Column - Social Profiles & Stats */}
        <div className="space-y-6">
          {/* Social Profiles Section */}
          <div>
            <Card className="border border-border">
              <h3 className="text-lg font-semibold text-text mb-4 flex items-center gap-2">
                <Briefcase className="w-5 h-5 text-accent" />
                Professional Profiles
              </h3>

              {isEditing ? (
                <div className="space-y-4">
                  <div>
                    <label className="text-xs font-semibold text-text-lighter uppercase tracking-wider mb-2 flex items-center gap-2">
                      <Github className="w-4 h-4" /> GitHub Username
                    </label>
                    <input
                      type="text"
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
                      placeholder="e.g. torvalds"
                      className="w-full bg-bg border border-border rounded-lg px-4 py-2.5 text-text outline-none focus:border-accent transition-colors"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-text-lighter uppercase tracking-wider mb-2 flex items-center gap-2">
                      <Linkedin className="w-4 h-4" /> LinkedIn Username
                    </label>
                    <input
                      type="text"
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
                      placeholder="e.g. in/johndoe"
                      className="w-full bg-bg border border-border rounded-lg px-4 py-2.5 text-text outline-none focus:border-accent transition-colors"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-text-lighter uppercase tracking-wider mb-2 flex items-center gap-2">
                      <Code2 className="w-4 h-4" /> LeetCode Username
                    </label>
                    <input
                      type="text"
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
                      placeholder="e.g. johndoe"
                      className="w-full bg-bg border border-border rounded-lg px-4 py-2.5 text-text outline-none focus:border-accent transition-colors"
                    />
                  </div>
                </div>
              ) : (
                <div className="space-y-3">
                  <SocialProfileCard
                    platform="GitHub"
                    username={formData.socialLinks.github}
                    icon={Github}
                    color="bg-gray-800"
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
                  <SocialProfileCard
                    platform="LinkedIn"
                    username={formData.socialLinks.linkedin}
                    icon={Linkedin}
                    color="bg-blue-600"
                    link={`https://linkedin.com/in/${formData.socialLinks.linkedin}`}
                  />
                  <SocialProfileCard
                    platform="LeetCode"
                    username={formData.socialLinks.leetcode}
                    icon={Code2}
                    color="bg-orange-500"
                    link={`https://leetcode.com/${formData.socialLinks.leetcode}`}
                    stats={
                      leetcodeData
                        ? [
                            { label: "Solved", value: leetcodeData.solved },
                            { label: "Rank", value: leetcodeData.ranking },
                          ]
                        : null
                    }
                  />
                </div>
              )}
            </Card>
          </div>

          {/* Account Stats */}
          <div>
            <Card className="border border-border">
              <h3 className="text-sm font-semibold text-text-lighter uppercase tracking-wider mb-4">
                Account Info
              </h3>
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-surface-secondary flex items-center justify-center">
                    <Hash className="w-5 h-5 text-text-lighter" />
                  </div>
                  <div>
                    <p className="text-xs text-text-lighter">Account ID</p>
                    <p className="text-sm font-mono text-text truncate max-w-[180px]">
                      {user.id || user._id}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-surface-secondary flex items-center justify-center">
                    <Calendar className="w-5 h-5 text-text-lighter" />
                  </div>
                  <div>
                    <p className="text-xs text-text-lighter">Member Since</p>
                    <p className="text-sm text-text">{joinDate}</p>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
