import { Outlet } from 'react-router-dom';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { Building2, MessageSquareDot, LogOut } from 'lucide-react';

export default function CompanyLayout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/');
  };

  return (
    <div className="flex min-h-screen bg-bg">
      <aside className="w-64 h-screen sticky top-0 bg-surface border-r border-border flex flex-col">
        <Link to="/company" className="h-16 flex items-center px-4 border-b border-border shrink-0 gap-3">
          <div className="w-8 h-8 bg-linear-to-br from-feat-blue to-feat-purple rounded-md flex items-center justify-center shadow-sm">
            <Building2 className="w-4 h-4 text-white" />
          </div>
          <span className="text-lg font-bold text-text font-display tracking-tight">Company Portal</span>
        </Link>

        <nav className="flex-1 py-4 px-3 space-y-0.5">
          <Link
            to="/company/feedback"
            className="flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium text-text-lighter hover:bg-surface-raised hover:text-text border-l-2 border-transparent pl-2.5 transition-all duration-200"
          >
            <MessageSquareDot className="w-4.5 h-4.5" />
            Submit Feedback
          </Link>
        </nav>

        <div className="p-3 border-t border-border">
          <div className="flex items-center gap-3 px-3 py-2.5 mb-1">
            <div className="w-8 h-8 rounded-full bg-feat-blue/10 flex items-center justify-center border border-border">
              <span className="text-xs font-semibold text-feat-blue font-display">{user?.name?.charAt(0)?.toUpperCase()}</span>
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-medium text-text truncate font-display">{user?.name}</p>
              <p className="text-xs text-text-lighter">Recruiter</p>
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="group flex items-center gap-3 px-3 py-2.5 rounded-md text-sm font-medium w-full cursor-pointer text-text-light hover:bg-error-subtle hover:text-error transition-all duration-200"
          >
            <LogOut className="w-4.5 h-4.5 group-hover:-translate-x-0.5 transition-transform duration-200" />
            Logout
          </button>
        </div>
      </aside>

      <main className="flex-1 overflow-y-auto">
        <div className="max-w-4xl mx-auto px-6 lg:px-8 py-8">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
