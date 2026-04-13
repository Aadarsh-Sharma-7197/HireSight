import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import {
  ArrowLeft,
  Download,
  TrendingUp,
  CheckCircle,
  Clock,
  FileText,
  Activity,
  Award,
  Calendar,
} from "lucide-react";
import Button from "../components/ui/Button";
import Badge from "../components/ui/Badge";

export default function DossierAnalyticsPage() {
  const { api } = useAuth();
  const navigate = useNavigate();

  const [dossier, setDossier] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchDossier();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const fetchDossier = async () => {
    setLoading(true);
    setError("");

    try {
      const { data } = await api.get("/dossier");
      setDossier(data.dossier);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to load dossier");
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (date) => {
    if (!date) return "N/A";
    return new Date(date).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-bg flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-accent/20 border-t-accent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-text-light">Loading your dossier...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-bg py-8 px-4">
        <div className="max-w-4xl mx-auto">
          <button
            onClick={() => navigate("/dashboard")}
            className="flex items-center gap-2 text-text-lighter hover:text-text mb-6"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Dashboard
          </button>
          <div className="bg-red-500/10 border border-red-500/20 rounded-lg p-4 text-red-500">
            {error}
          </div>
        </div>
      </div>
    );
  }

  if (!dossier) {
    return (
      <div className="min-h-screen bg-bg py-8 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <FileText className="w-16 h-16 text-text-lighter mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-text mb-2">
            No Data Available
          </h2>
          <p className="text-text-light mb-6">
            Complete your Career DNA and other assessments to generate your
            dossier.
          </p>
          <Button
            variant="primary"
            onClick={() => navigate("/dashboard/career-dna")}
          >
            Start Career DNA
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-bg py-6 px-4">
      <div className="max-w-5xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <button
            onClick={() => navigate("/dashboard")}
            className="flex items-center gap-2 text-text-lighter hover:text-text transition-colors text-sm"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Dashboard
          </button>
          <Button
            variant="primary"
            onClick={() => window.print()}
            icon={Download}
            className="text-sm py-2"
          >
            Print Report
          </Button>
        </div>

        {/* Readiness Score */}
        <div className="bg-surface border border-border rounded-xl p-6 mb-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
            <div>
              <h1 className="text-2xl font-bold font-display text-text mb-1">
                Your Placement Readiness
              </h1>
              <p className="text-text-light text-sm">
                Comprehensive analytics based on your assessments
              </p>
            </div>
            <div className="text-center">
              <div className="relative w-32 h-32 mx-auto">
                <svg className="w-full h-full transform -rotate-90">
                  <circle
                    cx="64"
                    cy="64"
                    r="56"
                    stroke="currentColor"
                    strokeWidth="10"
                    fill="none"
                    className="text-surface-secondary"
                  />
                  <circle
                    cx="64"
                    cy="64"
                    r="56"
                    stroke="currentColor"
                    strokeWidth="10"
                    fill="none"
                    strokeDasharray={`${2 * Math.PI * 56}`}
                    strokeDashoffset={`${2 * Math.PI * 56 * (1 - dossier.readinessScore / 100)}`}
                    className="text-accent transition-all duration-1000"
                    strokeLinecap="round"
                  />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <p className="text-xl font-bold text-text">
                      {dossier.readinessScore}%
                    </p>
                    <p className="text-[10px] text-text-lighter">Readiness</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-3 mb-6">
          <div className="bg-surface border border-border rounded-lg p-4">
            <div className="flex items-center gap-2 mb-1.5">
              <CheckCircle className="w-4 h-4 text-green-500" />
              <p className="text-xs text-text-lighter">Career DNA</p>
            </div>
            <p className="text-lg font-bold text-text">
              {dossier.stats.careerDnaCompleted ? "Completed" : "Pending"}
            </p>
          </div>

          <div className="bg-surface border border-border rounded-lg p-4">
            <div className="flex items-center gap-2 mb-1.5">
              <FileText className="w-4 h-4 text-blue-500" />
              <p className="text-xs text-text-lighter">Curriculum</p>
            </div>
            <p className="text-lg font-bold text-text">
              {dossier.stats.curriculumInsightCompleted
                ? "Analyzed"
                : "Not Done"}
            </p>
          </div>

          <div className="bg-surface border border-border rounded-lg p-4">
            <div className="flex items-center gap-2 mb-1.5">
              <Award className="w-4 h-4 text-purple-500" />
              <p className="text-xs text-text-lighter">Interviews</p>
            </div>
            <p className="text-lg font-bold text-text">
              {dossier.stats.totalMockInterviews}
            </p>
          </div>

          <div className="bg-surface border border-border rounded-lg p-4">
            <div className="flex items-center gap-2 mb-1.5">
              <TrendingUp className="w-4 h-4 text-amber-500" />
              <p className="text-xs text-text-lighter">Avg Score</p>
            </div>
            <p className="text-lg font-bold text-text">
              {dossier.stats.avgMockInterviewScore}%
            </p>
          </div>
        </div>

        {/* Career DNA Section */}
        {dossier.careerDna && (
          <div className="bg-surface border border-border rounded-xl p-6 mb-6">
            <h2 className="text-xl font-bold font-display text-text mb-4">
              Career DNA Analysis
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <p className="text-xs text-text-lighter mb-1">Primary Domain</p>
                <p className="text-lg font-bold text-text">
                  {dossier.careerDna.primaryDomain}
                </p>
                <Badge variant="neutral" className="mt-1.5 text-xs">
                  {dossier.careerDna.confidence}% Confidence
                </Badge>
              </div>

              <div>
                <p className="text-xs text-text-lighter mb-1.5">
                  Key Strengths
                </p>
                <ul className="space-y-1.5">
                  {dossier.careerDna.strengths?.map((strength, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-2 text-xs text-text-light"
                    >
                      <CheckCircle className="w-3.5 h-3.5 text-green-500 shrink-0 mt-0.5" />
                      {strength}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        )}

        {/* Curriculum Insight Section */}
        {dossier.curriculumInsight && (
          <div className="bg-surface border border-border rounded-xl p-6 mb-6">
            <h2 className="text-xl font-bold font-display text-text mb-3">
              Curriculum Insight
            </h2>
            <p className="text-text-light text-sm mb-3">
              Target Career:{" "}
              <span className="font-semibold text-text">
                {dossier.curriculumInsight.targetCareer}
              </span>
            </p>
            <p className="text-xs text-text-light">
              {dossier.curriculumInsight.summary}
            </p>
          </div>
        )}

        {/* Recent Activities */}
        <div className="bg-surface border border-border rounded-xl p-6">
          <h2 className="text-xl font-bold font-display text-text mb-4">
            Recent Activities
          </h2>

          {dossier.recentActivities.length === 0 ? (
            <div className="text-center py-6">
              <Activity className="w-10 h-10 text-text-lighter mx-auto mb-2" />
              <p className="text-text-light text-sm">No recent activities</p>
            </div>
          ) : (
            <div className="space-y-2.5">
              {dossier.recentActivities.map((activity, i) => (
                <div
                  key={i}
                  className="flex items-start gap-3 p-3 bg-bg border border-border rounded-lg"
                >
                  <div className="w-8 h-8 rounded-full bg-accent/10 flex items-center justify-center shrink-0">
                    <Activity className="w-4 h-4 text-accent" />
                  </div>
                  <div className="flex-1">
                    <p className="font-semibold text-text text-xs">
                      {activity.title}
                    </p>
                    {activity.description && (
                      <p className="text-xs text-text-light mt-0.5">
                        {activity.description}
                      </p>
                    )}
                    <p className="text-xs text-text-lighter mt-0.5 flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {formatDate(activity.date)}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
