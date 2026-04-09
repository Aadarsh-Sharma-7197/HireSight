import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Mail, Lock, User, ArrowRight, Eye, EyeOff, AlertCircle, Check } from 'lucide-react';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';

const benefits = [
  'AI-generated Career DNA Report',
  'Verified skill badges',
  'Adaptive mock interviews',
];

export default function RegisterPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPw, setShowPw] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email.endsWith('@its.edu.in')) {
      setError('Registration is restricted to @its.edu.in emails only.');
      return;
    }
    setError('');
    setLoading(true);
    try {
      await register(name, email, password, 'student');
      navigate('/dashboard', { replace: true });
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex">
      {/* Left — Brand panel */}
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-primary-700 via-accent to-primary-500 relative overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute inset-0">
          <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-white/[0.06] rounded-full blur-3xl" />
          <div className="absolute bottom-1/3 left-1/4 w-80 h-80 bg-primary-300/15 rounded-full blur-3xl" />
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
            Start your
            <br />
            career journey
            <br />
            today.
          </h2>
          <p className="text-primary-100/80 text-lg max-w-sm leading-relaxed">
            Discover your Career DNA, verify your skills, and get
            placement-ready with AI-powered guidance.
          </p>

          <div className="mt-12 space-y-4">
            {benefits.map((item, i) => (
              <div key={i} className="flex items-center gap-3">
                <div className="w-6 h-6 rounded-full bg-white/15 flex items-center justify-center border border-white/10">
                  <Check className="w-3.5 h-3.5 text-white" />
                </div>
                <span className="text-primary-50/90 text-sm font-medium">
                  {item}
                </span>
              </div>
            ))}
          </div>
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
            Create Your Account
          </h1>
          <p className="text-text-light mb-8">
            Already have an account?{' '}
            <Link
              to="/login"
              className="text-accent font-medium hover:underline underline-offset-2"
            >
              Sign in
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
              label="Full Name"
              type="text"
              placeholder="John Doe"
              icon={User}
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
            <Input
              label="Email"
              type="email"
              placeholder="you@its.edu.in"
              icon={Mail}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            <div className="relative">
              <Input
                label="Password"
                type={showPw ? 'text' : 'password'}
                placeholder="Minimum 8 characters"
                icon={Lock}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                minLength={8}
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
              Create Account
            </Button>

            <p className="text-xs text-text-lighter text-center leading-relaxed">
              By registering, you agree to our Terms of Service and Privacy
              Policy.
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}
