import { useState } from "react";
import { Copy, Check, Link2, ExternalLink } from "lucide-react";

export default function ShareableLink({ token }) {
  const [copied, setCopied] = useState(false);
  const url = `${window.location.origin}/pitch/${token}`;

  const handleCopy = () => {
    navigator.clipboard.writeText(url);
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  return (
    <div className="bg-surface rounded-[var(--radius-xl)] border border-border overflow-hidden shadow-[var(--shadow-sm)]">
      <div className="flex items-center gap-2.5 px-5 py-3.5 border-b border-border bg-surface-raised">
        <div className="w-5 h-5 rounded-full bg-success-subtle flex items-center justify-center">
          <span className="w-1.5 h-1.5 rounded-full bg-success" />
        </div>
        <p className="text-xs font-semibold text-text">Shareable Report Link</p>
        <p className="text-xs text-text-lighter ml-auto">No login required for viewers</p>
      </div>

      <div className="flex items-center gap-3 p-4">
        <div className="flex-1 flex items-center gap-2.5 h-10 px-3.5 bg-surface-raised border border-border rounded-[var(--radius-lg)] min-w-0">
          <Link2 className="w-3.5 h-3.5 text-text-lighter shrink-0" />
          <span className="text-xs text-text-light truncate font-mono">{url}</span>
        </div>

        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="w-10 h-10 flex items-center justify-center rounded-[var(--radius-lg)] border border-border bg-surface hover:bg-surface-raised hover:border-border-strong transition-all duration-150 text-text-lighter hover:text-text shrink-0"
          title="Open in new tab"
        >
          <ExternalLink className="w-3.5 h-3.5" />
        </a>

        <button
          onClick={handleCopy}
          id="copy-pitch-link-btn"
          className={`flex items-center gap-1.5 h-10 px-4 rounded-[var(--radius-lg)] text-xs font-semibold shrink-0 transition-all duration-200 cursor-pointer ${
            copied
              ? "bg-success text-white shadow-[0_2px_8px_rgba(16,185,129,0.3)]"
              : "bg-accent text-white hover:bg-accent-hover shadow-[0_2px_8px_rgba(13,147,115,0.3)]"
          }`}
        >
          {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
          {copied ? "Copied!" : "Copy"}
        </button>
      </div>
    </div>
  );
}