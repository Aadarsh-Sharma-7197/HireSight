import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import {
  LayoutDashboard, FileBarChart2, MessageSquareDot, TrendingUp, LogOut, ChevronLeft, ChevronRight, Building2,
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
    <aside
      className={clsx(
        "h-screen sticky top-0 bg-surface border-r border-border flex flex-col",
        "transition-all duration-[350ms] ease-out",
        collapsed ? "w-18" : "w-64"
      )}
    >
      <Link to="/tpo" className="h-16 flex items-center px-4 border-b border-border shrink-0">
        <div className="w-8 h-8 bg-linear-to-br from-feat-purple to-accent rounded-md flex items-center justify-center shrink-0 shadow-sm">
          <Building2 className="w-4 h-4 text-white" />
        </div>
        <span className={clsx("ml-2.5 text-lg font-bold text-text font-display tracking-tight transition-all duration-[350ms]", collapsed ? "opacity-0 w-0 overflow-hidden" : "opacity-100")}>
          TPO Portal
        </span>
      </Link>

      {!collapsed && (
        <div className="px-5 pt-5 pb-1">
          <span className="label-caps text-text-lighter">Navigation</span>
        </div>
      )}

      <nav className="flex-1 py-2 px-3 space-y-0.5 overflow-y-auto" aria-label="TPO Sidebar">
        {tpoLinks.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            end={link.exact}
            className={({ isActive }) =>
              clsx(
                "group flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition-all duration-200",
                isActive
                  ? "bg-surface-raised text-text font-semibold border-l-2 border-feat-purple pl-2.5"
                  : "text-text-lighter hover:bg-surface-raised hover:text-text border-l-2 border-transparent pl-2.5"
              )
            }
          >
            <link.icon className="w-4.5 h-4.5 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5" />
            <span className={clsx("transition-all duration-[350ms]", collapsed ? "opacity-0 w-0 overflow-hidden" : "opacity-100")}>
              {link.label}
            </span>
          </NavLink>
        ))}
      </nav>

      <div className="p-3 border-t border-border space-y-1">
        <div className={clsx("flex items-center gap-3 px-3 py-2.5 rounded-md", collapsed ? "justify-center" : "")}>
          <div className="w-8 h-8 rounded-full bg-feat-purple/10 flex items-center justify-center shrink-0 border border-border">
            <span className="text-xs font-semibold text-feat-purple font-display">
              {user?.name?.charAt(0).toUpperCase()}
            </span>
          </div>
          {!collapsed && (
            <div className="min-w-0 flex-1">
              <p className="text-sm font-medium text-text truncate font-display">{user?.name}</p>
              <p className="text-xs text-text-lighter truncate">Placement Officer</p>
            </div>
          )}
        </div>

        <button
          onClick={handleLogout}
          className={clsx(
            "group flex items-center gap-3 px-3 py-2.5 rounded-md text-sm font-medium w-full cursor-pointer text-text-light",
            "hover:bg-error-subtle hover:text-error transition-all duration-200"
          )}
        >
          <LogOut className="w-4.5 h-4.5 shrink-0 transition-transform duration-200 group-hover:-translate-x-0.5" />
          <span className={clsx("transition-all duration-[350ms]", collapsed ? "opacity-0 w-0 overflow-hidden" : "opacity-100")}>
            Logout
          </span>
        </button>
      </div>

      <button
        onClick={() => setCollapsed(!collapsed)}
        aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
        className={clsx(
          "absolute -right-3 top-20 w-6 h-6 bg-surface border border-border-strong rounded-full",
          "flex items-center justify-center shadow-sm hover:shadow-md",
          "hover:bg-surface-raised hover:border-feat-purple/20 transition-all duration-200 cursor-pointer"
        )}
      >
        {collapsed ? <ChevronRight className="w-3 h-3 text-text-light" /> : <ChevronLeft className="w-3 h-3 text-text-light" />}
      </button>
    </aside>
  );
}
