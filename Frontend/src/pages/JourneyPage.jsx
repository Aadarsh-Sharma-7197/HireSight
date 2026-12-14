import { useState, useEffect, useCallback } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { Map, CheckCircle2, Circle, RefreshCw, ArrowRight, Target, AlertCircle } from "lucide-react";
import DashboardHeader from "../components/dashboard/DashboardHeader";
import Card, { CardHeader, CardTitle, CardContent } from "../components/ui/Card";
import Button from "../components/ui/Button";
import Badge from "../components/ui/Badge";
import LoadingState from "../components/dashboard/LoadingState";

export default function JourneyPage() {
  const { api } = useAuth();
  const [roadmap, setRoadmap] = useState(null);
  const [readiness, setReadiness] = useState(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState("");

  const loadRoadmap = useCallback(async (regenerate = false) => {
    if (regenerate) setRefreshing(true);
    else setLoading(true);
    setError("");
    try {
      const { data } = await api.get(`/intelligence/roadmap${regenerate ? "?regenerate=true" : ""}`);
      setRoadmap(data.roadmap);
      setReadiness(data.readiness);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to load adaptive roadmap.");
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, [api]);

  useEffect(() => {
    loadRoadmap(false);
  }, [loadRoadmap]);

  const handleToggleTask = async (taskId, currentCompleted) => {
    try {
      const { data } = await api.patch(`/intelligence/roadmap/tasks/${taskId}`, {
        completed: !currentCompleted,
      });
      setRoadmap(data.roadmap);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to update task.");
    }
  };

  if (loading) return <LoadingState message="Calculating readiness & adaptive roadmap..." />;

  const allTasks = (roadmap?.milestones || []).flatMap((m) => m.tasks || []);
  const completedCount = allTasks.filter((t) => t.completed).length;

  return (
    <div className="max-w-6xl mx-auto space-y-6 pb-16">
      <DashboardHeader
        title="Adaptive Career Roadmap"
        subtitle={`Personalized milestones for ${roadmap?.targetRole || "your target role"} (${completedCount}/${allTasks.length} tasks completed).`}
        badge={`v${roadmap?.version || 1}`}
        icon={Map}
        actions={
          <Button
            variant="secondary"
            size="sm"
            icon={RefreshCw}
            loading={refreshing}
            onClick={() => loadRoadmap(true)}
          >
            Recalculate Roadmap
          </Button>
        }
      />

      {error && (
        <div className="p-4 rounded-xl bg-danger-light border border-danger/20 flex items-center gap-3 text-sm text-danger">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {/* Readiness + Next Best Action */}
      {readiness && (
        <div className="grid md:grid-cols-12 gap-5">
          <Card className="md:col-span-5">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-base">
                <Target className="w-4 h-4 text-brand" />
                Role Readiness Breakdown
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-baseline justify-between">
                <span className="text-3xl font-bold font-heading text-text">{readiness.overallScore}%</span>
                <Badge size="sm" variant="primary">{readiness.evidenceCoverage}% Evidence</Badge>
              </div>
              <p className="text-xs text-text-muted leading-relaxed">{readiness.explanation}</p>
              <div className="space-y-2 pt-2">
                {Object.entries(readiness.dimensions || {}).map(([k, val]) => (
                  <div key={k} className="space-y-1">
                    <div className="flex justify-between text-[11px]">
                      <span className="text-text-secondary capitalize">{k.replace(/([A-Z])/g, " $1")}</span>
                      <span className="font-mono font-semibold text-text">{val}%</span>
                    </div>
                    <div className="h-1.5 rounded-full bg-surface-muted overflow-hidden">
                      <div className="h-full bg-brand rounded-full" style={{ width: `${val}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card className="md:col-span-7">
            <CardHeader>
              <CardTitle className="text-base">Next Best Action</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {(roadmap?.nextBestActions || readiness.recommendedActions || []).map((action, i) => (
                <div key={i} className="flex items-start gap-3 p-3.5 rounded-xl bg-brand-subtle/50 border border-brand/15">
                  <span className="w-6 h-6 rounded-full bg-brand text-white text-xs font-bold flex items-center justify-center shrink-0">
                    {i + 1}
                  </span>
                  <p className="text-sm text-text leading-snug">{action}</p>
                </div>
              ))}
              {readiness.missingSkills?.length > 0 && (
                <div className="pt-2">
                  <p className="text-xs font-semibold text-text-muted mb-2">Missing Core Skills:</p>
                  <div className="flex flex-wrap gap-1.5">
                    {readiness.missingSkills.map((s) => (
                      <Badge key={s} size="xs" variant="warning">{s}</Badge>
                    ))}
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      )}

      {/* Milestones */}
      <div className="space-y-4">
        {(roadmap?.milestones || []).map((m) => (
          <Card key={m.id}>
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle className="text-base">{m.title}</CardTitle>
                <p className="text-xs text-text-muted mt-0.5">{m.objective} · ~{m.estimatedHours}h</p>
              </div>
              <Badge
                size="sm"
                variant={m.status === "completed" ? "success" : m.status === "in_progress" ? "primary" : "neutral"}
              >
                {m.status.replace("_", " ")}
              </Badge>
            </CardHeader>
            <CardContent className="space-y-2.5">
              {(m.tasks || []).map((task) => (
                <div
                  key={task.id}
                  className="flex items-center justify-between gap-3 p-3 rounded-xl border border-border bg-surface-muted/30"
                >
                  <button
                    type="button"
                    onClick={() => handleToggleTask(task.id, task.completed)}
                    className="flex items-center gap-3 text-left flex-1 cursor-pointer"
                  >
                    {task.completed ? (
                      <CheckCircle2 className="w-4 h-4 text-success shrink-0" />
                    ) : (
                      <Circle className="w-4 h-4 text-text-dim shrink-0" />
                    )}
                    <span className={`text-sm ${task.completed ? "line-through text-text-muted" : "text-text font-medium"}`}>
                      {task.title}
                    </span>
                  </button>
                  {task.resourceUrl && (
                    <Link
                      to={task.resourceUrl}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-brand hover:underline shrink-0"
                    >
                      {task.resourceTitle || "Open"}
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  )}
                </div>
              ))}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
