import { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import BatchOverviewCards from "../components/tpo/BatchOverviewCards";
import DomainDistributionChart from "../components/tpo/DomainDistributionChart";
import BatchFilters from "../components/tpo/BatchFilters";
import StudentTable from "../components/tpo/StudentTable";
import StudentDetailModal from "../components/tpo/StudentDetailModal";
import { RefreshCw, LayoutDashboard, ArrowRight } from "lucide-react";

export default function TPODashboardPage() {
  const { api } = useAuth();
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [domain, setDomain] = useState("");
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [studentDetail, setStudentDetail] = useState(null);
  const [detailLoading, setDetailLoading] = useState(false);
  const [syncing, setSyncing] = useState(false);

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

  const handleSync = async () => {
    setSyncing(true);
    try {
      await api.post("/placement/sync-metrics");
      await fetchStats(domain); // Refresh to see new metrics
    } catch (err) {
      alert("Failed to sync metrics: " + (err.response?.data?.message || err.message));
    } finally {
      setSyncing(false);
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
    <div className="space-y-8 animate-[fade-in_0.5s_ease-out]">

      {/* Page header */}
      <div className="flex items-start justify-between gap-4 flex-wrap">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <div className="w-7 h-7 rounded-[var(--radius-md)] bg-feat-purple/10 flex items-center justify-center">
              <LayoutDashboard className="w-3.5 h-3.5 text-feat-purple" />
            </div>
            <span className="label-caps text-feat-purple">Batch Intelligence</span>
          </div>
          <h1 className="text-2xl font-bold font-display text-text tracking-tight">Student Dashboard</h1>
          <p className="text-sm text-text-lighter mt-1 max-w-lg">
            Real-time view of your batch based on verified Career DNA data. Click any student to drill down.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={handleSync}
            disabled={syncing || loading}
            className="flex items-center gap-2 h-9 px-4 text-sm font-semibold text-white bg-linear-to-r from-feat-purple to-accent border border-accent/20 rounded-[var(--radius-lg)] hover:shadow-lg hover:shadow-accent/20 transition-all duration-200 cursor-pointer disabled:opacity-50"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${syncing ? "animate-spin" : ""}`} />
            {syncing ? "Syncing Batch..." : "Sync Student Data"}
          </button>

          <button
            onClick={() => fetchStats(domain)}
            disabled={loading || syncing}
            className="flex items-center gap-2 h-9 px-4 text-sm font-medium text-text-light bg-surface border border-border rounded-[var(--radius-lg)] hover:bg-surface-raised hover:text-text hover:border-border-strong transition-all duration-200 cursor-pointer disabled:opacity-50"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loading ? "animate-spin" : ""}`} />
            Refresh
          </button>
        </div>
      </div>

      {/* KPI cards */}
      <BatchOverviewCards stats={stats} loading={loading} />

      {/* Analytics row */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-5">
        <div className="lg:col-span-2">
          <DomainDistributionChart data={stats?.domainDistribution} loading={loading} />
        </div>

        <div className="lg:col-span-3 bg-surface rounded-[var(--radius-xl)] border border-border p-6 shadow-[var(--shadow-sm)]">
          <div className="flex items-start justify-between mb-5">
            <div>
              <h3 className="text-sm font-semibold font-display text-text">Domain Breakdown</h3>
              <p className="text-xs text-text-lighter mt-0.5">Verified student clusters by career domain</p>
            </div>
            {stats?.domainDistribution?.length > 0 && !loading && (
              <span className="text-[10px] font-mono text-text-lighter tabular-nums">{stats.domainDistribution.length} domains</span>
            )}
          </div>

          <div className="space-y-3">
            {loading ? (
              [...Array(5)].map((_, i) => <div key={i} className="h-7 skeleton rounded-[var(--radius-md)]" />)
            ) : stats?.domainDistribution?.slice(0, 7).map((d, i) => {
              const colors = ["bg-accent","bg-feat-purple","bg-feat-blue","bg-feat-amber","bg-success","bg-error","bg-pink-500"];
              return (
                <div key={d.name} className="flex items-center gap-3 group">
                  <span className="text-xs text-text-lighter w-44 truncate shrink-0 group-hover:text-text transition-colors">{d.name}</span>
                  <div className="flex-1 h-2 bg-surface-tertiary rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-700 ${colors[i % colors.length]}`}
                      style={{ width: `${d.percentage}%` }}
                    />
                  </div>
                  <span className="text-[11px] font-mono text-text w-20 text-right shrink-0 tabular-nums">
                    {d.count} <span className="text-text-lighter">({d.percentage}%)</span>
                  </span>
                </div>
              );
            })}
            {!loading && !stats?.domainDistribution?.length && (
              <div className="py-8 text-center">
                <p className="text-sm text-text-lighter">No domain data yet — students need to complete Career DNA.</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Students section */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-base font-semibold font-display text-text">All Students</h2>
            <p className="text-xs text-text-lighter mt-0.5">
              {filteredStudents?.length ?? 0} of {stats?.totalStudents ?? 0} shown
            </p>
          </div>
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