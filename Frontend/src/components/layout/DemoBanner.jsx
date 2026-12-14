import { useState } from "react";
import { useAuth } from "../../context/AuthContext";
import { Sparkles, RotateCcw } from "lucide-react";

export default function DemoBanner() {
  const { user, resetDemo } = useAuth();
  const [resetting, setResetting] = useState(false);

  if (!user?.isDemo) return null;

  const handleReset = async () => {
    setResetting(true);
    try {
      await resetDemo();
      window.location.reload();
    } catch {
      setResetting(false);
    }
  };

  return (
    <div className="mb-6 px-4 py-2.5 rounded-xl bg-amber-50 border border-amber-200/80 flex flex-wrap items-center justify-between gap-3 text-xs text-amber-900">
      <div className="flex items-center gap-2">
        <Sparkles className="w-3.5 h-3.5 text-amber-600 shrink-0" aria-hidden="true" />
        <span>
          <strong>Demo Workspace</strong> · {user.college || "Apex Institute of Technology (Demo)"} — Isolated synthetic showcase data
        </span>
      </div>
      {user.role === "student" && (
        <button
          type="button"
          onClick={handleReset}
          disabled={resetting}
          className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-white border border-amber-300 text-amber-900 font-semibold hover:bg-amber-100 transition-colors disabled:opacity-50 cursor-pointer"
        >
          <RotateCcw className={`w-3 h-3 ${resetting ? "animate-spin" : ""}`} aria-hidden="true" />
          {resetting ? "Resetting..." : "Reset Demo"}
        </button>
      )}
    </div>
  );
}
