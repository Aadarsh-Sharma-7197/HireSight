import { Search, ChevronDown } from "lucide-react";
import { clsx } from "clsx";

const DOMAINS = [
  "All", "Full-Stack Development", "Frontend Development", "Backend Development",
  "Data Science & Analytics", "Machine Learning / AI", "DevOps & Cloud Engineering",
  "Mobile App Development", "UI/UX Design", "Cybersecurity", "Product Management",
];

export default function BatchFilters({ search, setSearch, domain, setDomain }) {
  return (
    <div className="flex flex-col sm:flex-row gap-3">
      <div className="relative flex-1">
        <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-text-lighter pointer-events-none" />
        <input
          id="student-search"
          type="text"
          placeholder="Search by name or email..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className={clsx(
            "w-full h-10 pl-10 pr-4 text-sm bg-surface border border-border rounded-[var(--radius-lg)]",
            "text-text placeholder:text-text-lighter",
            "focus:outline-none focus:border-accent/40 focus:shadow-[var(--shadow-focus)]",
            "hover:border-border-strong transition-all duration-200"
          )}
        />
      </div>

      <div className="relative">
        <select
          id="domain-filter"
          value={domain || "All"}
          onChange={(e) => setDomain(e.target.value === "All" ? "" : e.target.value)}
          className={clsx(
            "h-10 pl-4 pr-9 text-sm bg-surface border border-border rounded-[var(--radius-lg)]",
            "text-text appearance-none cursor-pointer min-w-52",
            "focus:outline-none focus:border-accent/40 focus:shadow-[var(--shadow-focus)]",
            "hover:border-border-strong transition-all duration-200"
          )}
        >
          {DOMAINS.map((d) => <option key={d} value={d}>{d}</option>)}
        </select>
        <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-text-lighter pointer-events-none" />
      </div>
    </div>
  );
}