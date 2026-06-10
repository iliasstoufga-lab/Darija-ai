import { useState, useRef, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../store/auth';
import {
  Menu, X, ChevronDown, Mic, Languages, Volume2, MessageSquare,
  User, LogOut, LayoutDashboard
} from 'lucide-react';

export default function Navbar() {
  const { user, signOut } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const productsRef = useRef<HTMLDivElement>(null);
  const profileRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMobileOpen(false);
    setProductsOpen(false);
    setProfileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (productsRef.current && !productsRef.current.contains(e.target as Node)) setProductsOpen(false);
      if (profileRef.current && !profileRef.current.contains(e.target as Node)) setProfileOpen(false);
    }
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  const products = [
    { name: 'Speech-to-Text', nameAr: 'تحويل الكلام', icon: Mic, path: '/speech-to-text', status: 'Live' },
    { name: 'Translation', nameAr: 'الترجمة', icon: Languages, path: '/translation', status: 'Live' },
    { name: 'Text-to-Speech', nameAr: 'تحويل النص', icon: Volume2, path: '/text-to-speech', status: 'Beta' },
    { name: 'AI Assistant', nameAr: 'المساعد الذكي', icon: MessageSquare, path: '/assistant', status: 'Live' },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-morocco-sand-dark/40 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 shrink-0">
            <div className="w-9 h-9 bg-gradient-to-br from-morocco-orange to-morocco-orange-dark rounded-xl flex items-center justify-center shadow-md">
              <span className="text-white font-bold text-sm">AI</span>
            </div>
            <span className="text-xl font-bold text-morocco-teal hidden sm:block">داريجا AI</span>
          </Link>

          {/* Desktop nav */}
          <div className="hidden lg:flex items-center gap-1">
            {/* Products dropdown */}
            <div ref={productsRef} className="relative">
              <button
                onClick={() => setProductsOpen(!productsOpen)}
                className={`flex items-center gap-1 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                  productsOpen ? 'bg-morocco-sand text-morocco-teal' : 'text-gray-600 hover:text-morocco-teal hover:bg-morocco-sand/50'
                }`}
              >
                Products <ChevronDown className={`w-4 h-4 transition-transform ${productsOpen ? 'rotate-180' : ''}`} />
              </button>
              {productsOpen && (
                <div className="absolute top-full left-0 mt-1 w-72 bg-white rounded-xl shadow-xl border border-morocco-sand-dark/30 overflow-hidden animate-fade-in">
                  {products.map(p => (
                    <Link
                      key={p.path}
                      to={p.path}
                      className="flex items-center gap-3 px-4 py-3 hover:bg-morocco-sand/50 transition-colors"
                    >
                      <div className="w-10 h-10 bg-morocco-sand rounded-lg flex items-center justify-center">
                        <p.icon className="w-5 h-5 text-morocco-teal" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-semibold text-morocco-dark">{p.name}</span>
                          <span className={`text-[10px] px-1.5 py-0.5 rounded-full font-bold ${
                            p.status === 'Live' ? 'bg-emerald-100 text-emerald-700' :
                            p.status === 'Beta' ? 'bg-amber-100 text-amber-700' :
                            'bg-gray-100 text-gray-500'
                          }`}>{p.status}</span>
                        </div>
                        <span className="text-xs text-gray-400">{p.nameAr}</span>
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link to="/data-platform" className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${isActive('/data-platform') ? 'bg-morocco-sand text-morocco-teal' : 'text-gray-600 hover:text-morocco-teal hover:bg-morocco-sand/50'}`}>
              Data Platform
            </Link>
            <Link to="/community" className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${isActive('/community') ? 'bg-morocco-sand text-morocco-teal' : 'text-gray-600 hover:text-morocco-teal hover:bg-morocco-sand/50'}`}>
              Community
            </Link>
            <Link to="/docs" className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${isActive('/docs') ? 'bg-morocco-sand text-morocco-teal' : 'text-gray-600 hover:text-morocco-teal hover:bg-morocco-sand/50'}`}>
              Docs
            </Link>
          </div>

          {/* Right side */}
          <div className="flex items-center gap-2">
            {user ? (
              <div ref={profileRef} className="relative hidden lg:block">
                <button
                  onClick={() => setProfileOpen(!profileOpen)}
                  className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium text-gray-600 hover:text-morocco-teal hover:bg-morocco-sand/50 transition-colors"
                >
                  <div className="w-7 h-7 bg-morocco-orange rounded-full flex items-center justify-center text-white text-xs font-bold">
                    {user.name.charAt(0).toUpperCase()}
                  </div>
                  <span>{user.name.split(' ')[0]}</span>
                  <ChevronDown className="w-4 h-4" />
                </button>
                {profileOpen && (
                  <div className="absolute top-full right-0 mt-1 w-48 bg-white rounded-xl shadow-xl border border-morocco-sand-dark/30 overflow-hidden animate-fade-in">
                    <Link to="/dashboard" className="flex items-center gap-2 px-4 py-3 hover:bg-morocco-sand/50 text-sm text-morocco-dark">
                      <LayoutDashboard className="w-4 h-4" /> Dashboard
                    </Link>
                    <button
                      onClick={() => { signOut(); navigate('/'); }}
                      className="w-full flex items-center gap-2 px-4 py-3 hover:bg-red-50 text-sm text-red-600"
                    >
                      <LogOut className="w-4 h-4" /> Sign Out
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <div className="hidden lg:flex items-center gap-2">
                <Link to="/signin" className="px-4 py-2 rounded-lg text-sm font-medium text-morocco-teal hover:bg-morocco-sand/50 transition-colors">
                  Sign In
                </Link>
                <Link to="/signup" className="px-4 py-2 rounded-xl text-sm font-semibold bg-morocco-orange text-white hover:bg-morocco-orange-dark transition-colors shadow-md">
                  Get Started
                </Link>
              </div>
            )}

            {/* Mobile menu button */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden p-2 rounded-lg text-gray-600 hover:bg-morocco-sand/50"
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="lg:hidden bg-white border-t border-morocco-sand-dark/30 animate-fade-in">
          <div className="px-4 py-4 space-y-1">
            <p className="text-xs font-bold text-gray-400 uppercase px-3 mb-2">Products</p>
            {products.map(p => (
              <Link key={p.path} to={p.path} className="flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-morocco-sand/50 text-sm font-medium text-morocco-dark">
                <p.icon className="w-4 h-4 text-morocco-teal" /> {p.name}
                <span className={`ml-auto text-[10px] px-1.5 py-0.5 rounded-full font-bold ${
                  p.status === 'Live' ? 'bg-emerald-100 text-emerald-700' :
                  p.status === 'Beta' ? 'bg-amber-100 text-amber-700' :
                  'bg-gray-100 text-gray-500'
                }`}>{p.status}</span>
              </Link>
            ))}
            <hr className="my-2 border-morocco-sand-dark/30" />
            <Link to="/data-platform" className="block px-3 py-2.5 rounded-lg text-sm font-medium text-morocco-dark hover:bg-morocco-sand/50">
              Data Platform
            </Link>
            <Link to="/community" className="block px-3 py-2.5 rounded-lg text-sm font-medium text-morocco-dark hover:bg-morocco-sand/50">
              Community
            </Link>
            <Link to="/docs" className="block px-3 py-2.5 rounded-lg text-sm font-medium text-morocco-dark hover:bg-morocco-sand/50">
              Docs
            </Link>
            <hr className="my-2 border-morocco-sand-dark/30" />
            {user ? (
              <>
                <Link to="/dashboard" className="flex items-center gap-2 px-3 py-2.5 rounded-lg text-sm font-medium text-morocco-dark hover:bg-morocco-sand/50">
                  <User className="w-4 h-4" /> Dashboard
                </Link>
                <button
                  onClick={() => { signOut(); navigate('/'); }}
                  className="w-full flex items-center gap-2 px-3 py-2.5 rounded-lg text-sm font-medium text-red-600 hover:bg-red-50"
                >
                  <LogOut className="w-4 h-4" /> Sign Out
                </button>
              </>
            ) : (
              <>
                <Link to="/signin" className="block px-3 py-2.5 rounded-lg text-sm font-medium text-morocco-teal hover:bg-morocco-sand/50">
                  Sign In
                </Link>
                <Link to="/signup" className="block px-3 py-2.5 rounded-lg text-sm font-semibold text-white bg-morocco-orange text-center">
                  Get Started Free
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
