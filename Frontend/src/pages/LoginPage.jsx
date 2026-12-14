import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { Mail, Lock, ArrowRight, Eye, EyeOff, AlertCircle, GraduationCap, Building2, Video, Briefcase, ShieldCheck, Sparkles } from "lucide-react";
import Button from "../components/ui/Button";
import Input from "../components/ui/Input";

const DEMO_ROLES = [
  { role: "student", label: "Student (Full-Stack)", subtitle: "Profile A · Verified", icon: GraduationCap },
  { role: "student_aiml", label: "Student (AI/ML)", subtitle: "Profile B · Scheduled", icon: Sparkles },
  { role: "student_beginner", label: "Student (Beginner)", subtitle: "Profile C · Early Stage", icon: GraduationCap },
  { role: "placement_officer", label: "Placement Officer", subtitle: "TPO Analytics (60 Cohort)", icon: Building2 },
  { role: "interviewer", label: "Interviewer", subtitle: "Queue & Live Rooms", icon: Video },
  { role: "recruiter", label: "Recruiter", subtitle: "Feedback & Showcases", icon: Briefcase },
  { role: "admin", label: "Admin", subtitle: "Platform Administration", icon: ShieldCheck },
];

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { login, demoLogin } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || "/redirect";

  const redirectByRole = (loggedInUser) => {
    const role = loggedInUser?.role;
    let target = "/redirect";
    if (role === "placement_officer" || role === "admin") {
      target = from.startsWith("/tpo") ? from : "/tpo";
    } else if (role === "recruiter") {
      target = from.startsWith("/company") ? from : "/company/feedback";
    } else if (role === "interviewer") {
      target = from.startsWith("/interviewer") ? from : "/interviewer";
    } else {
      target = from.startsWith("/dashboard") ? from : "/dashboard";
    }
    navigate(target, { replace: true });
  };

  const performLogin = async (loginEmail, loginPassword) => {
    setError("");
    setLoading(true);
    try {
      const loggedInUser = await login(loginEmail, loginPassword);
      redirectByRole(loggedInUser);
    } catch (err) {
      setError(err.response?.data?.message || "Invalid credentials. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await performLogin(email, password);
  };

  const handleExploreDemo = async (demoRole) => {
    setError("");
    setLoading(true);
    try {
      const loggedInUser = await demoLogin(demoRole);
      redirectByRole(loggedInUser);
    } catch (err) {
      setError(err.response?.data?.message || "Demo sign-in failed.");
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
          <Link to="/" className="flex items-center gap-2.5 mb-20">
            <img src="/images/logo.png" alt="HireSight" className="h-25 w-auto object-contain brightness-0 invert" />
          </Link>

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
            <img src="/images/logo.png" alt="HireSight" className="h-8 w-auto object-contain" />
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

          {/* Explore Demo */}
          <div className="mt-7 pt-6 border-t border-border">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-text-muted text-center mb-3">
              Explore Demo Workspace (No Password Required)
            </p>
            <div className="grid grid-cols-2 gap-2">
              {DEMO_ROLES.map((item) => (
                <button
                  key={item.role}
                  type="button"
                  disabled={loading}
                  onClick={() => handleExploreDemo(item.role)}
                  className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl border border-border bg-surface-muted/50 hover:bg-brand-subtle hover:border-brand/30 text-left transition-all duration-150 disabled:opacity-50 cursor-pointer group"
                >
                  <div className="w-7 h-7 rounded-lg bg-white border border-border flex items-center justify-center text-text-muted group-hover:text-brand group-hover:border-brand/20 shrink-0 transition-colors">
                    <item.icon className="w-3.5 h-3.5" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-text leading-tight truncate">{item.label}</p>
                    <p className="text-[10px] text-text-muted truncate">{item.subtitle}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
