import { useState } from "react";
import { 
  Github, 
  Linkedin, 
  ExternalLink, 
  Search, 
  Filter, 
  Code2, 
  Trophy, 
  Users,
  ChevronDown
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { clsx } from "clsx";
import { useAuth } from "../../context/AuthContext";
import StudentDetailModal from "../tpo/StudentDetailModal";

export default function StudentPitchList({ students = [], isPublic = false }) {
  const { api } = useAuth();
  const [search, setSearch] = useState("");
  const [domainFilter, setDomainFilter] = useState("All");
  const [activityFilter, setActivityFilter] = useState("All");
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [studentDetail, setStudentDetail] = useState(null);
  const [detailLoading, setDetailLoading] = useState(false);

  const domains = ["All", ...new Set(students.map(s => s.primaryDomain).filter(Boolean))];

  const handleViewProfile = async (student) => {
    setSelectedStudent(student);
    setDetailLoading(true);
    setStudentDetail(null);
    
    try {
      const { data } = await api.get(`/placement/students/${student._id}`);
      setStudentDetail(data);
    } catch (err) {
      console.error("Failed to fetch student detail:", err);
      setStudentDetail(null);
    } finally {
      setDetailLoading(false);
    }
  };

  const handleCloseModal = () => {
    setSelectedStudent(null);
    setStudentDetail(null);
  };

  const filtered = students.filter(s => {
    const matchesSearch = s.name.toLowerCase().includes(search.toLowerCase()) || 
                          s.email.toLowerCase().includes(search.toLowerCase());
    const matchesDomain = domainFilter === "All" || s.primaryDomain === domainFilter;
    
    let matchesActivity = true;
    if (activityFilter === "GitHub") matchesActivity = !!s.socialLinks?.github;
    if (activityFilter === "LeetCode") matchesActivity = !!s.socialLinks?.leetcode;
    if (activityFilter === "Top Performers") matchesActivity = (s.metrics?.leetcodeSolved > 200 || s.metrics?.githubRepos > 20);

    return matchesSearch && matchesDomain && matchesActivity;
  });

  const formatUrl = (value, platform) => {
    if (!value) return "";
    const cleanValue = value.trim().replace(/^\/+/, ""); 
    if (cleanValue.startsWith("http")) return cleanValue;
    
    switch (platform) {
      case "github": return `https://github.com/${cleanValue}`;
      case "leetcode": return `https://leetcode.com/${cleanValue}`;
      case "linkedin": {
        const path = cleanValue.startsWith("in/") ? cleanValue : `in/${cleanValue}`;
        return `https://linkedin.com/${path}`;
      }
      default: return cleanValue;
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4 flex-wrap">
        <div>
          <h2 className="text-lg font-bold font-display text-text flex items-center gap-2">
            Talent Pool
            <span className="text-xs font-mono font-medium text-text-lighter bg-surface-raised px-2 py-0.5 rounded-full border border-border">
              {filtered.length} Students
            </span>
          </h2>
          <p className="text-xs text-text-lighter mt-0.5">Filter and explore the technical profiles of this batch</p>
        </div>

        <div className="flex items-center gap-3 flex-wrap">
          {/* Search */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-text-lighter" />
            <input 
              type="text"
              placeholder="Search talent..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-9 pr-4 py-2 bg-surface border border-border rounded-[var(--radius-lg)] text-xs focus:ring-1 focus:ring-accent outline-none transition-all w-48 sm:w-64"
            />
          </div>

          {/* Domain Filter */}
          <div className="relative group">
            <select 
              value={domainFilter}
              onChange={(e) => setDomainFilter(e.target.value)}
              className="appearance-none pl-3 pr-8 py-2 bg-surface-secondary border border-border rounded-[var(--radius-lg)] text-xs font-medium text-text-light outline-none cursor-pointer hover:border-border-strong transition-all focus:ring-1 focus:ring-accent"
            >
              {domains.map(d => <option key={d} value={d}>{d}</option>)}
            </select>
            <ChevronDown className="absolute right-2.5 top-1/2 -translate-y-1/2 w-3 h-3 text-text-lighter pointer-events-none" />
          </div>

          {/* Activity Filter */}
          <div className="flex items-center p-1 bg-surface-tertiary rounded-[var(--radius-lg)] border border-border">
            {["All", "GitHub", "LeetCode", "Top Performers"].map(btn => (
              <button
                key={btn}
                onClick={() => setActivityFilter(btn)}
                className={clsx(
                  "px-3 py-1.5 text-[10px] font-bold rounded-[var(--radius-md)] transition-all",
                  activityFilter === btn 
                    ? "bg-surface shadow-sm text-accent" 
                    : "text-text-lighter hover:text-text"
                )}
              >
                {btn}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Talent Grid/Table */}
      <div className="bg-surface border border-border rounded-[var(--radius-2xl)] overflow-hidden shadow-[var(--shadow-sm)]">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-surface-raised/50 border-b border-border">
                <th className="px-6 py-4 text-[10px] font-bold text-text-lighter uppercase tracking-widest font-mono">Student Information</th>
                <th className="px-6 py-4 text-[10px] font-bold text-text-lighter uppercase tracking-widest font-mono">Expertise</th>
                <th className="px-6 py-4 text-[10px] font-bold text-text-lighter uppercase tracking-widest font-mono text-center">Platform Activity</th>
                <th className="px-6 py-4 text-[10px] font-bold text-text-lighter uppercase tracking-widest font-mono text-right">Profiles</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/60">
              <AnimatePresence mode="popLayout">
                {filtered.map((student, idx) => (
                  <motion.tr 
                    key={student._id}
                    layout
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.2, delay: Math.min(idx * 0.03, 0.3) }}
                    className="group hover:bg-surface-secondary/80 transition-all"
                  >
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-xl bg-linear-to-br from-surface-tertiary to-surface-secondary border border-border flex items-center justify-center font-bold text-text shrink-0 group-hover:scale-105 transition-transform">
                          {student.name.charAt(0)}
                        </div>
                        <div>
                          <p className="text-sm font-bold text-text group-hover:text-accent transition-colors">{student.name}</p>
                          <p className="text-[11px] text-text-lighter">{student.email}</p>
                        </div>
                      </div>
                    </td>

                    <td className="px-6 py-4">
                      <div className="space-y-1.5">
                        <div className="flex items-center gap-2">
                          <span className="px-2 py-0.5 rounded-md bg-accent/5 text-accent border border-accent/10 text-[10px] font-bold uppercase tracking-wide">
                            {student.primaryDomain || "Unaligned"}
                          </span>
                          <span className="text-[10px] font-mono text-text-light">{student.confidence}% Readiness</span>
                        </div>
                        <div className="flex flex-wrap gap-1">
                          {student.strengths?.slice(0, 3).map(s => (
                            <span key={s} className="text-[9px] text-text-lighter bg-surface-raised px-1.5 py-0.5 rounded border border-border">
                              {s}
                            </span>
                          ))}
                        </div>
                      </div>
                    </td>

                    <td className="px-6 py-4">
                      <div className="flex items-center justify-center gap-4">
                        <div className="flex flex-col items-center gap-0.5">
                          <div className="flex items-center gap-1 text-[11px] font-mono font-bold text-text">
                            <Code2 className="w-3 h-3 text-feat-purple" />
                            {student.metrics?.githubRepos || 0}
                          </div>
                          <span className="text-[9px] text-text-lighter uppercase font-mono tracking-tighter">Repos</span>
                        </div>
                        <div className="w-px h-6 bg-border" />
                        <div className="flex flex-col items-center gap-0.5">
                          <div className="flex items-center gap-1 text-[11px] font-mono font-bold text-text">
                            <Trophy className="w-3 h-3 text-feat-amber" />
                            {student.metrics?.leetcodeSolved || 0}
                          </div>
                          <span className="text-[9px] text-text-lighter uppercase font-mono tracking-tighter">Solved</span>
                        </div>
                        <div className="w-px h-6 bg-border" />
                        <div className="flex flex-col items-center gap-0.5">
                          <div className="flex items-center gap-1 text-[11px] font-mono font-bold text-text">
                            <Users className="w-3 h-3 text-feat-blue" />
                            {student.metrics?.linkedinConnections || 0}
                          </div>
                          <span className="text-[9px] text-text-lighter uppercase font-mono tracking-tighter">Network</span>
                        </div>
                      </div>
                    </td>

                    <td className="px-6 py-4">
                      <div className="flex items-center justify-end gap-2">
                        {student.socialLinks?.github && (
                          <a 
                            href={formatUrl(student.socialLinks.github, "github")} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="w-8 h-8 rounded-lg bg-surface-raised border border-border flex items-center justify-center text-text-lighter hover:text-text hover:border-text transition-all"
                            title="GitHub Profile"
                          >
                            <Github className="w-4 h-4" />
                          </a>
                        )}
                        {student.socialLinks?.leetcode && (
                          <a 
                            href={formatUrl(student.socialLinks.leetcode, "leetcode")} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="w-8 h-8 rounded-lg bg-surface-raised border border-border flex items-center justify-center text-text-lighter hover:text-[#FFA116] hover:border-[#FFA116]/30 transition-all font-mono italic text-[10px] font-black"
                            title="LeetCode Profile"
                          >
                            LC
                          </a>
                        )}
                        {student.socialLinks?.linkedin && (
                          <a 
                            href={formatUrl(student.socialLinks.linkedin, "linkedin")} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="w-8 h-8 rounded-lg bg-surface-raised border border-border flex items-center justify-center text-text-lighter hover:text-[#0A66C2] hover:border-[#0A66C2]/30 transition-all"
                            title="LinkedIn Profile"
                          >
                            <Linkedin className="w-4 h-4" />
                          </a>
                        )}
                        <span className="w-1.5 h-1.5 rounded-full bg-border mx-1" />
                        {!isPublic && (
                          <button 
                            onClick={() => handleViewProfile(student)}
                            className="w-8 h-8 rounded-lg bg-accent/5 text-accent border border-accent/10 flex items-center justify-center hover:bg-accent hover:text-white transition-all"
                            title="View Profile"
                          >
                            <ExternalLink className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>
                    </td>
                  </motion.tr>
                ))}
              </AnimatePresence>
            </tbody>
          </table>
          {filtered.length === 0 && (
            <div className="py-16 text-center">
              <div className="w-12 h-12 bg-surface-raised rounded-full flex items-center justify-center mx-auto mb-4 border border-border">
                <Search className="w-5 h-5 text-text-lighter" />
              </div>
              <p className="text-sm font-semibold text-text">No talent matches these criteria</p>
              <p className="text-xs text-text-lighter mt-1">Try relaxing your activity or domain filters</p>
            </div>
          )}
        </div>
      </div>

      {/* Student Detail Modal */}
      {!isPublic && selectedStudent && (
        <StudentDetailModal
          student={selectedStudent}
          detail={studentDetail}
          loading={detailLoading}
          onClose={handleCloseModal}
        />
      )}
    </div>
  );
}
