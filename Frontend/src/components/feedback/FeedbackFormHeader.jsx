import { Building2 } from "lucide-react";

export default function FeedbackFormHeader() {
  return (
    <div>
      <div className="flex items-center gap-2 mb-1">
        <Building2 className="w-5 h-5 text-feat-blue" />
        <span className="label-caps text-feat-blue">Company Portal</span>
      </div>
      <h1 className="text-2xl font-bold font-display text-text tracking-tight">Post-Visit Feedback</h1>
      <p className="text-text-lighter text-sm mt-1">
        Your honest feedback helps colleges improve the next batch of candidates. Takes less than 2 minutes.
      </p>
    </div>
  );
}
