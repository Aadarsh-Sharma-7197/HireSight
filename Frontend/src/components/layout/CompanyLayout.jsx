import { Outlet, Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { Building2, MessageSquareDot, LogOut, ShieldCheck } from 'lucide-react';
import { clsx } from 'clsx';

export default function CompanyLayout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/');
  };

  return (
    <div className="flex min-h-screen bg-bg">
      <aside className="w-60 h-screen sticky top-0 bg-white border-r border-border flex flex-col">
        <Link to="/company" className="h-16 flex items-center px-4 border-b border-border shrink-0 gap-2.5">
          <div className="w-8 h-8 bg-brand rounded-lg flex items-center justify-center shadow-sm">
            <Building2 className="w-4 h-4 text-white" aria-hidden="true" />
          </div>
          <span className="text-sm font-semibold text-text font-heading tracking-tight">Company Portal</span>
        </Link>

        <nav className="flex-1 py-4 px-3 space-y-0.5" aria-label="Company navigation">
          <Link
            to="/company/feedback"
            className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-text-muted hover:bg-surface-muted hover:text-text transition-colors duration-150"
          >
            <MessageSquareDot className="w-[18px] h-[18px]" aria-hidden="true" />
            Submit Feedback
          </Link>
        </nav>

        <div className="p-3 border-t border-border">
          <div className="flex items-center gap-3 px-3 py-2.5 mb-1">
            <div className="w-8 h-8 rounded-full bg-brand-subtle flex items-center justify-center border border-border">
              <span className="text-xs font-semibold text-brand">{user?.name?.charAt(0)?.toUpperCase()}</span>
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-medium text-text truncate">{user?.name}</p>
              <p className="text-xs text-text-dim">Recruiter</p>
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium w-full cursor-pointer text-text-muted hover:bg-danger-light hover:text-danger transition-colors duration-150"
          >
            <LogOut className="w-[18px] h-[18px]" aria-hidden="true" />
            Log Out
          </button>
        </div>
      </aside>

      <main className="flex-1 overflow-y-auto min-w-0">
        <div className="max-w-4xl mx-auto px-6 lg:px-8 py-8 lg:py-10">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
