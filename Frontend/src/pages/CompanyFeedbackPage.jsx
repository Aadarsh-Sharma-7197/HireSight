import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import FeedbackFormHeader from "../components/feedback/FeedbackFormHeader";
import RatingDimensions from "../components/feedback/RatingDimensions";
import FeedbackTextArea from "../components/feedback/FeedbackTextArea";
import { Send, CheckCircle2 } from "lucide-react";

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
    if (!allRated) { setError("Please rate all four dimensions before submitting."); return; }
    setError("");
    setSubmitting(true);
    try {
      await api.post("/placement/feedback", { ratings, comments });
      setSubmitted(true);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to submit feedback. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted) return (
    <div className="flex items-center justify-center min-h-[60vh] animate-[fade-in_0.5s_ease-out]">
      <div className="text-center max-w-sm">
        <div className="w-16 h-16 bg-success-subtle rounded-2xl flex items-center justify-center mx-auto mb-5">
          <CheckCircle2 className="w-8 h-8 text-success" />
        </div>
        <h2 className="text-xl font-bold font-display text-text mb-2">Feedback Submitted!</h2>
        <p className="text-text-lighter text-sm leading-relaxed">
          Thank you for your time. Your feedback will help the placement team prepare stronger candidates for your next visit.
        </p>
        <button
          onClick={() => { setSubmitted(false); setRatings({ technical: 0, communication: 0, problemSolving: 0, attitude: 0 }); setComments(""); }}
          className="mt-6 px-5 py-2.5 bg-accent text-white rounded-xl text-sm font-semibold hover:bg-accent-hover transition-colors duration-200 cursor-pointer"
        >
          Submit Another
        </button>
      </div>
    </div>
  );

  return (
    <div className="max-w-2xl mx-auto space-y-6 animate-[fade-in_0.5s_ease-out]">
      <FeedbackFormHeader />

      {error && (
        <div className="p-3.5 rounded-lg bg-error-subtle border border-red-200 text-sm text-red-700">{error}</div>
      )}

      <form onSubmit={handleSubmit} className="space-y-5">
        <RatingDimensions ratings={ratings} onChange={handleRatingChange} />
        <FeedbackTextArea value={comments} onChange={setComments} />

        <button
          type="submit"
          id="submit-feedback-btn"
          disabled={submitting || !allRated}
          className="w-full flex items-center justify-center gap-2 py-3 bg-accent text-white rounded-xl text-sm font-semibold hover:bg-accent-hover shadow-sm hover:shadow-md transition-all duration-200 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <Send className="w-4 h-4" />
          {submitting ? "Submitting..." : "Submit Feedback"}
        </button>
        {!allRated && <p className="text-xs text-center text-text-lighter">Rate all 4 dimensions to enable submission</p>}
      </form>
    </div>
  );
}
