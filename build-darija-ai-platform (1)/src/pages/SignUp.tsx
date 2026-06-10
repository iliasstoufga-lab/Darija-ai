import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../store/auth';
import { useToast } from '../components/Toast';
import { Eye, EyeOff } from 'lucide-react';

export default function SignUp() {
  const { signUp } = useAuth();
  const { addToast } = useToast();
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (password.length < 6) {
      addToast('Password must be at least 6 characters', 'error');
      return;
    }
    setLoading(true);
    // Simulate delay
    await new Promise(r => setTimeout(r, 500));
    const result = signUp(email, password, name);
    setLoading(false);
    if (result.success) {
      addToast('Welcome to Darija AI! 🎉', 'success');
      navigate('/dashboard');
    } else {
      addToast(result.error || 'Sign up failed', 'error');
    }
  };

  return (
    <div className="min-h-screen bg-morocco-cream flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center gap-2 mb-6">
            <div className="w-10 h-10 bg-gradient-to-br from-morocco-orange to-morocco-orange-dark rounded-xl flex items-center justify-center shadow-md">
              <span className="text-white font-bold text-sm">AI</span>
            </div>
            <span className="text-2xl font-bold text-morocco-teal">داريجا AI</span>
          </Link>
          <h1 className="text-2xl font-extrabold text-morocco-dark">Create your account</h1>
          <p className="text-gray-500 mt-1">Join Morocco's AI revolution</p>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-morocco-sand-dark/20 p-8">
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-morocco-dark mb-1">Full Name</label>
              <input
                type="text"
                value={name}
                onChange={e => setName(e.target.value)}
                required
                placeholder="Your name"
                className="w-full px-4 py-3 rounded-xl border border-morocco-sand-dark/30 focus:border-morocco-orange focus:ring-2 focus:ring-morocco-orange/20 outline-none text-sm"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-morocco-dark mb-1">Email</label>
              <input
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                required
                placeholder="you@example.com"
                className="w-full px-4 py-3 rounded-xl border border-morocco-sand-dark/30 focus:border-morocco-orange focus:ring-2 focus:ring-morocco-orange/20 outline-none text-sm"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-morocco-dark mb-1">Password</label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  required
                  minLength={6}
                  placeholder="Min. 6 characters"
                  className="w-full px-4 py-3 rounded-xl border border-morocco-sand-dark/30 focus:border-morocco-orange focus:ring-2 focus:ring-morocco-orange/20 outline-none text-sm pr-12"
                />
                <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>
            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 bg-morocco-orange hover:bg-morocco-orange-dark disabled:bg-gray-300 text-white font-semibold rounded-xl transition-colors shadow-md text-sm"
            >
              {loading ? 'Creating account...' : 'Create Account'}
            </button>
          </form>

          <p className="text-center text-sm text-gray-500 mt-6">
            Already have an account?{' '}
            <Link to="/signin" className="text-morocco-teal font-semibold hover:underline">Sign In</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
