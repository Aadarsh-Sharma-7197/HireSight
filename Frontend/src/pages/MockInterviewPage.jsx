import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { MessageSquare, Sparkles, CheckCircle2, AlertCircle, RotateCcw, Send } from "lucide-react";
import DashboardHeader from "../components/dashboard/DashboardHeader";
import Card, { CardHeader, CardTitle, CardContent } from "../components/ui/Card";
import Button from "../components/ui/Button";
import Badge from "../components/ui/Badge";

const ROLES = [
  "Full-Stack Development",
  "Frontend Development",
  "Backend Development",
  "Data Science & Analytics",
  "Machine Learning / AI",
  "DevOps & Cloud Engineering",
];

export default function MockInterviewPage() {
  const { api } = useAuth();
  const [role, setRole] = useState("Full-Stack Development");
  const [interviewType, setInterviewType] = useState("technical");
  const [difficulty, setDifficulty] = useState("intermediate");

  const [questions, setQuestions] = useState([]);
  const [answers, setAnswers] = useState({});
  const [aiStatus, setAiStatus] = useState(null);
  const [evaluation, setEvaluation] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleStart = async () => {
    setLoading(true);
    setError("");
    setEvaluation(null);
    try {
      const { data } = await api.post("/intelligence/mock-interview/start", {
        role,
        interviewType,
        difficulty,
      });
      setQuestions(data.questions || []);
      setAiStatus(data.aiStatus);
      setAnswers({});
    } catch (err) {
      setError(err.response?.data?.message || "Failed to generate practice interview.");
    } finally {
      setLoading(false);
    }
  };

  const handleEvaluate = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const qaPairs = questions.map((q) => ({
        question: q.question,
        topic: q.topic,
        answer: answers[q.id] || "",
      }));
      const { data } = await api.post("/intelligence/mock-interview/evaluate", {
        role,
        interviewType,
        difficulty,
        qaPairs,
      });
      setEvaluation(data.evaluation);
      setAiStatus(data.aiStatus);
    } catch (err) {
      setError(err.response?.data?.message || "Evaluation failed. Please retry.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6 pb-16">
      <DashboardHeader
        title="AI Interview Coach"
        subtitle="Practice technical and behavioral interviews with structured feedback. Practice scores do not issue human-verified badges."
        badge="Practice Mode"
        icon={MessageSquare}
      />

      {error && (
        <div className="p-4 rounded-xl bg-danger-light border border-danger/20 flex items-center gap-3 text-sm text-danger">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {questions.length === 0 ? (
        <Card>
          <CardHeader>
            <CardTitle>Configure Practice Session</CardTitle>
          </CardHeader>
          <CardContent className="space-y-5">
            <div className="grid sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-semibold text-text-muted mb-1.5">Target Role</label>
                <select
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  className="w-full rounded-xl border border-border bg-white px-3 py-2.5 text-sm text-text"
                >
                  {ROLES.map((r) => (
                    <option key={r} value={r}>{r}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-text-muted mb-1.5">Interview Type</label>
                <select
                  value={interviewType}
                  onChange={(e) => setInterviewType(e.target.value)}
                  className="w-full rounded-xl border border-border bg-white px-3 py-2.5 text-sm text-text"
                >
                  <option value="technical">Technical</option>
                  <option value="behavioral">Behavioral</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-text-muted mb-1.5">Difficulty</label>
                <select
                  value={difficulty}
                  onChange={(e) => setDifficulty(e.target.value)}
                  className="w-full rounded-xl border border-border bg-white px-3 py-2.5 text-sm text-text"
                >
                  <option value="beginner">Beginner</option>
                  <option value="intermediate">Intermediate</option>
                  <option value="advanced">Advanced</option>
                </select>
              </div>
            </div>

            <Button onClick={handleStart} loading={loading} icon={Sparkles}>
              Start Practice Interview
            </Button>
          </CardContent>
        </Card>
      ) : evaluation ? (
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>Practice Evaluation Summary</CardTitle>
              <p className="text-xs text-text-muted mt-1">{role} · {interviewType} ({difficulty})</p>
            </div>
            <Badge variant="primary" size="md">{evaluation.overallScore}% Score</Badge>
          </CardHeader>
          <CardContent className="space-y-6">
            <p className="text-sm text-text-secondary leading-relaxed">{evaluation.summary}</p>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {Object.entries(evaluation.dimensions || {}).map(([k, v]) => (
                <div key={k} className="rounded-xl border border-border bg-surface-muted/40 p-3.5">
                  <p className="text-[11px] text-text-muted capitalize">{k.replace(/([A-Z])/g, " $1")}</p>
                  <p className="text-xl font-bold font-heading text-text mt-1">{v}%</p>
                </div>
              ))}
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div className="rounded-xl border border-border p-4">
                <p className="text-xs font-bold uppercase tracking-wider text-success mb-2">Strengths</p>
                <ul className="space-y-1.5 text-sm text-text-secondary">
                  {(evaluation.strengths || []).map((s, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-success shrink-0 mt-0.5" />
                      <span>{s}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-xl border border-border p-4">
                <p className="text-xs font-bold uppercase tracking-wider text-warning mb-2">Areas to Improve</p>
                <ul className="space-y-1.5 text-sm text-text-secondary">
                  {(evaluation.areasToImprove || []).map((a, i) => (
                    <li key={i}>• {a}</li>
                  ))}
                </ul>
              </div>
            </div>

            <Button onClick={() => { setQuestions([]); setEvaluation(null); }} variant="outline" icon={RotateCcw}>
              Start New Session
            </Button>
          </CardContent>
        </Card>
      ) : (
        <form onSubmit={handleEvaluate} className="space-y-4">
          {aiStatus === "degraded" && (
            <div className="p-3 rounded-xl bg-warning-light text-warning text-xs font-medium">
              AI question generator is in fallback mode; standard practice questions loaded.
            </div>
          )}
          {questions.map((q, idx) => (
            <Card key={q.id}>
              <CardContent className="space-y-3 pt-5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-brand">Question {idx + 1} · {q.topic}</span>
                  <Badge size="xs" variant="neutral">{q.difficulty}</Badge>
                </div>
                <p className="text-sm font-semibold text-text">{q.question}</p>
                <textarea
                  rows={4}
                  required
                  value={answers[q.id] || ""}
                  onChange={(e) => setAnswers((prev) => ({ ...prev, [q.id]: e.target.value }))}
                  placeholder="Write your structured answer..."
                  className="w-full rounded-xl border border-border bg-surface-muted/30 p-3 text-sm text-text focus:outline-none focus:border-brand"
                />
              </CardContent>
            </Card>
          ))}
          <div className="flex items-center gap-3">
            <Button type="submit" loading={loading} icon={Send}>
              Submit for AI Evaluation
            </Button>
            <Button type="button" variant="ghost" onClick={() => setQuestions([])}>
              Cancel
            </Button>
          </div>
        </form>
      )}
    </div>
  );
}
