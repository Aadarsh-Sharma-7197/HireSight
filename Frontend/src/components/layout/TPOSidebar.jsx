import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import {
  LayoutDashboard, FileBarChart2, TrendingUp, LogOut,
  ChevronLeft, ChevronRight, Building2, Zap,
} from "lucide-react";
import { useState } from "react";
import { clsx } from "clsx";

const tpoLinks = [
  { label: "Batch Dashboard",  to: "/tpo",              exact: true, icon: LayoutDashboard, accent: "text-feat-purple",  activeBg: "bg-feat-purple/8"  },
  { label: "Company Finder",   to: "/tpo/companies",                 icon: Building2,       accent: "text-accent",        activeBg: "bg-accent-subtle"  },
  { label: "Pitch Report",     to: "/tpo/pitch-report",              icon: FileBarChart2,   accent: "text-feat-blue",     activeBg: "bg-feat-blue/8"    },
  { label: "Gap Report",       to: "/tpo/gap-report",                icon: TrendingUp,      accent: "text-feat-amber",    activeBg: "bg-warning-subtle" },
];

export default function TPOSidebar() {
  const [collapsed, setCollapsed] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate("/");
  };

  return (
    <aside className={clsx(
      "h-screen sticky top-0 flex flex-col shrink-0",
      "bg-surface border-r border-border",
      "transition-all duration-[350ms] ease-[cubic-bezier(0.16,1,0.3,1)]",
      collapsed ? "w-[72px]" : "w-[260px]"
    )}>

      {/* Brand */}
      <Link
        to="/tpo"
        className="h-16 flex items-center gap-3 px-4 border-b border-border shrink-0 group"
      >
        <div className="w-9 h-9 rounded-[var(--radius-md)] bg-linear-to-br from-feat-purple to-accent flex items-center justify-center shrink-0 shadow-[0_2px_8px_rgba(139,92,246,0.35)]">
          <Zap className="w-4.5 h-4.5 text-white" />
        </div>
        <div className={clsx("overflow-hidden transition-all duration-[350ms]", collapsed ? "w-0 opacity-0" : "w-auto opacity-100")}>
          <p className="text-sm font-bold font-display text-text tracking-tight whitespace-nowrap">TPO Portal</p>
          <p className="text-[10px] text-text-lighter whitespace-nowrap">HireSight · BridgeAI</p>
        </div>
      </Link>

      {/* Section label */}
      {!collapsed && (
        <div className="px-5 pt-6 pb-2">
          <p className="label-caps text-text-lighter">Main Menu</p>
        </div>
      )}

      {/* Nav */}
      <nav className="flex-1 px-3 py-2 space-y-0.5 overflow-y-auto" aria-label="TPO navigation">
        {tpoLinks.map(({ label, to, exact, icon: Icon, accent, activeBg }) => (
          <NavLink
            key={to}
            to={to}
            end={exact}
            className={({ isActive }) => clsx(
              "group relative flex items-center gap-3 px-3 py-2.5 rounded-[var(--radius-md)]",
              "text-sm font-medium transition-all duration-200 ease-out",
              isActive
                ? clsx("font-semibold", accent, activeBg)
                : "text-text-lighter hover:text-text hover:bg-surface-raised"
            )}
          >
            {({ isActive }) => (
              <>
                {isActive && (
                  <span className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-5 rounded-full bg-current" />
                )}
                <Icon className={clsx(
                  "w-4.5 h-4.5 shrink-0 transition-transform duration-200",
                  "group-hover:translate-x-0.5"
                )} />
                <span className={clsx(
                  "transition-all duration-[350ms] whitespace-nowrap overflow-hidden",
                  collapsed ? "w-0 opacity-0" : "w-auto opacity-100"
                )}>
                  {label}
                </span>
              </>
            )}
          </NavLink>
        ))}
      </nav>

      {/* User + logout */}
      <div className="p-3 border-t border-border space-y-1">
        <NavLink
          to="/tpo/profile"
          className={({ isActive }) => clsx(
            "flex items-center gap-3 px-3 py-2.5 rounded-[var(--radius-md)] transition-all duration-200",
            isActive ? "bg-surface-raised" : "hover:bg-surface-raised"
          )}
        >
          <div className="w-8 h-8 rounded-full bg-linear-to-br from-feat-purple/20 to-accent/20 flex items-center justify-center shrink-0 border border-border">
            <span className="text-xs font-bold font-display text-feat-purple">
              {user?.name?.charAt(0).toUpperCase()}
            </span>
          </div>
          <div className={clsx("min-w-0 flex-1 overflow-hidden transition-all duration-[350ms]", collapsed ? "w-0 opacity-0" : "w-auto opacity-100")}>
            <p className="text-sm font-medium text-text truncate font-display">{user?.name}</p>
            <p className="text-[10px] text-text-lighter truncate">Placement Officer</p>
          </div>
        </NavLink>

        <button
          onClick={handleLogout}
          className={clsx(
            "group flex items-center gap-3 px-3 py-2.5 rounded-[var(--radius-md)] w-full cursor-pointer",
            "text-sm font-medium text-text-lighter",
            "hover:bg-error-subtle hover:text-error transition-all duration-200"
          )}
        >
          <LogOut className="w-4.5 h-4.5 shrink-0 transition-transform duration-200 group-hover:-translate-x-0.5" />
          <span className={clsx("transition-all duration-[350ms] whitespace-nowrap overflow-hidden", collapsed ? "w-0 opacity-0" : "w-auto opacity-100")}>
            Log Out
          </span>
        </button>
      </div>

      {/* Collapse toggle */}
      <button
        onClick={() => setCollapsed(!collapsed)}
        aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
        className={clsx(
          "absolute -right-3 top-[4.5rem] w-6 h-6 rounded-full",
          "bg-surface border border-border-strong shadow-[var(--shadow-sm)]",
          "flex items-center justify-center",
          "hover:bg-surface-raised hover:border-feat-purple/30 hover:shadow-[var(--shadow-md)]",
          "transition-all duration-200 cursor-pointer"
        )}
      >
        {collapsed
          ? <ChevronRight className="w-3 h-3 text-text-light" />
          : <ChevronLeft className="w-3 h-3 text-text-light" />
        }
      </button>
    </aside>
  );
}