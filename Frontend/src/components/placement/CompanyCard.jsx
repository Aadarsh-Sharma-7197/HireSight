import { clsx } from "clsx";
import { Briefcase, Banknote, Building2, Info, ExternalLink, MapPin, Clock } from "lucide-react";

const TYPE_STYLES = {
  Product:    "bg-violet-500/8 text-violet-700 border-violet-200",
  Service:    "bg-blue-500/8   text-blue-700   border-blue-200",
  Consulting: "bg-amber-500/8  text-amber-700  border-amber-200",
  Startup:    "bg-pink-500/8   text-pink-700   border-pink-200",
  "R&D":      "bg-indigo-500/8 text-indigo-700 border-indigo-200",
  Analytics:  "bg-orange-500/8 text-orange-700 border-orange-200",
  Agency:     "bg-rose-500/8   text-rose-700   border-rose-200",
};

export default function CompanyCard({ company, index = 0, onClick, showHiringStatus = false, showSalary = true, disableLink = false }) {
  const typeStyle = TYPE_STYLES[company.type] || "bg-surface-raised text-text-lighter border-border";

  const targetUrl = company.hiringPostUrl;
  const hasExternalLink = Boolean(targetUrl && !disableLink);
  const handleKeyDown = onClick
    ? (event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          onClick();
        }
      }
    : undefined;

  const CardContent = (
    <div className={clsx(
      "group flex flex-col sm:flex-row sm:items-center gap-4",
      "bg-surface border border-border rounded-[var(--radius-xl)] px-5 py-4",
      "transition-all duration-200 outline-none decoration-transparent",
      "hover:border-accent/20 hover:shadow-[var(--shadow-md)]",
      onClick ? "cursor-pointer" : "",
      "relative overflow-hidden"
    )}
    onClick={onClick}
    role={onClick ? "button" : undefined}
    tabIndex={onClick ? 0 : undefined}
    onKeyDown={handleKeyDown}
    >
      {/* Visual indicator for clickable card */}
      {hasExternalLink && <div className="absolute top-0 left-0 w-1 h-full bg-accent opacity-0 group-hover:opacity-100 transition-opacity" />}

      {/* Index */}
      <div className="w-8 h-8 rounded-[var(--radius-md)] bg-surface-raised border border-border flex items-center justify-center shrink-0 text-[11px] font-bold text-text-lighter font-mono tabular-nums group-hover:border-accent/30 group-hover:text-accent transition-colors">
        {String(index + 1).padStart(2, "0")}
      </div>

      {/* Main info */}
      <div className="flex-1 min-w-0">
        <div className="flex flex-wrap items-center gap-2 mb-1.5">
          <span className="font-bold text-text text-sm font-display group-hover:text-accent transition-colors">{company.name}</span>
          <span className={clsx("inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold border uppercase tracking-wide", typeStyle)}>
            {company.type}
          </span>
          {showHiringStatus && company.isCurated && (
            <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold border uppercase tracking-wide bg-green-500/8 text-green-700 border-green-200">
              Top Company
            </span>
          )}
          {showHiringStatus && !company.isCurated && (
            <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold border uppercase tracking-wide bg-blue-500/8 text-blue-700 border-blue-200">
              Hiring Now
            </span>
          )}
          {hasExternalLink && (
            <span className="flex items-center gap-1 text-[9px] font-bold text-blue-600 bg-blue-50 px-1.5 py-0.5 rounded border border-blue-100 uppercase tracking-tighter">
              <ExternalLink className="w-2.5 h-2.5" /> Apply on LinkedIn
            </span>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
          {company.roles?.length > 0 && (
            <span className="flex items-center gap-1 text-[11px] text-text-lighter">
              <Briefcase className="w-3 h-3 shrink-0" />
              {company.roles.slice(0, 2).join(", ")}
              {company.roles.length > 2 && <span className="text-text-lighter/60"> +{company.roles.length - 2}</span>}
            </span>
          )}
          {company.hiringMode && (
            <span className="flex items-center gap-1 text-[11px] text-text-lighter">
              <Building2 className="w-3 h-3 shrink-0" />
              {company.hiringMode}
            </span>
          )}
          {company.location && (
            <span className="flex items-center gap-1 text-[11px] text-text-lighter">
              <MapPin className="w-3 h-3 shrink-0" />
              {company.location}
            </span>
          )}
        </div>

        {company.notes && (
          <p className="flex items-start gap-1.5 mt-1.5 text-[11px] text-text-lighter leading-snug italic">
            <Info className="w-3 h-3 mt-0.5 shrink-0 opacity-60" />
            {company.notes}
          </p>
        )}
        {company.postedAgo && (
          <p className="flex items-center gap-1.5 mt-1 text-[10px] text-text-lighter/70 leading-snug">
            <Clock className="w-3 h-3 shrink-0" />
            <span>Posted {company.postedAgo}</span>
          </p>
        )}
      </div>

      {showSalary && (
        <div className="flex sm:flex-col items-center sm:items-end gap-2 sm:gap-0.5 shrink-0">
          <div className="flex items-center gap-1 font-bold text-text font-mono tabular-nums">
            <Banknote className="w-3.5 h-3.5 text-accent" />
            <span className="text-sm max-w-[120px] truncate text-right">{company.avgCtc}</span>
          </div>
          <span className="text-[10px] text-text-lighter uppercase tracking-wide">Salary</span>
        </div>
      )}

      {/* Hover action indicator */}
      {hasExternalLink && (
        <div className="absolute right-3 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 translate-x-2 group-hover:translate-x-0 transition-all text-accent hidden sm:block">
          <ExternalLink className="w-4 h-4" />
        </div>
      )}
    </div>
  );

  return hasExternalLink ? (
    <a href={targetUrl} target="_blank" rel="noopener noreferrer" className="block decoration-transparent">
      {CardContent}
    </a>
  ) : CardContent;
}