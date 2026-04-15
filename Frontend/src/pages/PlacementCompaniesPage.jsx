import { useState, useMemo } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Building2,
  Search,
  AlertCircle,
  RefreshCw,
  Globe,
  Clock,
  Sparkles,
  Zap,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";
import DomainSelector from "../components/placement/DomainSelector";
import CompanyCard from "../components/placement/CompanyCard";
import CompanyFilters from "../components/placement/CompanyFilters";
import CompanyListHeader from "../components/placement/CompanyListHeader";
import Button from "../components/ui/Button";
import Card, { CardContent } from "../components/ui/Card";

function SkeletonCompany() {
  return <div className="h-20 skeleton rounded-xl w-full" />;
}

function EmptyResults({ hasFilters, onClear }) {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-center bg-surface-muted/30 border-2 border-dashed border-border rounded-2xl">
      <div className="w-16 h-16 rounded-2xl bg-white border border-border flex items-center justify-center mb-6 shadow-sm">
        <Building2 className="w-8 h-8 text-text-dim opacity-20" />
      </div>
      <h3 className="text-lg font-bold text-text mb-2 font-heading">
        No industrial matches found
      </h3>
      <p className="text-sm text-text-muted mb-8 max-w-xs mx-auto leading-relaxed">
        {hasFilters
          ? "We couldn't find any companies matching your current filter criteria."
          : "Initial search returned no results for this domain. Try refreshing the intelligence feed."}
      </p>
      {hasFilters && (
        <Button variant="outline" size="sm" onClick={onClear}>
          Clear All Filters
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
  const [typeFilter, setTypeFilter] = useState("All");

  const handleSearch = async () => {
    if (!selectedDomain) return;
    setLoading(true);
    setError("");
    setData(null);
    setSearch("");
    setTypeFilter("All");
    try {
      const { data: result } = await api.get("/placement/companies", {
        params: { domain: selectedDomain },
      });
      setData(result);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Failed to synchronize company intelligence. Please try again.",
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
      const matchType = typeFilter === "All" || c.type === typeFilter;
      return matchSearch && matchType;
    });
  }, [data, search, typeFilter]);

  const hasFilters = !!(search || typeFilter !== "All");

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
            Live LinkedIn job listings with salary data, filtered by domain and
            location (India) via RapidAPI.
          </p>
        </div>

        <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-border bg-surface text-xs text-text-lighter shadow-[var(--shadow-xs)]">
          <Globe className="w-3.5 h-3.5 text-accent" />
          RapidAPI · Jobs API · LinkedIn / Bing Jobs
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
            {loading ? "Searching..." : "Search Companies"}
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

      <AnimatePresence mode="wait">
        {error && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="flex items-start gap-4 p-5 rounded-2xl bg-danger-light border border-danger/10"
          >
            <AlertCircle className="w-5 h-5 text-danger shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-bold text-danger">
                Intelligence Failure
              </p>
              <p className="text-xs text-danger/80 mt-1 font-medium">{error}</p>
            </div>
          </motion.div>
        )}

        {loading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="space-y-6"
          >
            <div className="flex items-center gap-4 px-6 py-4 bg-brand/5 border border-brand/10 rounded-2xl animate-pulse">
              <div className="w-2 h-2 rounded-full bg-brand" />
              <p className="text-sm font-bold text-brand tracking-tight">
                Mapping corporate landscape for{" "}
                <span className="uppercase">{selectedDomain}</span>...
              </p>
            </div>
            <div className="grid grid-cols-1 gap-4">
              {[...Array(6)].map((_, i) => (
                <SkeletonCompany key={i} />
              ))}
            </div>
          </motion.div>
        )}

        {data && !loading && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="space-y-8"
          >
            {data.marketInsight && (
              <Card className="bg-text text-white border-none shadow-xl relative overflow-hidden group">
                <div className="absolute top-0 right-0 p-8 opacity-[0.03] pointer-events-none">
                  <Sparkles className="w-40 h-40" />
                </div>
                <CardContent className="p-8 relative z-10">
                  <div className="flex items-center gap-3 mb-4">
                    <Zap className="w-5 h-5 text-white" />
                    <h4 className="text-[10px] font-bold uppercase tracking-widest text-white/50">
                      Market Intelligence Summary
                    </h4>
                  </div>
                  <p className="text-base text-white/90 leading-relaxed font-medium">
                    {data.marketInsight}
                  </p>
                </CardContent>
              </Card>
            )}

            <CompanyListHeader
              domain={selectedDomain}
              data={data}
              companies={
                filteredCompanies.length
                  ? filteredCompanies
                  : data.companies || []
              }
            />

            <div className="bg-white border border-border rounded-2xl p-6 shadow-sm overflow-hidden">
              <CompanyFilters
                search={search}
                onSearch={setSearch}
                type={typeFilter}
                onType={setTypeFilter}
                total={data.companies?.length || 0}
                filtered={filteredCompanies.length}
              />
            </div>

            <div className="grid grid-cols-1 gap-4">
              {filteredCompanies.length > 0 ? (
                filteredCompanies.map((company, i) => (
                  <motion.div
                    key={`${company.name}-${i}`}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.03 }}
                  >
                    <CompanyCard company={company} index={i} />
                  </motion.div>
                ))
              ) : (
                <EmptyResults
                  hasFilters={hasFilters}
                  onClear={() => {
                    setSearch("");
                    setTypeFilter("All");
                  }}
                />
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {!data && !loading && !error && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="flex flex-col items-center justify-center py-20 text-center"
        >
          <div className="w-20 h-20 rounded-3xl bg-surface-muted border border-border flex items-center justify-center mb-8 shadow-sm">
            <Search className="w-8 h-8 text-text-dim opacity-20" />
          </div>
          <h3 className="text-xl font-bold text-text mb-2 font-heading">
            Start Industrial Exploration
          </h3>
          <p className="text-sm text-text-muted max-w-sm mx-auto leading-relaxed">
            Select a career domain above and initialize the identifying engine
            to discover hiring partners.
          </p>
        </motion.div>
      )}
    </div>
  );
}
