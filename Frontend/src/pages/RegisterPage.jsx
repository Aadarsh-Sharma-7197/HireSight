import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
  Mail,
  Lock,
  User,
  ArrowRight,
  Eye,
  EyeOff,
  AlertCircle,
  ShieldCheck,
  Dna,
  BadgeCheck,
  Video
} from 'lucide-react';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';

const benefits = [
  { title: 'Career DNA Analysis', desc: 'Discover your ideal career path with AI.', icon: Dna },
  { title: 'Skill Verification', desc: 'Earn verified credentials employers trust.', icon: BadgeCheck },
  { title: 'AI Mock Interviews', desc: 'Practice and improve with real-time feedback.', icon: Video },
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
      setError('Registration is restricted to @its.edu.in institutional emails.');
      return;
    }
    setError('');
    setLoading(true);
    try {
      await register(name, email, password, 'student');
      navigate('/dashboard', { replace: true });
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex bg-white">
      {/* Left panel */}
      <div className="hidden lg:flex lg:w-[45%] bg-text relative overflow-hidden flex-col justify-between p-14">
        <div className="absolute inset-0 z-0" aria-hidden="true">
          <div className="absolute top-[-10%] left-[-10%] w-[70%] h-[70%] bg-brand/8 blur-[120px] rounded-full" />
          <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-brand/5 blur-[100px] rounded-full" />
        </div>

        <div className="relative z-10">
          <div className="flex items-center gap-2.5 mb-20">
            <div className="w-9 h-9 bg-brand rounded-lg flex items-center justify-center shadow-sm">
              <ShieldCheck className="w-5 h-5 text-white" aria-hidden="true" />
            </div>
            <span className="text-lg font-semibold text-white font-heading tracking-tight" translate="no">
              HireSight
            </span>
          </div>

          <div className="max-w-sm">
            <h2 className="text-4xl font-bold text-white font-heading leading-tight mb-8 tracking-tight">
              Start Your<br />
              <span className="text-brand-light">Career Journey</span>
            </h2>

            <div className="space-y-5">
              {benefits.map((b, i) => (
                <div key={i} className="flex gap-3.5 group">
                  <div className="w-9 h-9 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center shrink-0">
                    <b.icon className="w-4 h-4 text-white/50" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-white text-sm font-medium mb-0.5">{b.title}</p>
                    <p className="text-white/50 text-xs leading-relaxed">{b.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="relative z-10">
          <p className="text-white/30 text-xs font-medium">
            Free for students from partner institutions
          </p>
        </div>
      </div>

      {/* Right — form */}
      <div className="flex-1 flex items-center justify-center px-6 py-12">
        <div className="w-full max-w-[400px]">
          {/* Mobile logo */}
          <div className="lg:hidden flex items-center gap-2.5 mb-10">
            <div className="w-8 h-8 bg-brand rounded-lg flex items-center justify-center">
              <ShieldCheck className="w-5 h-5 text-white" aria-hidden="true" />
            </div>
            <span className="text-base font-semibold text-text font-heading tracking-tight" translate="no">
              HireSight
            </span>
          </div>

          <div className="mb-8">
            <h1 className="text-2xl font-semibold text-text font-heading tracking-tight mb-2">Create Account</h1>
            <p className="text-text-muted text-sm">
              Already have an account?{" "}
              <Link to="/login" className="text-brand font-medium hover:text-brand-hover transition-colors duration-150">
                Sign in
              </Link>
            </p>
          </div>

          {error && (
            <div className="mb-6 p-4 rounded-xl bg-danger-light border border-danger/15 flex items-start gap-3" role="alert">
              <AlertCircle className="w-4 h-4 text-danger shrink-0 mt-0.5" aria-hidden="true" />
              <span className="text-sm font-medium text-danger">{error}</span>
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
              autoComplete="name"
              name="name"
            />
            <Input
              label="College Email"
              type="email"
              placeholder="name@its.edu.in"
              icon={Mail}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              autoComplete="email"
              name="email"
              spellCheck={false}
            />

            <div className="relative">
              <Input
                label="Password"
                type={showPw ? 'text' : 'password'}
                placeholder="Minimum 8 characters…"
                icon={Lock}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                minLength={8}
                autoComplete="new-password"
                name="password"
              />
              <button
                type="button"
                onClick={() => setShowPw(!showPw)}
                className="absolute right-3.5 top-[2.35rem] text-text-dim hover:text-brand transition-colors duration-150 p-1"
                aria-label={showPw ? 'Hide password' : 'Show password'}
              >
                {showPw ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>

            <div className="pt-1">
              <Button
                type="submit"
                size="lg"
                loading={loading}
                className="w-full"
                iconRight={ArrowRight}
              >
                Create Account
              </Button>
            </div>

            <p className="text-xs text-text-dim text-center leading-relaxed">
              By creating an account, you agree to our{" "}
              <span className="text-text font-medium">Terms of Service</span> and{" "}
              <span className="text-text font-medium">Privacy Policy</span>.
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}
