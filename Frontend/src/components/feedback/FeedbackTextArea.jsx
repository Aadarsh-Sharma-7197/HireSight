import { MessageSquare } from "lucide-react";

export default function FeedbackTextArea({ value, onChange }) {
  return (
    <div className="bg-surface border border-border rounded-xl p-5 shadow-sm">
      <div className="flex items-center gap-2 mb-3">
        <MessageSquare className="w-4 h-4 text-text-lighter" />
        <p className="text-sm font-medium text-text">Additional Comments <span className="text-text-lighter font-normal">(optional)</span></p>
      </div>
      <textarea
        id="feedback-comments"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        rows={4}
        placeholder="Share any specific observations about student performance, areas they excelled, or suggestions to improve the batch..."
        className="w-full px-4 py-3 text-sm bg-surface-raised border border-border rounded-lg text-text placeholder:text-text-lighter resize-none focus:outline-none focus:ring-2 focus:ring-accent/30 focus:border-accent transition-all"
      />
      <p className="text-xs text-text-lighter mt-2">{value.length}/500 characters</p>
    </div>
  );
}
