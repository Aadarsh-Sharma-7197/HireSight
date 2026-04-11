import { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import BatchOverviewCards from "../components/tpo/BatchOverviewCards";
import DomainDistributionChart from "../components/tpo/DomainDistributionChart";
import BatchFilters from "../components/tpo/BatchFilters";
import StudentTable from "../components/tpo/StudentTable";
import StudentDetailModal from "../components/tpo/StudentDetailModal";
import { RefreshCw, LayoutDashboard } from "lucide-react";

export default function TPODashboardPage() {
  const { api } = useAuth();
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [domain, setDomain] = useState("");
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [studentDetail, setStudentDetail] = useState(null);
  const [detailLoading, setDetailLoading] = useState(false);

  const fetchStats = async (domainFilter = "") => {
    setLoading(true);
    try {
      const params = domainFilter ? `?domain=${encodeURIComponent(domainFilter)}` : "";
      const { data } = await api.get(`/placement/batch-stats${params}`);
      setStats(data);
    } catch {
      setStats(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchStats(domain); }, [domain]);

  const filteredStudents = stats?.students?.filter((s) => {
    if (!search) return true;
    const q = search.toLowerCase();
    return s.name?.toLowerCase().includes(q) || s.email?.toLowerCase().includes(q);
  });

  const handleSelectStudent = async (student) => {
    setSelectedStudent(student);
    setStudentDetail(null);
    setDetailLoading(true);
    try {
      const { data } = await api.get(`/placement/students/${student._id}`);
      setStudentDetail(data);
    } catch {
      setStudentDetail(null);
    } finally {
      setDetailLoading(false);
    }
  };

  return (
    <div className="space-y-6 animate-[fade-in_0.5s_ease-out]">
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <LayoutDashboard className="w-5 h-5 text-feat-purple" />
            <span className="label-caps text-feat-purple">TPO Portal</span>
          </div>
          <h1 className="text-2xl font-bold font-display text-text tracking-tight">Batch Intelligence Dashboard</h1>
          <p className="text-text-lighter text-sm mt-1">Real-time view of your student batch based on verified Career DNA data.</p>
        </div>
        <button
          onClick={() => fetchStats(domain)}
          disabled={loading}
          className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-text-lighter bg-surface border border-border rounded-lg hover:bg-surface-raised hover:text-text transition-all duration-200 cursor-pointer disabled:opacity-50"
        >
          <RefreshCw className={`w-4 h-4 ${loading ? "animate-spin" : ""}`} />
          Refresh
        </button>
      </div>

      <BatchOverviewCards stats={stats} loading={loading} />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <div className="lg:col-span-1">
          <DomainDistributionChart data={stats?.domainDistribution} loading={loading} />
        </div>
        <div className="lg:col-span-2 bg-surface rounded-xl border border-border p-6 shadow-sm">
          <h3 className="text-base font-semibold font-display text-text mb-1">Top Domains</h3>
          <p className="text-xs text-text-lighter mb-4">Breakdown of verified student domain clusters</p>
          <div className="space-y-3">
            {loading ? (
              [...Array(5)].map((_, i) => <div key={i} className="h-8 skeleton rounded-lg" />)
            ) : stats?.domainDistribution?.slice(0, 6).map((d) => (
              <div key={d.name} className="flex items-center gap-3">
                <span className="text-xs text-text-lighter w-40 truncate shrink-0">{d.name}</span>
                <div className="flex-1 h-2 bg-surface-tertiary rounded-full overflow-hidden">
                  <div className="h-full bg-accent rounded-full transition-all duration-700" style={{ width: `${d.percentage}%` }} />
                </div>
                <span className="text-xs font-mono text-text w-12 text-right shrink-0">{d.count} ({d.percentage}%)</span>
              </div>
            ))}
            {!loading && !stats?.domainDistribution?.length && (
              <p className="text-sm text-text-lighter py-4 text-center">No data yet. Students need to complete Career DNA.</p>
            )}
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-base font-semibold font-display text-text">All Students</h3>
          <span className="text-xs text-text-lighter">{filteredStudents?.length ?? 0} of {stats?.totalStudents ?? 0}</span>
        </div>
        <BatchFilters search={search} setSearch={setSearch} domain={domain} setDomain={setDomain} />
        <StudentTable students={filteredStudents} loading={loading} onSelect={handleSelectStudent} />
      </div>

      <StudentDetailModal
        student={selectedStudent}
        detail={studentDetail}
        loading={detailLoading}
        onClose={() => { setSelectedStudent(null); setStudentDetail(null); }}
      />
    </div>
  );
}
