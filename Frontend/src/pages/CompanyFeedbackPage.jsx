import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import FeedbackFormHeader from "../components/feedback/FeedbackFormHeader";
import RatingDimensions from "../components/feedback/RatingDimensions";
import FeedbackTextArea from "../components/feedback/FeedbackTextArea";
import { 
  Send, 
  CheckCircle2, 
  MessageSquare, 
  Building2, 
  ShieldCheck, 
  Star,
  Info,
  ChevronRight,
  ArrowRight
} from "lucide-react";
import Button from "../components/ui/Button";
import Card, { CardHeader, CardTitle, CardDescription, CardContent } from "../components/ui/Card";
import DashboardHeader from "../components/dashboard/DashboardHeader";
import Badge from "../components/ui/Badge";

export default function CompanyFeedbackPage() {
  const { api } = useAuth();
  const [ratings, setRatings] = useState({ technical: 0, communication: 0, problemSolving: 0, attitude: 0 });
  const [comments, setComments] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const handleRatingChange = (key, val) => {
    setRatings((prev) => ({ ...prev, [key]: val }));
  };

  const allRated = Object.values(ratings).every((v) => v > 0);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!allRated) { setError("Tactical assessment incomplete. Please rate all 4 industrial dimensions."); return; }
    setError("");
    setSubmitting(true);
    try {
      await api.post("/placement/feedback", { ratings, comments });
      setSubmitted(true);
    } catch (err) {
      setError(err.response?.data?.message || "Audit submission failed. Please verify your connection.");
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted) return (
    <div className="flex items-center justify-center min-h-[70vh] animate-in fade-in duration-700">
      <div className="text-center max-w-sm space-y-8">
        <div className="w-24 h-24 bg-success-light border-4 border-white shadow-2xl rounded-[2.5rem] flex items-center justify-center mx-auto animate-in zoom-in duration-500">
          <CheckCircle2 className="w-10 h-10 text-success" />
        </div>
        <div className="space-y-3">
          <h2 className="text-2xl font-bold font-heading text-text tracking-tight">Handshake Complete!</h2>
          <p className="text-text-muted text-sm leading-relaxed font-medium">
            Your industrial insights have been synchronized. The institutional TPO will use this data for strategic student remediation.
          </p>
        </div>
        <div className="pt-4 flex flex-col gap-3">
          <Button
            onClick={() => { setSubmitted(false); setRatings({ technical: 0, communication: 0, problemSolving: 0, attitude: 0 }); setComments(""); }}
            className="w-full h-12"
            iconRight={ArrowRight}
          >
            Submit Another Entry
          </Button>
          <Button variant="ghost" size="sm" className="text-text-dim hover:text-text font-bold uppercase tracking-widest text-[10px]">Return to Terminal</Button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="max-w-3xl mx-auto space-y-10 pb-16">
      <DashboardHeader 
        title="Corporate Feedback Nexus"
        subtitle="Provide institutional audit data to help refine candidate readiness for future industrial visits."
        badge="Recruiter Portal"
        icon={Building2}
      />

      <div className="animate-in fade-in duration-1000 space-y-10">
        <div className="bg-surface-muted/30 border border-border rounded-3xl p-8 flex items-start gap-6">
            <div className="w-12 h-12 rounded-2xl bg-white border border-border shadow-sm flex items-center justify-center shrink-0">
                <ShieldCheck className="w-6 h-6 text-brand" />
            </div>
            <div>
                <h4 className="text-sm font-bold text-text font-heading mb-1">Impact Disclaimer</h4>
                <p className="text-xs text-text-muted leading-relaxed font-medium">
                  Your feedback directly influences the <span className="text-brand font-bold">Gap Analysis Model</span>. Quantitative ratings are weighted for institutional curriculum adjustments.
                </p>
            </div>
        </div>

        {error && (
            <div className="p-5 rounded-2xl bg-danger-light border border-danger/10 text-sm font-bold text-danger flex items-center gap-3 animate-in slide-in-from-top-2">
                <AlertCircle className="w-5 h-5" />
                {error}
            </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-10">
            <Card className="border-none shadow-xl bg-white overflow-hidden p-0">
                <CardHeader border={true} className="bg-surface-muted/30 p-8">
                    <CardTitle className="text-sm flex items-center gap-3">
                        <Star className="w-4 h-4 text-brand" /> Industrial Dimensions
                    </CardTitle>
                </CardHeader>
                <CardContent className="p-8">
                    <RatingDimensions ratings={ratings} onChange={handleRatingChange} />
                </CardContent>
            </Card>

            <Card className="border-none shadow-xl bg-white overflow-hidden p-0">
                <CardHeader border={true} className="bg-surface-muted/30 p-8">
                    <CardTitle className="text-sm flex items-center gap-3">
                        <MessageSquare className="w-4 h-4 text-brand" /> Tactical Commentary
                    </CardTitle>
                </CardHeader>
                <CardContent className="p-8">
                    <FeedbackTextArea value={comments} onChange={setComments} />
                </CardContent>
            </Card>

            <div className="space-y-4">
                <Button
                    type="submit"
                    id="submit-feedback-btn"
                    disabled={submitting || !allRated}
                    size="lg"
                    className="w-full h-14 shadow-2xl shadow-brand/10 text-xs font-bold uppercase tracking-[0.15em]"
                    icon={Send}
                    loading={submitting}
                >
                    {submitting ? "Synchronizing Audit..." : "Commit Feedback Dataset"}
                </Button>
                
                {!allRated && (
                    <div className="flex items-center justify-center gap-2 text-[10px] font-bold text-text-muted uppercase tracking-widest">
                        <Info className="w-3.5 h-3.5" />
                        Complete all 4 domains to unlock handshake
                    </div>
                )}
            </div>
        </form>
      </div>
    </div>
  );
}
