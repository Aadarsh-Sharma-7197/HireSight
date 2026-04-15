import { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import GapReportHeader from "../components/gapReport/GapReportHeader";
import FailurePatternCharts from "../components/gapReport/FailurePatternCharts";
import GapFindings from "../components/gapReport/GapFindings";
import { 
  AlertCircle, 
  MessageSquareDot, 
  RefreshCw, 
  BarChart2, 
  Zap, 
  Target, 
  ShieldAlert,
  Info,
  TrendingUp,
  Brain
} from "lucide-react";
import DashboardHeader from "../components/dashboard/DashboardHeader";
import LoadingState from "../components/dashboard/LoadingState";
import EmptyState from "../components/dashboard/EmptyState";
import Button from "../components/ui/Button";
import Badge from "../components/ui/Badge";
import Card, { CardHeader, CardTitle, CardDescription, CardContent } from "../components/ui/Card";

export default function GapReportPage() {
  const { api } = useAuth();
  const [report, setReport] = useState(null);
  const [loading, setLoading] = useState(true);
  const [analyzing, setAnalyzing] = useState(false);
  const [error, setError] = useState("");

  const fetchReport = async () => {
    try {
      const { data } = await api.get("/placement/gap-report");
      setReport(data.report);
    } catch {
      setReport(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReport();
  }, []);

  const handleAnalyze = async () => {
    setAnalyzing(true);
    setError("");
    try {
      const { data } = await api.post("/placement/gap-analysis");
      setReport(data.report);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Diagnostic protocol failure. Ensure corporate feedback datasets are present."
      );
    } finally {
      setAnalyzing(false);
    }
  };

  if (loading && !report) return <LoadingState message="Extracting diagnostic patterns..." fullScreen />;

  return (
    <div className="max-w-7xl mx-auto space-y-10 pb-16">
      <DashboardHeader
        title="Diagnostic Gap Analysis"
        subtitle="AI-Powered identification of placement readiness discrepancies based on corporate feedback."
        badge="Institutional Audit"
        icon={ShieldAlert}
        actions={report && (
          <Button variant="secondary" size="sm" icon={RefreshCw} onClick={handleAnalyze} loading={analyzing}>
            Rerunning Diagnostic
          </Button>
        )}
      />

      <div className="animate-in fade-in duration-700">
        <GapReportHeader
          analyzing={analyzing}
          lastUpdated={report?.updatedAt}
          feedbackCount={report?.feedbackCount}
          onAnalyze={handleAnalyze}
        />
      </div>

      {error && (
        <div className="flex items-start gap-4 p-5 rounded-2xl bg-danger-light border border-danger/10 animate-in slide-in-from-top-2">
          <AlertCircle className="w-5 h-5 text-danger shrink-0 mt-0.5" />
          <div>
            <p className="text-sm font-bold text-danger">Analysis Interrupted</p>
            <p className="text-xs text-danger/80 mt-1 font-medium">{error}</p>
          </div>
        </div>
      )}

      {!report ? (
        <EmptyState
          icon={MessageSquareDot}
          title="No Diagnostic Data"
          description="Once corporate feedback is synchronized, run the diagnostic protocol to identify institutional talent gaps."
          actionLabel="Execute Gap Analysis"
          onAction={handleAnalyze}
        />
      ) : (
        <div className="space-y-10 animate-in fade-in duration-1000">
          <div className="grid lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-12 xl:col-span-7">
               <FailurePatternCharts
                dimensionScores={report.analysis?.dimensionScores}
              />
            </div>
            <div className="lg:col-span-12 xl:col-span-5 h-full">
               <Card className="h-full border-none shadow-xl bg-white p-0 overflow-hidden">
                  <CardHeader border={true} className="bg-surface-muted/30 p-8">
                    <CardTitle className="text-sm flex items-center gap-3">
                      <TrendingUp className="w-4 h-4 text-brand" /> Industrial Trends
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="p-8 space-y-8">
                     <div className="space-y-4">
                        <div className="flex items-center gap-3">
                          <Zap className="w-4 h-4 text-brand" />
                          <h4 className="text-[10px] font-bold text-text-muted uppercase tracking-widest">Macro Summary</h4>
                        </div>
                        <p className="text-sm text-text font-medium leading-[1.6]">
                          {report.analysis?.summary || 'Aggregating cross-domain feedback patterns...'}
                        </p>
                     </div>
                     
                     <div className="grid grid-cols-2 gap-4 pt-4 border-t border-border">
                        <div className="p-4 rounded-2xl bg-surface-muted/50 border border-border">
                           <p className="text-[10px] font-bold text-text-muted uppercase tracking-widest mb-1">Feedback Points</p>
                           <p className="text-2xl font-bold text-text font-tabular">{report.feedbackCount || 0}</p>
                        </div>
                        <div className="p-4 rounded-2xl bg-brand/5 border border-brand/10">
                           <p className="text-[10px] font-bold text-brand uppercase tracking-widest mb-1">Active Gaps</p>
                           <p className="text-2xl font-bold text-brand font-tabular">{report.analysis?.topGaps?.length || 0}</p>
                        </div>
                     </div>
                  </CardContent>
               </Card>
            </div>
          </div>

          <div className="space-y-8">
            <div className="flex items-center gap-4">
               <div className="w-10 h-10 rounded-2xl bg-brand/10 flex items-center justify-center text-brand">
                  <Target className="w-5 h-5" />
               </div>
               <div>
                  <h3 className="text-xl font-bold text-text font-heading tracking-tight">Diagnostic Findings</h3>
                  <p className="text-sm text-text-muted font-medium">Critical discrepancies identified via corporate feedback analysis.</p>
               </div>
            </div>
            <GapFindings
              gaps={report.analysis?.topGaps}
              summary={report.analysis?.summary}
            />
          </div>
          
          <div className="p-10 bg-text border-none rounded-[2.5rem] text-white relative overflow-hidden group shadow-2xl shadow-text/10">
              <div className="absolute top-0 right-0 p-12 opacity-[0.03] pointer-events-none group-hover:scale-110 transition-transform">
                <Brain className="w-64 h-64" />
              </div>
              <div className="relative z-10 max-w-2xl">
                <Badge variant="primary" size="lg" className="bg-white/10 text-brand-light border-white/5 mb-6 uppercase tracking-widest font-mono pr-4 px-3.5">Phase-wise Remediation</Badge>
                <h4 className="text-2xl font-bold text-white font-heading mb-4">Strategic Improvement Ritual</h4>
                <p className="text-base text-white/70 leading-relaxed font-medium mb-10">
                  Based on identified gaps, the system suggests immediate curriculum adjustments to align student output with corporate expectations.
                </p>
                <Button variant="secondary" className="bg-white text-text border-none hover:bg-white/90 h-12 px-8" iconRight={TrendingUp}>View Remediation Plan</Button>
              </div>
          </div>
        </div>
      )}
    </div>
  );
}
