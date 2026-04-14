import { useState, useMemo } from "react";
// eslint-disable-next-line no-unused-vars
import { motion, AnimatePresence } from "framer-motion";
import {
  Building2,
  Search,
  AlertCircle,
  RefreshCw,
  Globe,
  Clock,
  Sparkles,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";
import DomainSelector from "../components/placement/DomainSelector";
import CompanyCard from "../components/placement/CompanyCard";
import CompanyFilters from "../components/placement/CompanyFilters";
import CompanyListHeader from "../components/placement/CompanyListHeader";
import Button from "../components/ui/Button";

function SkeletonCard() {
  return <div className="h-[72px] skeleton rounded-[var(--radius-xl)]" />;
}

function EmptyState({ hasFilters, onClear }) {
  return (
    <div className="flex flex-col items-center justify-center py-14 text-center">
      <div className="w-12 h-12 rounded-[var(--radius-xl)] bg-surface-raised border border-border flex items-center justify-center mb-4">
        <Building2 className="w-5 h-5 text-text-lighter" />
      </div>
      <p className="text-sm font-semibold text-text mb-1">No companies found</p>
      <p className="text-xs text-text-lighter mb-4 max-w-xs">
        {hasFilters
          ? "Try loosening your filters."
          : "No results returned for this search."}
      </p>
      {hasFilters && (
        <Button variant="outline" size="sm" onClick={onClear}>
          Clear Filters
        </Button>
      )}
    </div>
  );
}

export default function PlacementCompaniesPage() {
  const { api } = useAuth();

  const [selectedDomain, setSelectedDomain] = useState("");
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [search, setSearch] = useState("");
  const [tierFilter, setTierFilter] = useState("All");
  const [typeFilter, setTypeFilter] = useState("All");

  const handleSearch = async () => {
    if (!selectedDomain) return;
    setLoading(true);
    setError("");
    setData(null);
    setSearch("");
    setTierFilter("All");
    setTypeFilter("All");
    try {
      const { data: result } = await api.get("/placement/companies", {
        params: { domain: selectedDomain },
      });
      setData(result);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Failed to fetch company data. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  };

  const filteredCompanies = useMemo(() => {
    if (!data?.companies) return [];
    const q = search.toLowerCase();
    return data.companies.filter((c) => {
      const matchSearch =
        !q ||
        c.name.toLowerCase().includes(q) ||
        c.roles?.some((r) => r.toLowerCase().includes(q)) ||
        c.type?.toLowerCase().includes(q) ||
        c.notes?.toLowerCase().includes(q);
      const matchTier = tierFilter === "All" || c.tier === tierFilter;
      const matchType = typeFilter === "All" || c.type === typeFilter;
      return matchSearch && matchTier && matchType;
    });
  }, [data, search, tierFilter, typeFilter]);

  const hasFilters = !!(search || tierFilter !== "All" || typeFilter !== "All");

  return (
    <div className="space-y-8 animate-[fade-in_0.5s_ease-out]">
      {/* Page header */}
      <div className="flex items-start justify-between gap-4 flex-wrap">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <div className="w-7 h-7 rounded-[var(--radius-md)] bg-accent-subtle flex items-center justify-center">
              <Building2 className="w-3.5 h-3.5 text-accent" />
            </div>
            <span className="label-caps text-accent">Company Finder</span>
          </div>
          <h1 className="text-2xl font-bold font-display text-text tracking-tight">
            Placement Companies
          </h1>
          <p className="text-sm text-text-lighter mt-1">
            Real-time company data per career domain, powered by AI web search.
          </p>
        </div>

        <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-border bg-surface text-xs text-text-lighter shadow-[var(--shadow-xs)]">
          <Globe className="w-3.5 h-3.5 text-accent" />
          Gemini Search Grounding · Live
        </div>
      </div>

      {/* Domain selector */}
      <div className="bg-surface border border-border rounded-[var(--radius-2xl)] p-6 shadow-[var(--shadow-sm)]">
        <div className="flex items-center gap-2 mb-5">
          <Sparkles className="w-4 h-4 text-accent" />
          <p className="text-sm font-semibold text-text font-display">
            Select a Career Domain
          </p>
          <span className="text-xs text-text-lighter">— then hit Search</span>
        </div>

        <DomainSelector
          selected={selectedDomain}
          onSelect={setSelectedDomain}
          disabled={loading}
        />

        <div className="mt-6 pt-5 border-t border-border flex items-center gap-4 flex-wrap">
          <Button
            onClick={handleSearch}
            disabled={!selectedDomain}
            loading={loading}
            icon={loading ? undefined : Search}
          >
            {loading ? "Searching live data..." : "Search Companies"}
          </Button>

          {data && !loading && (
            <button
              onClick={handleSearch}
              className="flex items-center gap-1.5 text-sm text-text-lighter hover:text-text transition-colors"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              Refresh
            </button>
          )}

          {data?.searchedAt && (
            <div className="flex items-center gap-1.5 text-xs text-text-lighter ml-auto">
              <Clock className="w-3 h-3" />
              {new Date(data.searchedAt).toLocaleDateString("en-IN", {
                day: "2-digit",
                month: "short",
                year: "numeric",
              })}
            </div>
          )}
        </div>
      </div>

      {/* Error */}
      <AnimatePresence>
        {error && (
          <motion.div
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="flex items-start gap-3 p-4 rounded-[var(--radius-lg)] bg-error-subtle border border-red-200"
          >
            <AlertCircle className="w-4 h-4 text-error shrink-0 mt-0.5" />
            <p className="text-sm text-red-700">{error}</p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Loading */}
      <AnimatePresence>
        {loading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="space-y-4"
          >
            <div className="flex items-center gap-2.5 px-4 py-3 bg-accent-lighter border border-accent/20 rounded-[var(--radius-lg)]">
              <div className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
              <p className="text-sm text-accent font-medium">
                Searching live web for{" "}
                <span className="font-bold">{selectedDomain}</span> companies...
              </p>
            </div>
            <div className="space-y-2.5">
              {[...Array(8)].map((_, i) => (
                <SkeletonCard key={i} />
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Results */}
      <AnimatePresence>
        {data && !loading && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="space-y-5"
          >
            {/* Market insight banner */}
            {data.marketInsight && (
              <div className="flex items-start gap-3 px-5 py-4 bg-accent-lighter border border-accent/15 rounded-[var(--radius-xl)]">
                <Sparkles className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                <div>
                  <p className="label-caps text-accent mb-1">
                    Market Insight — {selectedDomain}
                  </p>
                  <p className="text-sm text-text-light leading-relaxed">
                    {data.marketInsight}
                  </p>
                </div>
              </div>
            )}

            {/* Stats + download */}
            <CompanyListHeader
              domain={selectedDomain}
              data={data}
              companies={
                filteredCompanies.length
                  ? filteredCompanies
                  : data.companies || []
              }
            />

            {/* Filters */}
            <div className="bg-surface border border-border rounded-[var(--radius-xl)] p-5 shadow-[var(--shadow-xs)]">
              <CompanyFilters
                search={search}
                onSearch={setSearch}
                tier={tierFilter}
                onTier={setTierFilter}
                type={typeFilter}
                onType={setTypeFilter}
                total={data.companies?.length || 0}
                filtered={filteredCompanies.length}
              />
            </div>

            {/* List */}
            <div className="space-y-2.5">
              {filteredCompanies.length > 0 ? (
                filteredCompanies.map((company, i) => (
                  <motion.div
                    key={`${company.name}-${i}`}
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.02, duration: 0.18 }}
                  >
                    <CompanyCard company={company} index={i} />
                  </motion.div>
                ))
              ) : (
                <EmptyState
                  hasFilters={hasFilters}
                  onClear={() => {
                    setSearch("");
                    setTierFilter("All");
                    setTypeFilter("All");
                  }}
                />
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Initial empty state */}
      {!data && !loading && !error && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="flex flex-col items-center justify-center py-20 text-center"
        >
          <div className="w-16 h-16 rounded-[var(--radius-2xl)] bg-surface border border-border flex items-center justify-center mb-5 shadow-[var(--shadow-sm)]">
            <Search className="w-6 h-6 text-text-lighter" />
          </div>
          <p className="text-sm font-semibold text-text mb-1.5">
            Select a domain to begin
          </p>
          <p className="text-xs text-text-lighter max-w-xs leading-relaxed">
            Choose a career domain above and click Search. Live data is fetched
            via AI-powered web search — no stale lists.
          </p>
        </motion.div>
      )}
    </div>
  );
}
