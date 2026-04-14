import { motion, AnimatePresence } from "framer-motion";
import { Building2, MapPin, Briefcase, ExternalLink, Clock, DollarSign, X, CheckCircle2, ChevronRight } from "lucide-react";
import Badge from "../ui/Badge";
import Button from "../ui/Button";

const CompanyDetailModal = ({ company, onClose }) => {
  if (!company) return null;

  const expectedSalary = company.expectedSalary || company.avgCtc;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center px-4 sm:px-6">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-bg/80 backdrop-blur-sm"
        />

        {/* Modal content */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 10 }}
          className="relative w-full max-w-2xl bg-surface border border-border rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
        >
          {/* Subtle background gradient top right */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-accent/5 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/4 pointer-events-none" />

          {/* Header */}
          <div className="flex items-start justify-between p-6 sm:p-8 pb-4 shrink-0 border-b border-border relative z-10">
            <div className="flex gap-4 items-start">
              <div className="w-14 h-14 rounded-2xl bg-surface-raised border border-border flex items-center justify-center shrink-0 shadow-sm mt-1">
                <span className="font-bold text-2xl font-display text-text">{company.name.charAt(0)}</span>
              </div>
              <div>
                <h2 className="text-xl sm:text-2xl font-bold text-text font-display mb-1.5">{company.name}</h2>
                <div className="flex flex-wrap items-center gap-2">
                  <Badge variant="outline" className="text-[10px] uppercase tracking-wider font-bold">{company.type}</Badge>
                  {company.isCurated ? (
                    <Badge variant="secondary" className="text-[10px] uppercase tracking-wider font-bold">Top Company</Badge>
                  ) : (
                    <Badge variant="success" className="text-[10px] uppercase tracking-wider font-bold bg-green-500/10 text-green-600 border-green-200">
                      Currently Hiring
                    </Badge>
                  )}
                </div>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-2 rounded-full hover:bg-surface-secondary text-text-lighter hover:text-text transition-colors -mr-2"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Scrollable Content */}
          <div className="p-6 sm:p-8 space-y-8 overflow-y-auto custom-scrollbar relative z-10 flex-1">
            
            {/* Salary Banner (Prominent) */}
            {expectedSalary && expectedSalary !== "Not specified" && (
              <div className="bg-gradient-to-r from-accent/10 to-accent/5 border border-accent/20 rounded-2xl p-5 flex items-center gap-4">
                <div className="w-12 h-12 bg-white rounded-xl shadow-sm border border-accent/10 flex items-center justify-center shrink-0">
                  <DollarSign className="w-6 h-6 text-accent" />
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-[0.2em] font-mono text-accent font-bold mb-1">Expected Starting Salary</p>
                  <p className="text-xl font-bold font-mono text-text">{expectedSalary}</p>
                </div>
              </div>
            )}

            {/* Info Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6">
              
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-full bg-surface-secondary flex items-center justify-center shrink-0 mt-0.5">
                    <MapPin className="w-4 h-4 text-text-lighter" />
                  </div>
                  <div>
                    <h4 className="text-xs font-semibold text-text-lighter uppercase tracking-wider mb-0.5">Location</h4>
                    <p className="text-sm font-medium text-text">{company.location || 'Multiple Locations'}</p>
                  </div>
                </div>

                {company.hiringMode && company.hiringMode !== "Not specified" && (
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-full bg-surface-secondary flex items-center justify-center shrink-0 mt-0.5">
                      <Briefcase className="w-4 h-4 text-text-lighter" />
                    </div>
                    <div>
                      <h4 className="text-xs font-semibold text-text-lighter uppercase tracking-wider mb-0.5">Hiring Mode</h4>
                      <p className="text-sm font-medium text-text">{company.hiringMode}</p>
                    </div>
                  </div>
                )}
              </div>

              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-full bg-surface-secondary flex items-center justify-center shrink-0 mt-0.5">
                    <Building2 className="w-4 h-4 text-text-lighter" />
                  </div>
                  <div>
                    <h4 className="text-xs font-semibold text-text-lighter uppercase tracking-wider mb-0.5">Source</h4>
                    <p className="text-sm font-medium text-text">{company.postedBy || 'Live Listing'}</p>
                  </div>
                </div>

                {!company.isCurated && company.postedAgo && (
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-full bg-surface-secondary flex items-center justify-center shrink-0 mt-0.5">
                      <Clock className="w-4 h-4 text-text-lighter" />
                    </div>
                    <div>
                      <h4 className="text-xs font-semibold text-text-lighter uppercase tracking-wider mb-0.5">Posted</h4>
                      <p className="text-sm font-medium text-text">{company.postedAgo}</p>
                    </div>
                  </div>
                )}
              </div>

            </div>

            {/* Roles */}
            {company.roles && company.roles.length > 0 && company.roles[0] !== "Not specified" && (
              <div>
                <h4 className="text-xs font-semibold text-text-lighter uppercase tracking-wider mb-3">Available Roles Focus</h4>
                <div className="flex flex-wrap gap-2">
                  {company.roles.map((role, idx) => (
                    <div key={idx} className="flex items-center gap-1.5 px-3 py-1.5 bg-surface-secondary border border-border rounded-lg text-sm text-text font-medium">
                      <CheckCircle2 className="w-3.5 h-3.5 text-accent" />
                      <span>{role}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Description */}
            {company.notes && (
              <div className="bg-surface-secondary/50 border border-border rounded-2xl p-5">
                <h4 className="text-xs font-semibold text-text-lighter uppercase tracking-wider mb-2">Company Insight</h4>
                <p className="text-sm text-text-light leading-relaxed whitespace-pre-wrap">{company.notes}</p>
              </div>
            )}

          </div>

          {/* Footer Action */}
          <div className="p-6 border-t border-border bg-surface shrink-0 flex flex-col sm:flex-row gap-3 relative z-10 w-full justify-end">
            <Button variant="ghost" onClick={onClose} className="sm:mr-auto justify-center">
              Close
            </Button>
            {company.hiringPostUrl && (
              <a href={company.hiringPostUrl} target="_blank" rel="noopener noreferrer" className="block">
                <Button variant="primary" icon={ExternalLink} className="w-full sm:w-auto justify-center">
                  View Job Posting
                </Button>
              </a>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default CompanyDetailModal;