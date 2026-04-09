import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Mail, Lock, ArrowRight, Eye, EyeOff, AlertCircle } from 'lucide-react';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPw, setShowPw] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || '/dashboard';

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await login(email, password);
      navigate(from, { replace: true });
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex">
      {/* Left — Brand panel */}
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-accent via-primary-600 to-primary-800 relative overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute inset-0">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-white/[0.07] rounded-full blur-3xl" />
          <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-primary-300/20 rounded-full blur-3xl" />
          {/* Dot grid */}
          <div
            className="absolute inset-0 opacity-[0.06]"
            style={{
              backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.8) 1px, transparent 1px)',
              backgroundSize: '28px 28px',
            }}
          />
        </div>

        <div className="relative z-10 flex flex-col justify-center px-16">
          <div className="flex items-center gap-3 mb-14">
            <div className="w-10 h-10 bg-white/15 backdrop-blur-sm rounded-[var(--radius-lg)] flex items-center justify-center border border-white/10">
              <span className="text-white font-bold font-[family-name:var(--font-display)]">
                H
              </span>
            </div>
            <span className="text-xl font-bold text-white font-[family-name:var(--font-display)] tracking-tight">
              HireSight
            </span>
          </div>

          <h2
            className="font-[family-name:var(--font-display)] font-bold text-white leading-[1.1] mb-5"
            style={{ fontSize: 'clamp(2rem, 3.5vw, 2.75rem)', letterSpacing: '-0.03em' }}
          >
            Welcome back.
            <br />
            Your career
            <br />
            journey continues.
          </h2>
          <p className="text-primary-100/80 text-lg max-w-sm leading-relaxed">
            Log in to access your Career DNA, verified skills, and interview
            practice sessions.
          </p>
        </div>
      </div>

      {/* Right — Form */}
      <div className="flex-1 flex items-center justify-center px-6 py-12 bg-bg">
        <div className="w-full max-w-md">
          {/* Mobile logo */}
          <div className="lg:hidden flex items-center gap-2.5 mb-12">
            <div className="w-8 h-8 bg-gradient-to-br from-accent to-primary-600 rounded-[var(--radius-md)] flex items-center justify-center shadow-sm">
              <span className="text-white font-bold text-sm font-[family-name:var(--font-display)]">
                H
              </span>
            </div>
            <span className="text-lg font-bold text-text font-[family-name:var(--font-display)] tracking-tight">
              HireSight
            </span>
          </div>

          <h1 className="text-2xl font-bold text-text font-[family-name:var(--font-display)] tracking-tight mb-1.5">
            Sign In
          </h1>
          <p className="text-text-light mb-8">
            Don&apos;t have an account?{' '}
            <Link
              to="/register"
              className="text-accent font-medium hover:underline underline-offset-2"
            >
              Create one
            </Link>
          </p>

          {/* Error banner */}
          {error && (
            <div className="mb-6 p-3.5 rounded-[var(--radius-lg)] bg-error-subtle border border-red-200 flex items-start gap-2.5">
              <AlertCircle className="w-4 h-4 text-error shrink-0 mt-0.5" />
              <span className="text-sm text-red-700">{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <Input
              label="Email"
              type="email"
              placeholder="you@example.com"
              icon={Mail}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            <div className="relative">
              <Input
                label="Password"
                type={showPw ? 'text' : 'password'}
                placeholder="Enter your password"
                icon={Lock}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <button
                type="button"
                onClick={() => setShowPw(!showPw)}
                className="absolute right-3.5 top-[2.35rem] text-text-lighter hover:text-text-light transition-colors duration-[var(--duration-base)] cursor-pointer p-0.5"
                aria-label={showPw ? 'Hide password' : 'Show password'}
              >
                {showPw ? (
                  <EyeOff className="w-4 h-4" />
                ) : (
                  <Eye className="w-4 h-4" />
                )}
              </button>
            </div>

            <Button
              type="submit"
              size="lg"
              loading={loading}
              className="w-full"
              iconRight={ArrowRight}
            >
              Sign In
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
}
