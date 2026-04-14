import { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import BatchOverviewCards from "../components/tpo/BatchOverviewCards";
import DomainDistributionChart from "../components/tpo/DomainDistributionChart";
import BatchFilters from "../components/tpo/BatchFilters";
import StudentTable from "../components/tpo/StudentTable";
import StudentDetailModal from "../components/tpo/StudentDetailModal";
import { 
  RefreshCw, 
  Database, 
  Users, 
  TrendingUp, 
  Sparkles, 
  Activity, 
  ChevronRight,
  Filter,
  BarChart2,
  PieChart,
  Search
} from "lucide-react";
import DashboardHeader from "../components/dashboard/DashboardHeader";
import Card, { CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "../components/ui/Card";
import Button from "../components/ui/Button";
import Badge from "../components/ui/Badge";
import LoadingState from "../components/dashboard/LoadingState";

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
      await fetchStats(domain);
    } catch (err) {
      console.error("Sync failed:", err);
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

  if (loading && !stats) return <LoadingState message="Aggregating batch intelligence..." fullScreen />;

  return (
    <div className="max-w-7xl mx-auto space-y-10 pb-16">
      <DashboardHeader
        title="Institutional Intelligence"
        subtitle="Unified mapping of student competencies, industrial readiness, and domain distribution."
        badge="Placement Officer"
        icon={Database}
        actions={
            <div className="flex gap-2">
                <Button 
                    variant="secondary" 
                    size="sm" 
                    icon={RefreshCw} 
                    loading={syncing}
                    onClick={handleSync}
                >
                    Sync Analytics
                </Button>
                <Button 
                    size="sm" 
                    icon={Activity} 
                    loading={loading}
                    onClick={() => fetchStats(domain)}
                >
                    Refresh Portal
                </Button>
            </div>
        }
      />

      {/* KPI Overviews */}
      <BatchOverviewCards stats={stats} loading={loading} />

      {/* Analytics & Distribution */}
      <div className="grid lg:grid-cols-12 gap-8 items-start animate-in fade-in duration-700">
        <div className="lg:col-span-12 xl:col-span-5">
            <DomainDistributionChart data={stats?.domainDistribution} loading={loading} />
        </div>

        <div className="lg:col-span-12 xl:col-span-7 h-full">
            <Card className="h-full border-none shadow-xl bg-white">
                <CardHeader border={true} className="pb-6">
                    <div className="flex items-center justify-between">
                        <div>
                            <CardTitle>Skill Domain Convergence</CardTitle>
                            <CardDescription>Industrial alignment distribution across the active batch.</CardDescription>
                        </div>
                        {!loading && stats?.domainDistribution && (
                            <Badge variant="primary" size="md" className="font-mono pr-3.5 pl-3">
                                {stats.domainDistribution.length} Active Nodes
                            </Badge>
                        )}
                    </div>
                </CardHeader>
                <CardContent className="space-y-6 pt-8 pb-10">
                    {loading ? (
                        [...Array(6)].map((_, i) => <div key={i} className="h-10 skeleton rounded-xl" />)
                    ) : stats?.domainDistribution?.slice(0, 8).map((d, i) => (
                        <div key={d.name} className="space-y-2 group">
                            <div className="flex justify-between items-center text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-text-muted transition-colors group-hover:text-text">
                                <span className="truncate pr-4">{d.name}</span>
                                <span className="font-tabular text-brand shrink-0">{d.count} Candidates ({d.percentage}%)</span>
                            </div>
                            <div className="h-2.5 w-full bg-surface-muted rounded-full overflow-hidden border border-border/50">
                                <div 
                                    className="h-full bg-brand transition-all duration-1000 ease-out shadow-sm shadow-brand/10 border-r-2 border-brand-hover"
                                    style={{ width: `${d.percentage}%` }}
                                />
                            </div>
                        </div>
                    ))}
                    {!loading && !stats?.domainDistribution?.length && (
                        <div className="py-20 text-center border-2 border-dashed border-border rounded-2xl bg-surface-muted/30">
                            <Sparkles className="w-10 h-10 text-text-dim mx-auto mb-4 opacity-20" />
                            <p className="text-sm font-medium text-text-muted max-w-xs mx-auto">No domain intelligence available. Students should complete DNA initialization.</p>
                        </div>
                    )}
                </CardContent>
            </Card>
        </div>
      </div>

      {/* Student Management Feed */}
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
                <h2 className="text-lg font-bold text-text font-heading flex items-center gap-2.5">
                    <Users className="w-5 h-5 text-brand" /> Industrial Talent Pool
                </h2>
                <p className="text-sm text-text-muted mt-1 font-medium">Monitoring {filteredStudents?.length ?? 0} analyzed student dossiers.</p>
            </div>
        </div>

        <Card padding="none" className="overflow-hidden border-none shadow-premium bg-white">
            <div className="p-5 border-b border-border bg-surface-muted/30">
                <BatchFilters search={search} setSearch={setSearch} domain={domain} setDomain={setDomain} />
            </div>
            <div className="px-1 overflow-x-auto">
              <StudentTable students={filteredStudents} loading={loading} onSelect={handleSelectStudent} />
            </div>
        </Card>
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