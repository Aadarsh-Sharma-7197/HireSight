import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Building2, Search, AlertCircle, RefreshCw, Globe, Clock } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import DomainSelector from "../components/placement/DomainSelector";
import CompanyCard from "../components/placement/CompanyCard";
import CompanyFilters from "../components/placement/CompanyFilters";
import CompanyListHeader from "../components/placement/CompanyListHeader";
import Button from "../components/ui/Button";

function Skeleton({ className = "" }) {
  return <div className={`skeleton ${className}`} />;
}

function LoadingState() {
  return (
    <div className="space-y-3">
      {Array.from({ length: 8 }).map((_, i) => (
        <Skeleton key={i} className="h-20 rounded-[var(--radius-lg)]" />
      ))}
    </div>
  );
}

function EmptyState({ hasFilters, onClear }) {
  return (
    <div className="flex flex-col items-center justify-center py-16 text-center">
      <div className="w-12 h-12 rounded-[var(--radius-xl)] bg-surface-raised border border-border flex items-center justify-center mb-4">
        <Building2 className="w-5 h-5 text-text-lighter" />
      </div>
      <p className="text-sm font-semibold text-text mb-1">No companies found</p>
      <p className="text-xs text-text-lighter mb-4">
        {hasFilters ? "Try adjusting your filters." : "No results returned for this domain."}
      </p>
      {hasFilters && (
        <Button variant="outline" size="sm" onClick={onClear}>Clear Filters</Button>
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
      setError(err.response?.data?.message || "Failed to fetch company data. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const filteredCompanies = useMemo(() => {
    if (!data?.companies) return [];
    const q = search.toLowerCase();
    return data.companies.filter((c) => {
      const matchSearch = !q
        || c.name.toLowerCase().includes(q)
        || c.roles?.some((r) => r.toLowerCase().includes(q))
        || c.type?.toLowerCase().includes(q)
        || c.notes?.toLowerCase().includes(q);
      const matchTier = tierFilter === "All" || c.tier === tierFilter;
      const matchType = typeFilter === "All" || c.type === typeFilter;
      return matchSearch && matchTier && matchType;
    });
  }, [data, search, tierFilter, typeFilter]);

  const hasFilters = search || tierFilter !== "All" || typeFilter !== "All";

  return (
    <div className="min-h-screen bg-bg px-4 py-8">
      <div className="max-w-6xl mx-auto space-y-8">

        {/* Page header */}
        <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }}>
          <div className="flex items-start justify-between gap-4 flex-wrap">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <div className="w-8 h-8 rounded-[var(--radius-md)] bg-accent-subtle flex items-center justify-center">
                  <Building2 className="w-4 h-4 text-accent" />
                </div>
                <h1 className="text-xl font-bold text-text font-display tracking-tight">
                  Placement Companies
                </h1>
              </div>
              <p className="text-sm text-text-light ml-10">
                Real-time company data by career domain — powered by AI web search
              </p>
            </div>

            <div className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-border bg-surface text-xs text-text-lighter">
              <Globe className="w-3.5 h-3.5 text-accent" />
              Live data · Gemini Search Grounding
            </div>
          </div>
        </motion.div>

        {/* Domain selector card */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05 }}
          className="bg-surface border border-border rounded-[var(--radius-xl)] p-6 shadow-[var(--shadow-sm)]"
        >
          <div className="flex items-center gap-2 mb-5">
            <p className="text-sm font-semibold text-text font-display">Select a Career Domain</p>
            <span className="text-xs text-text-lighter">— choose one to search companies</span>
          </div>

          <DomainSelector
            selected={selectedDomain}
            onSelect={setSelectedDomain}
            disabled={loading}
          />

          <div className="mt-5 flex items-center gap-4 flex-wrap">
            <Button
              onClick={handleSearch}
              disabled={!selectedDomain}
              loading={loading}
              icon={loading ? undefined : Search}
              size="md"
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
                Fetched {new Date(data.searchedAt).toLocaleDateString("en-IN", {
                  day: "2-digit", month: "short", year: "numeric"
                })}
              </div>
            )}
          </div>
        </motion.div>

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
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <div className="mb-4 flex items-center gap-2.5 px-4 py-3 bg-accent-lighter border border-accent/20 rounded-[var(--radius-lg)]">
                <div className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
                <p className="text-sm text-accent font-medium">
                  Searching live web for companies hiring in <span className="font-bold">{selectedDomain}</span>...
                </p>
              </div>
              <LoadingState />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Results */}
        <AnimatePresence>
          {data && !loading && (
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="space-y-5"
            >
              {/* Market insight */}
              {data.marketInsight && (
                <div className="px-5 py-4 bg-accent-lighter border border-accent/15 rounded-[var(--radius-lg)]">
                  <p className="text-xs font-semibold text-accent uppercase tracking-wider mb-1.5 label-caps">
                    Market Insight — {selectedDomain}
                  </p>
                  <p className="text-sm text-text-light leading-relaxed">{data.marketInsight}</p>
                </div>
              )}

              {/* Header with stats + download */}
              <CompanyListHeader
                domain={selectedDomain}
                data={data}
                companies={filteredCompanies.length ? filteredCompanies : (data.companies || [])}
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

              {/* Company list */}
              <div className="space-y-2.5">
                {filteredCompanies.length > 0 ? (
                  filteredCompanies.map((company, i) => (
                    <motion.div
                      key={`${company.name}-${i}`}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.025, duration: 0.2 }}
                    >
                      <CompanyCard company={company} index={i} />
                    </motion.div>
                  ))
                ) : (
                  <EmptyState
                    hasFilters={hasFilters}
                    onClear={() => { setSearch(""); setTierFilter("All"); setTypeFilter("All"); }}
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
            <div className="w-14 h-14 rounded-[var(--radius-xl)] bg-surface border border-border flex items-center justify-center mb-4 shadow-[var(--shadow-sm)]">
              <Search className="w-6 h-6 text-text-lighter" />
            </div>
            <p className="text-sm font-semibold text-text mb-1">Select a domain to get started</p>
            <p className="text-xs text-text-lighter max-w-xs">
              Choose a career domain above and hit Search. We'll fetch live company data using AI-powered web search.
            </p>
          </motion.div>
        )}
      </div>
    </div>
  );
}