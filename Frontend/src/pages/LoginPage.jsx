import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Mail, Lock, ArrowRight, Eye, EyeOff } from 'lucide-react';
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
    setError(''); setLoading(true);
    try { await login(email, password); navigate(from, { replace: true }); }
    catch (err) { setError(err.response?.data?.message || 'Login failed.'); }
    finally { setLoading(false); }
  };

  return (
    <div className="min-h-screen flex">
      <div className="hidden lg:flex lg:w-1/2 bg-primary relative overflow-hidden">
        <div className="absolute inset-0"><div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary-400 rounded-full blur-3xl opacity-30" /><div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-primary-300 rounded-full blur-3xl opacity-20" /></div>
        <div className="relative z-10 flex flex-col justify-center px-16">
          <div className="flex items-center gap-3 mb-12"><div className="w-10 h-10 bg-white/20 backdrop-blur rounded-xl flex items-center justify-center"><span className="text-white font-bold">H</span></div><span className="text-xl font-bold text-white">HireSight</span></div>
          <h2 className="text-4xl font-extrabold text-white leading-tight mb-4">Welcome back.<br />Your career<br />journey continues.</h2>
          <p className="text-primary-100 text-lg max-w-sm">Log in to access your Career DNA, verified skills, and interview practice sessions.</p>
        </div>
      </div>

      <div className="flex-1 flex items-center justify-center px-6 py-12 bg-surface">
        <div className="w-full max-w-md">
          <div className="lg:hidden flex items-center gap-2 mb-10"><div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center"><span className="text-white font-bold text-sm">H</span></div><span className="text-lg font-bold text-text">HireSight</span></div>
          <h1 className="text-2xl font-bold text-text mb-1">Sign In</h1>
          <p className="text-text-light mb-8">Don't have an account? <Link to="/register" className="text-primary font-medium hover:underline">Create one</Link></p>
          {error && <div className="mb-6 p-3 rounded-lg bg-red-50 border border-red-200 text-sm text-red-700">{error}</div>}
          <form onSubmit={handleSubmit} className="space-y-5">
            <Input label="Email" type="email" placeholder="you@example.com" icon={Mail} value={email} onChange={(e) => setEmail(e.target.value)} required />
            <div className="relative">
              <Input label="Password" type={showPw ? 'text' : 'password'} placeholder="Enter your password" icon={Lock} value={password} onChange={(e) => setPassword(e.target.value)} required />
              <button type="button" onClick={() => setShowPw(!showPw)} className="absolute right-3 top-9 text-text-lighter hover:text-text-light transition-colors cursor-pointer">{showPw ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}</button>
            </div>
            <Button type="submit" size="lg" loading={loading} className="w-full" iconRight={ArrowRight}>Sign In</Button>
          </form>
        </div>
      </div>
    </div>
  );
}
