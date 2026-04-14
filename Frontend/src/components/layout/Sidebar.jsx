import { Link, NavLink, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import {
  LayoutDashboard,
  Dna,
  BadgeCheck,
  FileText,
  LogOut,
  ChevronLeft,
  ChevronRight,
  Building2,
} from "lucide-react";
import { useState } from "react";
import { clsx } from "clsx";

const sidebarLinks = [
  { label: "Dashboard", to: "/dashboard", exact: true, icon: LayoutDashboard },
  { label: "Career DNA", to: "/dashboard/career-dna", icon: Dna },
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

  // Check if user is in CareerDNA questionnaire
  const isCareerDnaActive =
    location.pathname === "/dashboard/career-dna/questions";

  // Hide sidebar during CareerDNA questionnaire
  if (isCareerDnaActive) {
    return null;
  }

  const handleLogout = async () => {
    await logout();
    navigate("/");
  };

  return (
    <aside
      className={clsx(
        "h-screen sticky top-0 bg-surface border-r border-border flex flex-col",
        "transition-all duration-(--duration-slow) ease-out",
        collapsed ? "w-18" : "w-64",
      )}
    >
      {/* Header */}
      <Link
        to="/"
        className="h-16 flex items-center px-4 border-b border-border shrink-0"
      >
        <div className="w-8 h-8 bg-linear-to-br from-accent to-primary-600 rounded-md flex items-center justify-center shrink-0 shadow-sm">
          <span className="text-white font-bold text-sm font-display">H</span>
        </div>
        <span
          className={clsx(
            "ml-2.5 text-lg font-bold text-text font-display tracking-tight",
            "transition-all duration-(--duration-slow)",
            collapsed ? "opacity-0 w-0 overflow-hidden" : "opacity-100",
          )}
        >
          HireSight
        </span>
      </Link>

      {/* Navigation section label */}
      {!collapsed && (
        <div className="px-5 pt-5 pb-1">
          <span className="label-caps text-text-lighter">Menu</span>
        </div>
      )}

      {/* Navigation */}
      <nav
        className="flex-1 py-2 px-3 space-y-0.5 overflow-y-auto"
        aria-label="Sidebar"
      >
        {sidebarLinks.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            end={link.exact}
            className={({ isActive }) =>
              clsx(
                "group flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium",
                "transition-all duration-200 ease-out",
                isActive
                  ? "bg-surface-raised text-text font-semibold border-l-2 border-text ml-0 pl-2.5"
                  : "text-text-lighter hover:bg-surface-raised hover:text-text border-l-2 border-transparent ml-0 pl-2.5",
              )
            }
          >
            <link.icon
              className={clsx(
                "w-4.5 h-4.5 shrink-0",
                "transition-transform duration-(--duration-base) ease-out",
                "group-hover:translate-x-0.5",
              )}
            />
            <span
              className={clsx(
                "transition-all duration-(--duration-slow)",
                collapsed ? "opacity-0 w-0 overflow-hidden" : "opacity-100",
              )}
            >
              {link.label}
            </span>
          </NavLink>
        ))}
      </nav>

      {/* User section */}
      <div className="p-3 border-t border-border space-y-1">
        <NavLink
          to="/dashboard/profile"
          className={({ isActive }) =>
            clsx(
              "group flex items-center gap-3 px-3 py-2.5 rounded-md w-full text-left",
              "transition-all duration-200 ease-out",
              isActive ? "bg-surface-raised" : "hover:bg-surface-secondary",
            )
          }
        >
          <div
            className={clsx(
              "transition-all duration-(--duration-slow) flex-1 flex items-center gap-3",
              collapsed ? "justify-center" : "",
            )}
          >
            {user && (
              <>
                <div className="w-8 h-8 rounded-full bg-surface-tertiary flex items-center justify-center shrink-0 border border-border">
                  <span className="text-xs font-semibold text-text font-display">
                    {user.name?.charAt(0).toUpperCase()}
                  </span>
                </div>
                {!collapsed && (
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-medium text-text truncate font-display">
                      {user.name}
                    </p>
                    <p className="text-xs text-text-lighter truncate">
                      View Profile
                    </p>
                  </div>
                )}
              </>
            )}
          </div>
        </NavLink>

        {/* Logout */}
        <button
          onClick={handleLogout}
          className={clsx(
            "group flex items-center gap-3 px-3 py-2.5 rounded-md",
            "text-sm font-medium w-full cursor-pointer text-text-light",
            "hover:bg-error-subtle hover:text-error",
            "transition-all duration-(--duration-base) ease-out",
          )}
        >
          <LogOut className="w-4.5 h-4.5 shrink-0 transition-transform duration-(--duration-base) group-hover:-translate-x-0.5" />
          <span
            className={clsx(
              "transition-all duration-(--duration-slow)",
              collapsed ? "opacity-0 w-0 overflow-hidden" : "opacity-100",
            )}
          >
            Logout
          </span>
        </button>
      </div>

      {/* Collapse toggle */}
      <button
        onClick={() => setCollapsed(!collapsed)}
        aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
        className={clsx(
          "absolute -right-3 top-20 w-6 h-6",
          "bg-surface border border-border-strong rounded-full",
          "flex items-center justify-center",
          "shadow-(--shadow-sm) hover:shadow-(--shadow-md)",
          "hover:bg-surface-raised hover:border-accent/20",
          "transition-all duration-(--duration-base) cursor-pointer",
        )}
      >
        {collapsed ? (
          <ChevronRight className="w-3 h-3 text-text-light" />
        ) : (
          <ChevronLeft className="w-3 h-3 text-text-light" />
        )}
      </button>
    </aside>
  );
}
