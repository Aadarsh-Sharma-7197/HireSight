import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import {
  Dna,
  BadgeCheck,
  MessageSquare,
  FileText,
  ArrowRight,
  CheckCircle2,
  Clock,
  Search,
  Bell,
  MoreVertical,
  Activity,
  Users,
} from "lucide-react";
import Button from "../components/ui/Button";
import Badge from "../components/ui/Badge";

const featureCards = [
  {
    icon: Dna,
    title: "Career DNA Report",
    description: "Cognitive mapping & automated domain alignment.",
    to: "/dashboard/career-dna",
    badge: "Available",
    colorClass: "group-hover:text-accent group-hover:bg-accent-subtle",
  },
  {
    icon: BadgeCheck,
    title: "Skill Verification",
    description: "Empirical skill validation through isolated challenges.",
    to: "/dashboard/skill-verification",
    badge: "Coming Soon",
    colorClass: "group-hover:text-blue-500 group-hover:bg-blue-500/10",
    comingSoon: true,
  },
  {
    icon: MessageSquare,
    title: "Mock Interview",
    description: "Dynamic neural-driven technical interview simulation.",
    to: "/dashboard/mock-interview",
    badge: "Coming Soon",
    colorClass: "group-hover:text-amber-500 group-hover:bg-amber-500/10",
    comingSoon: true,
  },
  {
    icon: FileText,
    title: "Dossier & Analytics",
    description: "Exportable progress reports and gap analysis.",
    to: "/dashboard/reports",
    badge: "Coming Soon",
    colorClass: "group-hover:text-purple-500 group-hover:bg-purple-500/10",
    comingSoon: true,
  },
];

export default function StudentDashboard() {
  const { user, api } = useAuth();
  const [dnaStatus, setDnaStatus] = useState(null);
  const [domainSummary, setDomainSummary] = useState(null);

  useEffect(() => {
    const checkDna = async () => {
      try {
        const { data } = await api.get("/career-dna/report");
        if (data.report) {
          setDnaStatus("completed");
          setDomainSummary({
            primaryDomain:
              data.report.domainFit?.primaryDomain || "Not Available",
            confidence: data.report.domainFit?.confidence || 0,
            secondaryDomains: data.report.domainFit?.secondaryDomains || [],
          });
        } else {
          setDnaStatus(data.status === "pending" ? "pending" : "not_started");
          setDomainSummary(null);
        }
      } catch {
        setDnaStatus("not_started");
        setDomainSummary(null);
      }
    };
    checkDna();
  }, [api]);

  const stats = [
    {
      label: "Career DNA",
      value: dnaStatus === "completed" ? "Synchronized" : "Pending",
      icon: dnaStatus === "completed" ? CheckCircle2 : Clock,
      active: true,
    },
    {
      label: "Skills Verified",
      value: "—",
      icon: BadgeCheck,
    },
    {
      label: "Simulations",
      value: "—",
      icon: MessageSquare,
    },
    {
      label: "Readiness Index",
      value: "N/A",
      icon: FileText,
    },
  ];

  return (
    <div className="min-h-screen bg-bg flex justify-center w-full px-2 sm:px-6 py-6">
      <div className="max-w-7xl w-full grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-8">
        {/* MAIN COLUMN */}
        <div className="flex flex-col">
          {/* Top Nav (Mocked) */}
          <div className="flex items-center justify-between mb-8">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-lighter" />
              <input
                type="text"
                placeholder="Search subsystems..."
                className="w-full bg-surface-secondary border border-border rounded-full pl-10 pr-4 py-2 text-sm text-text focus:outline-none focus:border-text transition-colors"
              />
            </div>
          </div>

          {/* Hero Banner */}
          <div className="bg-white border border-border rounded-2xl p-6 sm:p-7 text-text mb-8 relative overflow-hidden">
            {/* Subtle light flares */}
            <div className="absolute top-0 right-0 w-100 h-100 bg-accent/10 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/4 pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-75 h-75 bg-surface-secondary rounded-full blur-[60px] translate-y-1/2 -translate-x-1/2 pointer-events-none" />

            <div className="relative z-10 max-w-xl">
              <p className="text-text-lighter font-mono text-[10px] tracking-[0.2em] uppercase mb-2.5">
                Core Subsystem
              </p>
              <h2 className="text-2xl sm:text-[1.75rem] font-bold font-display tracking-tight mb-3 leading-tight text-text">
                Sharpen Your Trajectory with Career DNA
              </h2>
              <p className="text-text-light text-sm mb-5 max-w-lg leading-relaxed">
                Map your cognitive patterns and uncover the technical domains
                you were naturally built to excel in.
              </p>

              {dnaStatus === "completed" && domainSummary && (
                <div className="mb-5 rounded-lg border border-border bg-surface-secondary px-3.5 py-2.5">
                  <p className="text-[10px] uppercase tracking-[0.18em] text-text-lighter font-mono">
                    Suggested Domain
                  </p>
                  <p className="mt-1 text-base sm:text-lg font-semibold text-text font-display leading-snug">
                    {domainSummary.primaryDomain}
                  </p>
                  <p className="text-xs text-text-light mt-0.5">
                    Confidence: {domainSummary.confidence}%
                  </p>
                </div>
              )}

              <Link to="/dashboard/career-dna">
                <Button variant="primary" className="text-sm px-4 py-2">
                  {dnaStatus === "completed" ? "View Career DNA" : "Start Now"}{" "}
                  <ArrowRight className="w-4 h-4 ml-1" />
                </Button>
              </Link>
            </div>
          </div>

          {/* Horizontal Stats Row */}
          <div className="flex flex-wrap gap-4 mb-10">
            {stats.map((stat, i) => (
              <div
                key={i}
                className="flex-1 min-w-35 bg-surface-secondary rounded-full border border-border px-4 py-2.5 flex items-center gap-3"
              >
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${stat.active ? "bg-accent/10 text-accent" : "bg-surface text-text-lighter border border-border"}`}
                >
                  <stat.icon className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-[10px] text-text-lighter font-mono uppercase tracking-wider">
                    {stat.label}
                  </p>
                  <p className="text-sm font-semibold text-text">
                    {stat.value}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Section label */}
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold text-text font-display">
              Action Subsystems
            </h2>
          </div>

          {/* Feature cards layout */}
          <div className="grid sm:grid-cols-2 gap-4">
            {featureCards
              .filter((f) => f.title !== "Career DNA Report")
              .map((card, i) => (
                <div key={i}>
                  <div className="group border border-border bg-surface rounded-2xl p-5 hover:border-text/20 transition-all duration-300 cursor-pointer overflow-hidden flex flex-col h-full relative">
                    <div className="absolute left-0 top-0 bottom-0 w-1 bg-transparent group-hover:bg-accent transition-colors duration-300" />

                    <div className="flex items-center justify-between mb-4">
                      <div
                        className={`w-10 h-10 rounded-lg bg-surface-secondary border border-border flex items-center justify-center shrink-0 transition-all duration-300 ${card.colorClass}`}
                      >
                        <card.icon className="w-5 h-5" />
                      </div>
                      <Badge
                        variant="neutral"
                        className="bg-surface-secondary border-none text-[0.65rem] py-0.5 px-2"
                      >
                        {card.badge}
                      </Badge>
                    </div>

                    <h3 className="font-semibold text-text mb-1">
                      {card.title}
                    </h3>
                    <p className="text-xs text-text-light mb-6 flex-1">
                      {card.description}
                    </p>

                    <Link
                      to={card.to}
                      className={`w-full flex items-center justify-center gap-2 py-2 rounded-lg border text-sm font-medium transition-all duration-300 ${
                        card.comingSoon
                          ? "border-transparent text-text-lighter bg-surface-secondary pointer-events-none"
                          : "border-border text-text hover:bg-text hover:text-surface"
                      }`}
                    >
                      Access <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              ))}
          </div>

          {/* Lower section table placeholder */}
          <div className="mt-10">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-text font-display">
                Your Activity
              </h2>
              <span className="text-xs text-accent font-medium cursor-pointer">
                See all
              </span>
            </div>
            <div className="w-full border border-border rounded-xl bg-surface p-6 flex flex-col items-center justify-center text-center min-h-37.5">
              <Activity className="w-6 h-6 text-text-lighter mb-2" />
              <p className="text-sm text-text-light">
                No recent activity found.
              </p>
            </div>
          </div>
        </div>

        {/* RIGHT SIDEBAR COLUMN */}
        <div className="hidden lg:flex flex-col border-l border-border pl-8 py-2 border-dashed">
          <div className="flex items-center justify-end gap-5 mb-10">
            <div className="relative">
              <Bell className="w-5 h-5 text-text-light" />
              <div className="absolute top-0 right-0 w-2 h-2 bg-accent rounded-full border border-surface" />
            </div>
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-surface border border-border flex items-center justify-center overflow-hidden">
                <span className="text-sm font-bold text-text">
                  {user?.name?.charAt(0).toUpperCase()}
                </span>
              </div>
              <div className="flex items-center gap-1">
                <span className="text-sm font-medium text-text">
                  {user?.name?.split(" ")[0]}
                </span>
              </div>
            </div>
          </div>

          <div className="mb-6 flex items-center justify-between">
            <h3 className="font-semibold text-text">Statistic</h3>
            <MoreVertical className="w-4 h-4 text-text-lighter" />
          </div>

          <div className="flex flex-col items-center mb-8">
            {/* Placeholder for Circular Chart */}
            <div className="w-32 h-32 rounded-full border-[6px] border-surface-secondary border-t-accent border-r-accent flex items-center justify-center mb-4 relative">
              <div className="absolute -top-1 -right-1 bg-accent text-white text-[10px] font-bold px-1.5 rounded-full border-2 border-surface">
                32%
              </div>
              <div className="w-20 h-20 bg-surface border border-border rounded-full flex items-center justify-center">
                <span className="text-2xl font-bold font-mono text-text">
                  32%
                </span>
              </div>
            </div>
            <h4 className="font-bold text-text font-display text-lg mb-1">
              Good Morning {user?.name?.split(" ")[0]}{" "}
              <span role="img" aria-label="fire">
                🔥
              </span>
            </h4>
            <p className="text-xs text-text-light text-center px-4">
              Continue your readiness to achieve your target!
            </p>
          </div>

          {/* Chart Placeholder Box */}
          <div className="w-full h-32 border border-border border-dashed rounded-xl flex items-center justify-center mb-10 bg-surface-secondary/30">
            <div className="flex items-end gap-3 h-16">
              <div className="w-6 bg-accent/20 rounded-t h-[40%]" />
              <div className="w-6 bg-accent/40 rounded-t h-[70%]" />
              <div className="w-6 bg-accent rounded-t h-full" />
              <div className="w-6 bg-accent/20 rounded-t h-[30%]" />
            </div>
          </div>

          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-text">Suggested Paths</h3>
            <div className="w-6 h-6 rounded-full border border-border flex items-center justify-center">
              <span className="text-text-lighter text-xs">+</span>
            </div>
          </div>

          <div className="flex flex-col gap-3">
            {[1, 2, 3].map((_, i) => (
              <div
                key={i}
                className="flex items-center justify-between p-3 border border-border rounded-xl"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-surface-secondary flex items-center justify-center">
                    <Users className="w-4 h-4 text-text-lighter" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-text mt-1">
                      Domain Architect
                    </p>
                    <p className="text-[10px] text-text-light uppercase tracking-widest font-mono">
                      System Design
                    </p>
                  </div>
                </div>
                <span className="text-xs font-semibold text-accent border border-accent/20 bg-accent/5 px-2 py-1 rounded-lg">
                  Follow
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
