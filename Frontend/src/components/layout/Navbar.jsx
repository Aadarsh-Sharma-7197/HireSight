import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { Menu, X } from 'lucide-react';
import Button from '../ui/Button';

const navLinks = [
  { label: 'Features', href: '/#features' },
  { label: 'How It Works', href: '/#how-it-works' },
  { label: 'About', href: '/#about' },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = async () => {
    await logout();
    navigate('/');
  };

  const isLanding = location.pathname === '/';

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-[var(--z-sticky)] glass border-b border-border"
      role="navigation"
      aria-label="Main navigation"
    >
      <div className="max-w-[80rem] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2.5 group">
            <div className="w-8 h-8 bg-gradient-to-br from-accent to-primary-600 rounded-[var(--radius-md)] flex items-center justify-center shadow-sm">
              <span className="text-white font-bold text-sm font-[family-name:var(--font-display)]">
                H
              </span>
            </div>
            <span className="text-lg font-bold text-text font-[family-name:var(--font-display)] tracking-tight group-hover:text-accent transition-colors duration-[var(--duration-base)]">
              HireSight
            </span>
          </Link>

          {/* Desktop nav links */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="relative text-sm font-medium text-text-light hover:text-accent transition-colors duration-[var(--duration-base)] py-1 after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[2px] after:bg-accent after:rounded-full after:transition-all after:duration-[var(--duration-slow)] hover:after:w-full"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Desktop auth actions */}
          <div className="hidden md:flex items-center gap-3">
            {user ? (
              <div className="flex items-center gap-3">
                <Link to="/dashboard">
                  <Button variant="ghost" size="sm">Dashboard</Button>
                </Link>
                <div className="flex items-center gap-2.5 pl-3 border-l border-border-strong">
                  <div className="w-8 h-8 rounded-full bg-accent-subtle flex items-center justify-center ring-2 ring-accent/10">
                    <span className="text-xs font-semibold text-primary-700 font-[family-name:var(--font-display)]">
                      {user.name?.charAt(0).toUpperCase()}
                    </span>
                  </div>
                  <button
                    onClick={handleLogout}
                    className="text-sm text-text-light hover:text-error transition-colors duration-[var(--duration-base)] cursor-pointer"
                  >
                    Logout
                  </button>
                </div>
              </div>
            ) : (
              <>
                <Link to="/login">
                  <Button variant="ghost" size="sm">Log in</Button>
                </Link>
                <Link to="/register">
                  <Button size="sm">Get Started</Button>
                </Link>
              </>
            )}
          </div>

          {/* Mobile toggle */}
          <button
            className="md:hidden p-2 rounded-[var(--radius-md)] hover:bg-surface-raised transition-colors duration-[var(--duration-base)] cursor-pointer"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? (
              <X className="w-5 h-5 text-text" />
            ) : (
              <Menu className="w-5 h-5 text-text" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden border-t border-border bg-surface animate-slide-down">
          <div className="px-4 py-4 space-y-1">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="block text-sm font-medium text-text-light hover:text-accent hover:bg-accent-lighter rounded-[var(--radius-md)] px-3 py-2.5 transition-all duration-[var(--duration-base)]"
                onClick={() => setMobileOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <div className="pt-3 mt-3 border-t border-border space-y-2">
              {user ? (
                <>
                  <Link to="/dashboard" onClick={() => setMobileOpen(false)}>
                    <Button variant="outline" size="md" className="w-full">Dashboard</Button>
                  </Link>
                  <Button variant="ghost" size="md" className="w-full" onClick={handleLogout}>
                    Logout
                  </Button>
                </>
              ) : (
                <>
                  <Link to="/login" onClick={() => setMobileOpen(false)}>
                    <Button variant="outline" size="md" className="w-full">Log in</Button>
                  </Link>
                  <Link to="/register" onClick={() => setMobileOpen(false)}>
                    <Button size="md" className="w-full">Get Started</Button>
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
