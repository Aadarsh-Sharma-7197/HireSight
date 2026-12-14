import { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { Menu, X, ShieldCheck, User, LogOut, ChevronRight, Zap } from 'lucide-react';
import Button from '../ui/Button';
import Badge from '../ui/Badge';
import { clsx } from 'clsx';

const navLinks = [
  { label: 'Features', href: '/features' },
  { label: 'How It Works', href: '/how-it-works' },
  { label: 'About', href: '/about' },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLogout = async () => {
    await logout();
    navigate('/');
  };

  const isActive = (path) => location.pathname === path;

  return (
    <nav
      className={clsx(
        "fixed top-0 left-0 right-0 z-[100] transition-all duration-300",
        scrolled 
          ? "bg-white/80 backdrop-blur-xl border-b border-border py-3" 
          : "bg-transparent py-5"
      )}
      role="navigation"
      aria-label="Global System Navigation"
    >
      <div className="max-w-[85rem] mx-auto px-6">
        <div className="flex items-center justify-between h-16">
          {/* Brand Identity */}
          <Link to="/" className="flex items-center gap-3.5 group relative z-10">
            <img
              src="/images/logo.png"
              alt="HireSight"
              className="h-14 sm:h-16 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
            />
          </Link>

          {/* Desktop Intelligence Links */}
          <div className="hidden lg:flex items-center gap-1 p-1 bg-surface-muted/30 rounded-2xl border border-border/50">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                to={link.href}
                className={clsx(
                  "px-6 py-2 rounded-xl text-xs font-bold uppercase tracking-widest transition-all duration-300",
                  isActive(link.href)
                    ? "bg-white text-brand shadow-sm shadow-brand/5 ring-1 ring-border"
                    : "text-text-muted hover:text-text hover:bg-white/50"
                )}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* User Synchronization / Auth */}
          <div className="hidden lg:flex items-center gap-4">
            {user ? (
              <div className="flex items-center gap-4">
                <Link to="/redirect">
                  <Button size="sm" className="h-10 px-6 text-[11px] font-bold uppercase tracking-widest" iconRight={ChevronRight}>Dashboard</Button>
                </Link>
                <div className="flex items-center gap-4 pl-4 border-l border-border h-8">
                  <Link to="/dashboard/profile" className="group">
                    <div className="w-9 h-9 rounded-xl bg-surface-muted flex items-center justify-center border border-border group-hover:border-brand transition-colors">
                      <User className="w-4.5 h-4.5 text-text-dim group-hover:text-brand transition-colors" aria-hidden="true" />
                    </div>
                  </Link>
                  <button
                    onClick={handleLogout}
                    className="p-2 rounded-lg text-text-dim hover:text-danger hover:bg-danger/5 transition-all"
                    aria-label="Terminate Session"
                  >
                    <LogOut className="w-4.5 h-4.5" />
                  </button>
                </div>
              </div>
            ) : (
              <div className="flex items-center gap-3">
                <Link to="/login" className="text-xs font-semibold text-text-secondary hover:text-text px-3 py-2 transition-colors">
                  Sign In
                </Link>
                <Link to="/register">
                  <Button size="sm" className="h-10 px-5 rounded-full bg-[#0a0a0c] hover:bg-[#1e1e24] text-white text-xs font-semibold border-none">
                    Try HireSight
                  </Button>
                </Link>
              </div>
            )}
          </div>

          {/* Mobile Controller */}
          <button
            className="lg:hidden p-2.5 rounded-xl text-text hover:bg-surface-muted transition-all duration-300"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? "Close Interface" : "Open Interface"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Dynamic Overlay */}
      <div className={clsx(
        "lg:hidden fixed inset-x-0 bg-white border-b border-border overflow-hidden transition-all duration-500 ease-in-out",
        mobileOpen ? "top-[73px] max-h-[400px] opacity-100 shadow-2xl" : "top-[73px] max-h-0 opacity-0"
      )}>
        <div className="px-8 py-8 space-y-6">
          <div className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                to={link.href}
                className={clsx(
                  "text-sm font-bold uppercase tracking-widest transition-colors",
                  isActive(link.href) ? "text-brand" : "text-text-muted"
                )}
                onClick={() => setMobileOpen(false)}
              >
                {link.label}
              </Link>
            ))}
          </div>
          <div className="pt-6 border-t border-border flex flex-col gap-3">
            {user ? (
              <>
                <Link to="/redirect" onClick={() => setMobileOpen(false)}>
                  <Button size="lg" className="w-full text-xs font-bold uppercase tracking-widest">Go to Dashboard</Button>
                </Link>
                <Button variant="ghost" size="lg" className="w-full text-xs font-bold uppercase tracking-widest text-danger hover:bg-danger/5" onClick={handleLogout} icon={LogOut}>
                  Sign Out
                </Button>
              </>
            ) : (
              <>
                <Link to="/login" onClick={() => setMobileOpen(false)}>
                  <Button variant="outline" size="lg" className="w-full text-xs font-bold uppercase tracking-widest">Sign In</Button>
                </Link>
                <Link to="/register" onClick={() => setMobileOpen(false)}>
                  <Button size="lg" className="w-full text-xs font-bold uppercase tracking-widest shadow-xl shadow-brand/10">Get Started</Button>
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
