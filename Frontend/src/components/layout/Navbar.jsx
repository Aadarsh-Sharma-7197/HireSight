import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { Menu, X, ChevronDown } from 'lucide-react';
import Button from '../ui/Button';

const navLinks = [
  { label: 'Product', href: '/features', hasDropdown: true },
  { label: 'Solution', href: '/how-it-works', hasDropdown: true },
  { label: 'Resources', href: '/about', hasDropdown: true },
  { label: 'Pricing', href: '/pricing', hasDropdown: false },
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
      className="fixed top-0 left-0 right-0 z-[var(--z-sticky)] bg-white/80 backdrop-blur-md border-b border-gray-100"
      role="navigation"
      aria-label="Main navigation"
    >
      <div className="max-w-[80rem] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <span className="text-xl font-semibold text-[#0d9373] font-[family-name:var(--font-display)] tracking-tight">
              Coonect
            </span>
          </Link>

          {/* Desktop nav links - Centered */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                to={link.href}
                className="relative flex items-center gap-1 text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors duration-[var(--duration-base)] py-1"
              >
                {link.label}
                {link.hasDropdown && <ChevronDown className="w-3.5 h-3.5" />}
              </Link>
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
                <Link to="/register">
                  <Button size="sm" className="bg-[#0d9373] hover:bg-[#0a7d62]">Get Started</Button>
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
              <Link
                key={link.label}
                to={link.href}
                className="block text-sm font-medium text-text-light hover:text-accent hover:bg-accent-lighter rounded-[var(--radius-md)] px-3 py-2.5 transition-all duration-[var(--duration-base)]"
                onClick={() => setMobileOpen(false)}
              >
                {link.label}
              </Link>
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
