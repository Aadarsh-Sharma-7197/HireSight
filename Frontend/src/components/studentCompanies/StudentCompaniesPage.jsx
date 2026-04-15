import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Briefcase, Building2, ExternalLink, RefreshCw, AlertCircle, Sparkles, MapPin, Search } from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import CompanyCard from "../placement/CompanyCard";
import CompanyDetailModal from "./CompanyDetailModal";
import Badge from "../ui/Badge";
import Button from "../ui/Button";

function SkeletonCard() {
  return <div className="h-[72px] skeleton rounded-[var(--radius-xl)]" />;
}

export default function StudentCompaniesPage() {
  const { user, api } = useAuth();
  const [companies, setCompanies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedCompany, setSelectedCompany] = useState(null);
  const [marketInsight, setMarketInsight] = useState("");
  const [studentDomain, setStudentDomain] = useState(user?.careerDna?.domain || "");
  const [domainLoading, setDomainLoading] = useState(!user?.careerDna?.domain);

  useEffect(() => {
    if (!studentDomain) {
      const fetchCareerDna = async () => {
        setDomainLoading(true);
        try {
          const response = await api.get("/career-dna/report");
          const primaryDomain = response.data?.report?.domainFit?.primaryDomain;
          if (primaryDomain) {
            setStudentDomain(primaryDomain);
          }
        } catch (err) {
          console.warn("StudentCompaniesPage: Career DNA report unavailable", err);
        } finally {
          setDomainLoading(false);
        }
      };
      fetchCareerDna();
    }
  }, [api, studentDomain]);

  useEffect(() => {
    if (studentDomain) {
      fetchCompanies();
    }
  }, [studentDomain]);

  const fetchCompanies = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await api.get(`/student-companies/${encodeURIComponent(studentDomain)}`);
      const data = response.data.data;

      setCompanies(data.companies || []);
      setMarketInsight(data.marketInsight || "");
    } catch (err) {
      console.error("Error fetching student companies:", err);
      setError(err.response?.data?.message || "Failed to load companies");
    } finally {
      setLoading(false);
    }
  };

  if (domainLoading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] animate-[fade-in_0.5s_ease-out]">
        <div className="w-12 h-12 rounded-[var(--radius-xl)] bg-surface-raised flex items-center justify-center mb-4 border border-border">
          <RefreshCw className="w-5 h-5 text-accent animate-spin" />
        </div>
        <p className="text-sm font-semibold text-text">Loading DNA Context...</p>
      </div>
    );
  }

  if (!studentDomain) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center animate-[fade-in_0.5s_ease-out]">
        <div className="w-16 h-16 rounded-[var(--radius-2xl)] bg-warning-subtle border border-yellow-200 flex items-center justify-center mb-5 shadow-[var(--shadow-sm)]">
          <AlertCircle className="w-6 h-6 text-yellow-600" />
        </div>
        <p className="text-lg font-semibold text-text mb-2 tracking-tight">
          Complete Your Career DNA
        </p>
        <p className="text-sm text-text-light max-w-sm leading-relaxed mb-6">
          We need to understand your strengths first to recommend the best companies for you.
        </p>
        <Button variant="primary" onClick={() => window.location.href = '/dashboard/career-dna'}>
          Take Assessment Now
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-8 animate-[fade-in_0.5s_ease-out] w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header section */}
      <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <div className="w-7 h-7 rounded-[var(--radius-md)] bg-accent/10 flex items-center justify-center">
              <Briefcase className="w-3.5 h-3.5 text-accent" />
            </div>
            <span className="text-[10px] uppercase font-mono tracking-[0.2em] text-accent font-bold">
              Opportunities
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold font-display text-text tracking-tight mb-2">
            Company Recommendations
          </h1>
          <div className="flex items-center gap-3 flex-wrap">
            <span className="text-sm text-text-lighter">
              Personalized for your career path:
            </span>
            <Badge variant="primary" className="py-0.5 px-2">
              {studentDomain}
            </Badge>
          </div>
        </div>
        {!loading && !error && (
          <Button variant="ghost" size="sm" onClick={fetchCompanies} icon={RefreshCw}>
            Refresh Live Data
          </Button>
        )}
      </div>

      {marketInsight && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-start gap-4 p-5 bg-surface-secondary border border-border rounded-2xl shadow-[var(--shadow-xs)] relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-accent/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
          <div className="w-10 h-10 rounded-[var(--radius-lg)] bg-white border border-border flex items-center justify-center shrink-0 shadow-sm relative z-10">
            <Sparkles className="w-5 h-5 text-accent" />
          </div>
          <div className="relative z-10 pt-0.5">
            <h3 className="text-sm font-bold text-text mb-1 font-display">Live Market Insight</h3>
            <p className="text-sm text-text-light leading-relaxed">{marketInsight}</p>
          </div>
        </motion.div>
      )}

      {error && (
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-error-subtle border border-red-200 rounded-2xl p-6 text-center"
        >
          <AlertCircle className="w-8 h-8 text-error mx-auto mb-3" />
          <p className="text-red-900 font-medium mb-4">{error}</p>
          <Button variant="outline" onClick={fetchCompanies}>Try Again</Button>
        </motion.div>
      )}

      {loading && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
          <div className="flex items-center justify-center p-8">
            <div className="flex flex-col items-center">
              <RefreshCw className="w-6 h-6 text-accent animate-spin mb-4" />
              <p className="text-sm font-medium text-text-light">Scanning live hiring networks...</p>
            </div>
          </div>
          <div className="grid grid-cols-1 gap-3">
            {[...Array(6)].map((_, i) => (
              <SkeletonCard key={i} />
            ))}
          </div>
        </motion.div>
      )}

      {!loading && !error && companies.length > 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
        >
          {companies.map((company, index) => (
            <motion.div
              key={`${company.name}-${index}`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              whileHover={{ y: -4 }}
              className="h-full"
            >
              <div 
                onClick={() => setSelectedCompany(company)}
                className="group h-full bg-surface border border-border rounded-2xl p-5 hover:border-accent/30 hover:shadow-[var(--shadow-md)] transition-all cursor-pointer flex flex-col relative overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-transparent to-surface-secondary opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
                
                <div className="flex items-start justify-between gap-4 mb-4 relative z-10">
                  <div className="w-12 h-12 rounded-[var(--radius-xl)] bg-surface-raised border border-border flex items-center justify-center shrink-0">
                    <span className="font-bold text-lg font-display text-text">{company.name.charAt(0)}</span>
                  </div>
                  <div className="flex flex-col items-end">
                    <Badge variant="outline" className="mb-1 text-[10px] uppercase font-bold tracking-wider">{company.type}</Badge>
                    <Badge variant="success" className="text-[10px] uppercase tracking-wider font-bold">Hiring Now</Badge>
                  </div>
                </div>
                
                <h3 className="font-bold text-text text-lg mb-1 relative z-10 line-clamp-1">{company.name}</h3>
                <div className="flex items-center gap-1.5 text-xs text-text-light mb-4 relative z-10">
                  <MapPin className="w-3 h-3" />
                  <span className="truncate">{company.location || 'Multiple Locations'}</span>
                </div>
                
                {company.roles && company.roles.length > 0 && (
                  <div className="mt-auto pt-4 border-t border-border/60 relative z-10">
                    <p className="text-[10px] uppercase tracking-wider text-text-lighter font-semibold mb-2">Available Roles</p>
                    <div className="flex items-center gap-2">
                       <span className="text-xs font-medium text-text bg-surface-secondary px-2 py-1 rounded truncate max-w-full border border-border">
                         {company.roles[0]}
                       </span>
                       {company.roles.length > 1 && (
                         <span className="text-xs font-semibold text-text-lighter">+{company.roles.length - 1}</span>
                       )}
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </motion.div>
      )}

      {!loading && !error && companies.length === 0 && (
        <div className="flex flex-col items-center justify-center py-20 text-center border border-dashed border-border rounded-3xl bg-surface-secondary/30">
          <Search className="w-10 h-10 text-text-lighter mb-4" />
          <h3 className="text-lg font-semibold text-text mb-1">No Companies Found</h3>
          <p className="text-sm text-text-light max-w-sm">
            We couldn't find any live job listings matching your domain at the moment. Return later as we fetch live updates.
          </p>
        </div>
      )}

      {selectedCompany && (
        <CompanyDetailModal
          company={selectedCompany}
          onClose={() => setSelectedCompany(null)}
        />
      )}
    </div>
  );
}