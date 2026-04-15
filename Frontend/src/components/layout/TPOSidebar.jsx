import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import {
  LayoutDashboard, FileBarChart2, TrendingUp, LogOut,
  ChevronLeft, ChevronRight, Building2, ShieldCheck,
} from "lucide-react";
import { useState } from "react";
import { clsx } from "clsx";

const tpoLinks = [
  { label: "Batch Dashboard", to: "/tpo", exact: true, icon: LayoutDashboard },
  { label: "Company Finder", to: "/tpo/companies", icon: Building2 },
  { label: "Pitch Report", to: "/tpo/pitch-report", icon: FileBarChart2 },
  { label: "Gap Report", to: "/tpo/gap-report", icon: TrendingUp },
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
      "bg-white border-r border-border",
      "transition-all duration-300 ease-out",
      collapsed ? "w-16" : "w-60"
    )}>
      {/* Brand */}
      <Link
        to="/tpo"
        className="h-16 flex items-center gap-2.5 px-4 border-b border-border shrink-0"
      >
        <div className="w-8 h-8 rounded-lg bg-brand flex items-center justify-center shrink-0 shadow-sm">
          <ShieldCheck className="w-4 h-4 text-white" aria-hidden="true" />
        </div>
        <div className={clsx("overflow-hidden transition-all duration-300", collapsed ? "w-0 opacity-0" : "w-auto opacity-100")}>
          <p className="text-sm font-semibold font-heading text-text tracking-tight whitespace-nowrap" translate="no">TPO Portal</p>
          <p className="text-[10px] text-text-dim whitespace-nowrap">HireSight</p>
        </div>
      </Link>

      {/* Section label */}
      {!collapsed && (
        <div className="px-4 pt-5 pb-2">
          <p className="text-xs font-medium text-text-dim uppercase tracking-wide">Menu</p>
        </div>
      )}

      {/* Nav */}
      <nav className="flex-1 px-3 py-1 space-y-0.5 overflow-y-auto" aria-label="TPO navigation">
        {tpoLinks.map(({ label, to, exact, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            end={exact}
            className={({ isActive }) => clsx(
              "group flex items-center gap-3 px-3 py-2.5 rounded-lg",
              "text-sm font-medium transition-colors duration-150",
              isActive
                ? "bg-brand-subtle text-brand font-semibold"
                : "text-text-muted hover:bg-surface-muted hover:text-text"
            )}
          >
            <Icon className="w-[18px] h-[18px] shrink-0" aria-hidden="true" />
            <span className={clsx(
              "transition-all duration-300 whitespace-nowrap overflow-hidden",
              collapsed ? "w-0 opacity-0" : "w-auto opacity-100"
            )}>
              {label}
            </span>
          </NavLink>
        ))}
      </nav>

      {/* User + logout */}
      <div className="p-3 border-t border-border space-y-1">
        <div className="flex items-center gap-3 px-3 py-2.5">
          <div className="w-8 h-8 rounded-full bg-brand-subtle flex items-center justify-center shrink-0 border border-border">
            <span className="text-xs font-semibold text-brand">
              {user?.name?.charAt(0).toUpperCase()}
            </span>
          </div>
          <div className={clsx("min-w-0 flex-1 overflow-hidden transition-all duration-300", collapsed ? "w-0 opacity-0" : "w-auto opacity-100")}>
            <p className="text-sm font-medium text-text truncate">{user?.name}</p>
            <p className="text-xs text-text-dim truncate">Placement Officer</p>
          </div>
        </div>

        <button
          onClick={handleLogout}
          className={clsx(
            "flex items-center gap-3 px-3 py-2.5 rounded-lg w-full cursor-pointer",
            "text-sm font-medium text-text-muted",
            "hover:bg-danger-light hover:text-danger transition-colors duration-150"
          )}
        >
          <LogOut className="w-[18px] h-[18px] shrink-0" aria-hidden="true" />
          <span className={clsx("transition-all duration-300 whitespace-nowrap overflow-hidden", collapsed ? "w-0 opacity-0" : "w-auto opacity-100")}>
            Log Out
          </span>
        </button>
      </div>

      {/* Collapse toggle */}
      <button
        onClick={() => setCollapsed(!collapsed)}
        aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
        className="absolute -right-3 top-20 w-6 h-6 rounded-full bg-white border border-border shadow-sm flex items-center justify-center hover:border-border-strong hover:shadow-md transition-all duration-150 cursor-pointer"
      >
        {collapsed
          ? <ChevronRight className="w-3 h-3 text-text-muted" />
          : <ChevronLeft className="w-3 h-3 text-text-muted" />
        }
      </button>
    </aside>
  );
}