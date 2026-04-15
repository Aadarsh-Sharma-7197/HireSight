import { Link, NavLink, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { useState } from "react";
import { clsx } from "clsx";
import {
  LayoutDashboard,
  Dna,
  BadgeCheck,
  FileText,
  LogOut,
  ChevronLeft,
  ChevronRight,
  User,
  BarChart3,
  Trophy,
  Zap,
  Building2,
} from "lucide-react";

const sidebarLinks = [
  { label: "Overview", to: "/dashboard", exact: true, icon: LayoutDashboard },
  { label: "Journey", to: "/dashboard/journey", icon: Trophy },
  { label: "Career DNA", to: "/dashboard/career-dna", icon: Dna },
  { label: "Curriculum", to: "/dashboard/curriculum", icon: FileText },
  { label: "Verification", to: "/dashboard/skill-verification", icon: BadgeCheck },
  { label: "Analytics", to: "/dashboard/reports", icon: BarChart3 },
  { label: "Companies", to: "/dashboard/companies", icon: Building2 },
  { label: "Curriculum Analysis", to: "/dashboard/curriculum", icon: FileText },
  {
    label: "Skill Verification",
    to: "/dashboard/skill-verification",
    icon: BadgeCheck,
  },
  { label: "Reports", to: "/dashboard/reports", icon: FileText },
];

export default function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const isCareerDnaActive = location.pathname === "/dashboard/career-dna/questions";
  if (isCareerDnaActive) return null;

  const handleLogout = async () => {
    await logout();
    navigate("/");
  };

  return (
    <aside
      className={clsx(
        "h-screen sticky top-0 bg-white border-r border-border flex flex-col z-50",
        "transition-all duration-300 ease-out",
        collapsed ? "w-16" : "w-60",
      )}
    >
      {/* Brand */}
      <div className="h-16 flex items-center px-4 border-b border-border shrink-0">
        <Link to="/" className="flex items-center gap-2.5">
          <div className="w-8 h-8 bg-brand rounded-lg flex items-center justify-center shrink-0 shadow-sm">
            <Zap className="w-4 h-4 text-white" aria-hidden="true" />
          </div>
          {!collapsed && (
            <span className="text-sm font-semibold text-text font-heading tracking-tight" translate="no">
              HireSight
            </span>
          )}
        </Link>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto overflow-x-hidden" aria-label="Dashboard navigation">
        {!collapsed && (
          <p className="px-3 mb-3 text-xs font-medium text-text-dim uppercase tracking-wide">
            Menu
          </p>
        )}
        {sidebarLinks.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            end={link.exact}
            className={({ isActive }) =>
              clsx(
                "group flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors duration-150",
                isActive
                  ? "bg-brand-subtle text-brand font-semibold"
                  : "text-text-muted hover:bg-surface-muted hover:text-text",
              )
            }
          >
            <link.icon className="w-[18px] h-[18px] shrink-0" aria-hidden="true" />
            {!collapsed && <span className="truncate">{link.label}</span>}
          </NavLink>
        ))}
      </nav>

      {/* User footer */}
      <div className="p-3 border-t border-border mt-auto">
        <NavLink
          to="/dashboard/profile"
          className={({ isActive }) =>
            clsx(
              "flex items-center gap-3 px-2 py-2 rounded-lg transition-colors duration-150",
              isActive ? "bg-surface-muted" : "hover:bg-surface-muted"
            )
          }
        >
          <div className="w-8 h-8 rounded-full bg-surface-muted flex items-center justify-center shrink-0 border border-border">
            {user?.avatar ? (
              <img src={user.avatar} alt="" className="w-full h-full rounded-full" />
            ) : (
              <User className="w-4 h-4 text-text-muted" aria-hidden="true" />
            )}
          </div>
          {!collapsed && (
            <div className="min-w-0 flex-1">
              <p className="text-sm font-medium text-text truncate">
                {user?.name || "User"}
              </p>
              <p className="text-xs text-text-dim truncate">
                View Profile
              </p>
            </div>
          )}
        </NavLink>

        <button
          onClick={handleLogout}
          className={clsx(
            "mt-1 flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium w-full",
            "text-text-muted hover:bg-danger-light hover:text-danger transition-colors duration-150"
          )}
        >
          <LogOut className="w-[18px] h-[18px] shrink-0" aria-hidden="true" />
          {!collapsed && <span>Log Out</span>}
        </button>
      </div>

      {/* Collapse toggle */}
      <button
        onClick={() => setCollapsed(!collapsed)}
        aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
        className="absolute -right-3 top-20 w-6 h-6 bg-white border border-border rounded-full flex items-center justify-center shadow-sm hover:border-border-strong hover:shadow-md transition-all duration-150 cursor-pointer"
      >
        {collapsed ? <ChevronRight className="w-3 h-3" /> : <ChevronLeft className="w-3 h-3" />}
      </button>
    </aside>
  );
}
