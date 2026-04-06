import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Mail, Lock, User, ArrowRight, Eye, EyeOff } from 'lucide-react';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';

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
    setError(''); setLoading(true);
    try { await register(name, email, password, 'student'); navigate('/dashboard', { replace: true }); }
    catch (err) { setError(err.response?.data?.message || 'Registration failed.'); }
    finally { setLoading(false); }
  };

  return (
    <div className="min-h-screen flex">
      <div className="hidden lg:flex lg:w-1/2 bg-primary relative overflow-hidden">
        <div className="absolute inset-0"><div className="absolute top-1/3 right-1/4 w-96 h-96 bg-primary-400 rounded-full blur-3xl opacity-30" /><div className="absolute bottom-1/3 left-1/4 w-80 h-80 bg-primary-300 rounded-full blur-3xl opacity-20" /></div>
        <div className="relative z-10 flex flex-col justify-center px-16">
          <div className="flex items-center gap-3 mb-12"><div className="w-10 h-10 bg-white/20 backdrop-blur rounded-xl flex items-center justify-center"><span className="text-white font-bold">H</span></div><span className="text-xl font-bold text-white">HireSight</span></div>
          <h2 className="text-4xl font-extrabold text-white leading-tight mb-4">Start your<br />career journey<br />today.</h2>
          <p className="text-primary-100 text-lg max-w-sm">Discover your Career DNA, verify your skills, and get placement-ready with AI-powered guidance.</p>
          <div className="mt-10 space-y-4">
            {['AI-generated Career DNA Report', 'Verified skill badges', 'Adaptive mock interviews'].map((item, i) => (
              <div key={i} className="flex items-center gap-3"><div className="w-5 h-5 rounded-full bg-white/20 flex items-center justify-center"><span className="text-white text-xs">✓</span></div><span className="text-primary-50 text-sm">{item}</span></div>
            ))}
          </div>
        </div>
      </div>

      <div className="flex-1 flex items-center justify-center px-6 py-12 bg-surface">
        <div className="w-full max-w-md">
          <div className="lg:hidden flex items-center gap-2 mb-10"><div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center"><span className="text-white font-bold text-sm">H</span></div><span className="text-lg font-bold text-text">HireSight</span></div>
          <h1 className="text-2xl font-bold text-text mb-1">Create Your Account</h1>
          <p className="text-text-light mb-8">Already have an account? <Link to="/login" className="text-primary font-medium hover:underline">Sign in</Link></p>
          {error && <div className="mb-6 p-3 rounded-lg bg-red-50 border border-red-200 text-sm text-red-700">{error}</div>}
          <form onSubmit={handleSubmit} className="space-y-5">
            <Input label="Full Name" type="text" placeholder="John Doe" icon={User} value={name} onChange={(e) => setName(e.target.value)} required />
            <Input label="Email" type="email" placeholder="you@example.com" icon={Mail} value={email} onChange={(e) => setEmail(e.target.value)} required />
            <div className="relative">
              <Input label="Password" type={showPw ? 'text' : 'password'} placeholder="Minimum 8 characters" icon={Lock} value={password} onChange={(e) => setPassword(e.target.value)} required minLength={8} />
              <button type="button" onClick={() => setShowPw(!showPw)} className="absolute right-3 top-9 text-text-lighter hover:text-text-light transition-colors cursor-pointer">{showPw ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}</button>
            </div>
            <Button type="submit" size="lg" loading={loading} className="w-full" iconRight={ArrowRight}>Create Account</Button>
            <p className="text-xs text-text-lighter text-center">By registering, you agree to our Terms of Service and Privacy Policy.</p>
          </form>
        </div>
      </div>
    </div>
  );
}
