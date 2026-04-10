import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import {
  LayoutDashboard,
  Dna,
  BadgeCheck,
  MessageSquare,
  FileText,
  LogOut,
  ChevronLeft,
  ChevronRight,
  Home,
  User,
} from 'lucide-react';
import { useState } from 'react';
import { clsx } from 'clsx';

const sidebarLinks = [
  { label: 'Home Page', to: '/', exact: true, icon: Home },
  { label: 'Dashboard', to: '/dashboard', exact: true, icon: LayoutDashboard },
  { label: 'Career DNA', to: '/dashboard/career-dna', icon: Dna },
  { label: 'Curriculum Analysis', to: '/dashboard/curriculum', icon: FileText },
  { label: 'Skill Verification', to: '/dashboard/skill-verification', icon: BadgeCheck },
  { label: 'Mock Interview', to: '/dashboard/mock-interview', icon: MessageSquare },
  { label: 'Reports', to: '/dashboard/reports', icon: FileText },
];

export default function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/');
  };

  return (
    <aside
      className={clsx(
        'h-screen sticky top-0 bg-surface border-r border-border flex flex-col',
        'transition-all duration-[var(--duration-slow)] ease-[var(--ease-out)]',
        collapsed ? 'w-[4.5rem]' : 'w-64'
      )}
    >
      {/* Header */}
      <div className="h-16 flex items-center px-4 border-b border-border shrink-0">
        <div className="w-8 h-8 bg-gradient-to-br from-accent to-primary-600 rounded-[var(--radius-md)] flex items-center justify-center shrink-0 shadow-sm">
          <span className="text-white font-bold text-sm font-[family-name:var(--font-display)]">
            H
          </span>
        </div>
        <span
          className={clsx(
            'ml-2.5 text-lg font-bold text-text font-[family-name:var(--font-display)] tracking-tight',
            'transition-all duration-[var(--duration-slow)]',
            collapsed ? 'opacity-0 w-0 overflow-hidden' : 'opacity-100'
          )}
        >
          HireSight
        </span>
      </div>

      {/* Navigation section label */}
      {!collapsed && (
        <div className="px-5 pt-5 pb-1">
          <span className="label-caps text-text-lighter">Menu</span>
        </div>
      )}

      {/* Navigation */}
      <nav className="flex-1 py-2 px-3 space-y-0.5 overflow-y-auto" aria-label="Sidebar">
        {sidebarLinks.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            end={link.exact}
            className={({ isActive }) =>
              clsx(
                'group flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium',
                'transition-all duration-200 ease-out',
                isActive
                  ? 'bg-surface-raised text-text font-semibold border-l-[2px] border-text ml-0 pl-[10px]'
                  : 'text-text-lighter hover:bg-surface-raised hover:text-text border-l-[2px] border-transparent ml-0 pl-[10px]'
              )
            }
          >
            <link.icon
              className={clsx(
                'w-[18px] h-[18px] shrink-0',
                'transition-transform duration-[var(--duration-base)] ease-[var(--ease-out)]',
                'group-hover:translate-x-0.5'
              )}
            />
            <span
              className={clsx(
                'transition-all duration-[var(--duration-slow)]',
                collapsed
                  ? 'opacity-0 w-0 overflow-hidden'
                  : 'opacity-100'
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
                'group flex items-center gap-3 px-3 py-2.5 rounded-md w-full text-left',
                'transition-all duration-200 ease-out',
                 isActive ? 'bg-surface-raised' : 'hover:bg-surface-secondary'
              )
            }
          >
          <div
            className={clsx(
              'transition-all duration-[var(--duration-slow)] flex-1 flex items-center gap-3',
              collapsed ? 'justify-center' : ''
            )}
          >
            {user && (
              <>
                <div className="w-8 h-8 rounded-full bg-surface-tertiary flex items-center justify-center shrink-0 border border-border">
                  <span className="text-xs font-semibold text-text font-[family-name:var(--font-display)]">
                    {user.name?.charAt(0).toUpperCase()}
                  </span>
                </div>
                {!collapsed && (
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-medium text-text truncate font-[family-name:var(--font-display)]">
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
            'group flex items-center gap-3 px-3 py-2.5 rounded-[var(--radius-md)]',
            'text-sm font-medium w-full cursor-pointer text-text-light',
            'hover:bg-error-subtle hover:text-error',
            'transition-all duration-[var(--duration-base)] ease-[var(--ease-out)]'
          )}
        >
          <LogOut className="w-[18px] h-[18px] shrink-0 transition-transform duration-[var(--duration-base)] group-hover:-translate-x-0.5" />
          <span
            className={clsx(
              'transition-all duration-[var(--duration-slow)]',
              collapsed ? 'opacity-0 w-0 overflow-hidden' : 'opacity-100'
            )}
          >
            Logout
          </span>
        </button>
      </div>

      {/* Collapse toggle */}
      <button
        onClick={() => setCollapsed(!collapsed)}
        aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        className={clsx(
          'absolute -right-3 top-20 w-6 h-6',
          'bg-surface border border-border-strong rounded-full',
          'flex items-center justify-center',
          'shadow-[var(--shadow-sm)] hover:shadow-[var(--shadow-md)]',
          'hover:bg-surface-raised hover:border-accent/20',
          'transition-all duration-[var(--duration-base)] cursor-pointer'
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
