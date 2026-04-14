import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { Mail, Lock, ArrowRight, Eye, EyeOff, AlertCircle, ShieldCheck } from "lucide-react";
import Button from "../components/ui/Button";
import Input from "../components/ui/Input";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || "/redirect";

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await login(email, password);
      navigate(from, { replace: true });
    } catch (err) {
      setError(err.response?.data?.message || "Invalid credentials. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex bg-white">
      {/* Left panel */}
      <div className="hidden lg:flex lg:w-[45%] bg-text relative overflow-hidden flex-col justify-between p-14">
        {/* Background */}
        <div className="absolute inset-0 z-0" aria-hidden="true">
          <div className="absolute top-[-10%] right-[-10%] w-[70%] h-[70%] bg-brand/8 blur-[120px] rounded-full" />
          <div className="absolute bottom-[-10%] left-[-10%] w-[50%] h-[50%] bg-brand/5 blur-[100px] rounded-full" />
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
            <h2 className="text-4xl font-bold text-white font-heading leading-tight mb-5 tracking-tight">
              Welcome Back
            </h2>
            <p className="text-white/60 leading-relaxed">
              Sign in to access your dashboard, track your career progress, and continue your placement journey.
            </p>
          </div>
        </div>

        <div className="relative z-10">
          <p className="text-white/30 text-xs font-medium">
            Trusted by 50+ colleges across India
          </p>
        </div>
      </div>

      {/* Right — form panel */}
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
            <h1 className="text-2xl font-semibold text-text font-heading tracking-tight mb-2">Sign In</h1>
            <p className="text-text-muted text-sm">
              Don&rsquo;t have an account?{" "}
              <Link to="/register" className="text-brand font-medium hover:text-brand-hover transition-colors duration-150">
                Create one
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
              label="Email"
              type="email"
              placeholder="name@college.edu…"
              icon={Mail}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              autoComplete="email"
              name="email"
            />

            <div className="relative">
              <Input
                label="Password"
                type={showPw ? "text" : "password"}
                placeholder="••••••••"
                icon={Lock}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                autoComplete="current-password"
                name="password"
              />
              <button
                type="button"
                onClick={() => setShowPw(!showPw)}
                className="absolute right-3.5 top-[2.35rem] text-text-dim hover:text-brand transition-colors duration-150 p-1"
                aria-label={showPw ? "Hide password" : "Show password"}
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
                Sign In
              </Button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
