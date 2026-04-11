import { useState } from "react";
import { Copy, Check, ExternalLink } from "lucide-react";

export default function ShareableLink({ token }) {
  const [copied, setCopied] = useState(false);
  const url = `${window.location.origin}/pitch/${token}`;

  const handleCopy = () => {
    navigator.clipboard.writeText(url);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-surface border border-border rounded-xl p-5 shadow-sm">
      <p className="text-xs font-semibold text-text-lighter uppercase tracking-wide mb-3">Shareable Link</p>
      <div className="flex items-center gap-2">
        <div className="flex-1 flex items-center gap-2 px-3 py-2.5 bg-surface-raised border border-border rounded-lg min-w-0">
          <ExternalLink className="w-3.5 h-3.5 text-text-lighter shrink-0" />
          <span className="text-sm text-text-light truncate font-mono">{url}</span>
        </div>
        <button
          onClick={handleCopy}
          id="copy-pitch-link-btn"
          className="flex items-center gap-1.5 px-4 py-2.5 bg-accent text-white rounded-lg text-sm font-medium hover:bg-accent-hover transition-colors duration-200 cursor-pointer shrink-0"
        >
          {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
          {copied ? "Copied!" : "Copy"}
        </button>
      </div>
      <p className="text-xs text-text-lighter mt-2">Anyone with this link can view the read-only pitch report — no login required.</p>
    </div>
  );
}
