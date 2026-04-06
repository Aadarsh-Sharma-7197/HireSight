import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { LayoutDashboard, Dna, BadgeCheck, MessageSquare, FileText, LogOut, ChevronLeft, ChevronRight } from 'lucide-react';
import { useState } from 'react';
import { clsx } from 'clsx';

const sidebarLinks = [
  { label: 'Dashboard', to: '/dashboard', icon: LayoutDashboard },
  { label: 'Career DNA', to: '/career-dna', icon: Dna },
  { label: 'Skill Verification', to: '/skills', icon: BadgeCheck },
  { label: 'Mock Interview', to: '/mock-interview', icon: MessageSquare },
  { label: 'Reports', to: '/reports', icon: FileText },
];

export default function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => { await logout(); navigate('/'); };

  return (
    <aside className={clsx('h-screen sticky top-0 bg-surface border-r border-border flex flex-col transition-all duration-300', collapsed ? 'w-[72px]' : 'w-[260px]')}>
      <div className="h-16 flex items-center px-4 border-b border-border shrink-0">
        <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center shrink-0">
          <span className="text-white font-bold text-sm">H</span>
        </div>
        {!collapsed && <span className="ml-2 text-lg font-bold text-text">HireSight</span>}
      </div>

      <nav className="flex-1 py-4 px-3 space-y-1 overflow-y-auto">
        {sidebarLinks.map((link) => (
          <NavLink key={link.to} to={link.to}
            className={({ isActive }) => clsx(
              'flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200',
              isActive ? 'bg-primary-50 text-primary-700' : 'text-text-light hover:bg-surface-secondary hover:text-text'
            )}>
            <link.icon className="w-5 h-5 shrink-0" />
            {!collapsed && <span>{link.label}</span>}
          </NavLink>
        ))}
      </nav>

      <div className="p-3 border-t border-border space-y-1">
        {!collapsed && user && (
          <div className="flex items-center gap-3 px-3 py-2 mb-2">
            <div className="w-8 h-8 rounded-full bg-primary-100 flex items-center justify-center shrink-0">
              <span className="text-xs font-semibold text-primary-700">{user.name?.charAt(0).toUpperCase()}</span>
            </div>
            <div className="min-w-0">
              <p className="text-sm font-medium text-text truncate">{user.name}</p>
              <p className="text-xs text-text-lighter truncate">{user.email}</p>
            </div>
          </div>
        )}
        <button onClick={handleLogout}
          className={clsx('flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium w-full cursor-pointer text-text-light hover:bg-red-50 hover:text-error transition-all duration-200')}>
          <LogOut className="w-5 h-5 shrink-0" />
          {!collapsed && <span>Logout</span>}
        </button>
      </div>

      <button onClick={() => setCollapsed(!collapsed)}
        className="absolute -right-3 top-20 w-6 h-6 bg-surface border border-border rounded-full flex items-center justify-center shadow-sm hover:bg-surface-secondary transition-colors cursor-pointer">
        {collapsed ? <ChevronRight className="w-3 h-3 text-text-light" /> : <ChevronLeft className="w-3 h-3 text-text-light" />}
      </button>
    </aside>
  );
}
