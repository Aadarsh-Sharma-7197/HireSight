import { Search, Filter } from "lucide-react";

const DOMAINS = [
  "All", "Full-Stack Development", "Frontend Development", "Backend Development",
  "Data Science & Analytics", "Machine Learning / AI", "DevOps & Cloud Engineering",
  "Mobile App Development", "UI/UX Design", "Cybersecurity", "Product Management",
];

export default function BatchFilters({ search, setSearch, domain, setDomain }) {
  return (
    <div className="flex flex-col sm:flex-row gap-3">
      <div className="relative flex-1">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-lighter" />
        <input
          id="student-search"
          type="text"
          placeholder="Search students by name or email..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full pl-9 pr-4 py-2.5 text-sm bg-surface border border-border rounded-lg text-text placeholder:text-text-lighter focus:outline-none focus:ring-2 focus:ring-accent/30 focus:border-accent transition-all"
        />
      </div>

      <div className="relative">
        <Filter className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-lighter pointer-events-none" />
        <select
          id="domain-filter"
          value={domain}
          onChange={(e) => setDomain(e.target.value === "All" ? "" : e.target.value)}
          className="pl-9 pr-8 py-2.5 text-sm bg-surface border border-border rounded-lg text-text focus:outline-none focus:ring-2 focus:ring-accent/30 focus:border-accent transition-all cursor-pointer appearance-none min-w-48"
        >
          {DOMAINS.map((d) => <option key={d} value={d}>{d}</option>)}
        </select>
      </div>
    </div>
  );
}
