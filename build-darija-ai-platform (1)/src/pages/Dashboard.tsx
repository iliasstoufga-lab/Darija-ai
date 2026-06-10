import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../store/auth';
import { useToast } from '../components/Toast';
import { getRecordings, getTranslations, getVoiceContributions } from '../store/database';
import { Mic, Languages, Users, LayoutDashboard, Settings, ChevronRight, Save } from 'lucide-react';

export default function Dashboard() {
  const { user, signOut, updateProfile, changePassword } = useAuth();
  const { addToast } = useToast();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<'overview' | 'settings'>('overview');
  const [name, setName] = useState(user?.name || '');
  const [email, setEmail] = useState(user?.email || '');
  const [oldPass, setOldPass] = useState('');
  const [newPass, setNewPass] = useState('');

  const [stats, setStats] = useState({ recordings: 0, translations: 0, contributions: 0 });

  useEffect(() => {
    if (!user) {
      navigate('/signin');
      return;
    }
    setStats({
      recordings: getRecordings(user.id).length,
      translations: getTranslations(user.id).length,
      contributions: getVoiceContributions(user.id).length,
    });
  }, [user, navigate]);

  if (!user) return null;

  const handleProfileUpdate = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile({ name, email });
    addToast('Profile updated!', 'success');
  };

  const handlePasswordChange = (e: React.FormEvent) => {
    e.preventDefault();
    if (newPass.length < 6) {
      addToast('New password must be at least 6 characters', 'error');
      return;
    }
    const result = changePassword(oldPass, newPass);
    if (result.success) {
      addToast('Password changed!', 'success');
      setOldPass('');
      setNewPass('');
    } else {
      addToast(result.error || 'Failed to change password', 'error');
    }
  };

  return (
    <div className="min-h-screen bg-morocco-cream">
      {/* Header */}
      <div className="bg-gradient-to-r from-morocco-teal to-morocco-teal-light text-white py-10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 bg-morocco-orange rounded-2xl flex items-center justify-center text-white text-xl font-bold shadow-lg">
              {user.name.charAt(0).toUpperCase()}
            </div>
            <div>
              <h1 className="text-2xl font-extrabold">Mrhba, {user.name}!</h1>
              <p className="text-white/70 text-sm">{user.email} • Joined {new Date(user.joined).toLocaleDateString()}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8">
        {/* Tabs */}
        <div className="flex gap-2 mb-8">
          <button
            onClick={() => setActiveTab('overview')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-colors ${
              activeTab === 'overview' ? 'bg-morocco-teal text-white' : 'bg-white text-morocco-dark hover:bg-morocco-sand border border-morocco-sand-dark/20'
            }`}
          >
            <LayoutDashboard className="w-4 h-4" /> Overview
          </button>
          <button
            onClick={() => setActiveTab('settings')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-colors ${
              activeTab === 'settings' ? 'bg-morocco-teal text-white' : 'bg-white text-morocco-dark hover:bg-morocco-sand border border-morocco-sand-dark/20'
            }`}
          >
            <Settings className="w-4 h-4" /> Settings
          </button>
        </div>

        {activeTab === 'overview' && (
          <div className="space-y-6 animate-fade-in">
            {/* Stats */}
            <div className="grid sm:grid-cols-3 gap-4">
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-morocco-sand-dark/20">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center">
                    <Mic className="w-5 h-5 text-blue-600" />
                  </div>
                  <span className="text-sm font-medium text-gray-500">Recordings</span>
                </div>
                <div className="text-3xl font-extrabold text-morocco-dark">{stats.recordings}</div>
              </div>
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-morocco-sand-dark/20">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 bg-purple-50 rounded-xl flex items-center justify-center">
                    <Languages className="w-5 h-5 text-purple-600" />
                  </div>
                  <span className="text-sm font-medium text-gray-500">Translations</span>
                </div>
                <div className="text-3xl font-extrabold text-morocco-dark">{stats.translations}</div>
              </div>
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-morocco-sand-dark/20">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 bg-emerald-50 rounded-xl flex items-center justify-center">
                    <Users className="w-5 h-5 text-emerald-600" />
                  </div>
                  <span className="text-sm font-medium text-gray-500">Voice Contributions</span>
                </div>
                <div className="text-3xl font-extrabold text-morocco-dark">{stats.contributions}</div>
              </div>
            </div>

            {/* Quick links */}
            <div className="bg-white rounded-2xl shadow-sm border border-morocco-sand-dark/20 p-6">
              <h3 className="font-bold text-morocco-dark mb-4">Quick Actions</h3>
              <div className="grid sm:grid-cols-2 gap-3">
                {[
                  { name: 'Record Speech', path: '/speech-to-text', icon: Mic, desc: 'Transcribe your Darija speech' },
                  { name: 'Translate Text', path: '/translation', icon: Languages, desc: 'Translate Darija ↔ other languages' },
                  { name: 'Contribute Voice', path: '/community', icon: Users, desc: 'Help build the Darija dataset' },
                ].map(link => (
                  <Link key={link.path} to={link.path} className="flex items-center gap-3 p-4 rounded-xl hover:bg-morocco-sand/50 transition-colors group">
                    <div className="w-10 h-10 bg-morocco-sand rounded-xl flex items-center justify-center group-hover:bg-morocco-orange/10 transition-colors">
                      <link.icon className="w-5 h-5 text-morocco-teal group-hover:text-morocco-orange transition-colors" />
                    </div>
                    <div className="flex-1">
                      <p className="font-semibold text-sm text-morocco-dark">{link.name}</p>
                      <p className="text-xs text-gray-400">{link.desc}</p>
                    </div>
                    <ChevronRight className="w-4 h-4 text-gray-300 group-hover:text-morocco-orange transition-colors" />
                  </Link>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'settings' && (
          <div className="space-y-6 animate-fade-in max-w-lg">
            {/* Profile */}
            <div className="bg-white rounded-2xl shadow-sm border border-morocco-sand-dark/20 p-6">
              <h3 className="font-bold text-morocco-dark mb-4">Profile</h3>
              <form onSubmit={handleProfileUpdate} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-600 mb-1">Name</label>
                  <input
                    type="text"
                    value={name}
                    onChange={e => setName(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl border border-morocco-sand-dark/30 focus:border-morocco-orange outline-none text-sm"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-600 mb-1">Email</label>
                  <input
                    type="email"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl border border-morocco-sand-dark/30 focus:border-morocco-orange outline-none text-sm"
                  />
                </div>
                <button type="submit" className="flex items-center gap-2 px-5 py-2.5 bg-morocco-orange hover:bg-morocco-orange-dark text-white font-medium rounded-xl text-sm transition-colors">
                  <Save className="w-4 h-4" /> Save Changes
                </button>
              </form>
            </div>

            {/* Password */}
            <div className="bg-white rounded-2xl shadow-sm border border-morocco-sand-dark/20 p-6">
              <h3 className="font-bold text-morocco-dark mb-4">Change Password</h3>
              <form onSubmit={handlePasswordChange} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-600 mb-1">Current Password</label>
                  <input
                    type="password"
                    value={oldPass}
                    onChange={e => setOldPass(e.target.value)}
                    required
                    className="w-full px-4 py-2.5 rounded-xl border border-morocco-sand-dark/30 focus:border-morocco-orange outline-none text-sm"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-600 mb-1">New Password</label>
                  <input
                    type="password"
                    value={newPass}
                    onChange={e => setNewPass(e.target.value)}
                    required
                    minLength={6}
                    className="w-full px-4 py-2.5 rounded-xl border border-morocco-sand-dark/30 focus:border-morocco-orange outline-none text-sm"
                  />
                </div>
                <button type="submit" className="px-5 py-2.5 bg-morocco-teal hover:bg-morocco-teal-light text-white font-medium rounded-xl text-sm transition-colors">
                  Update Password
                </button>
              </form>
            </div>

            {/* Sign out */}
            <button
              onClick={() => { signOut(); navigate('/'); }}
              className="w-full py-3 bg-red-50 hover:bg-red-100 text-red-600 font-medium rounded-xl text-sm transition-colors border border-red-200"
            >
              Sign Out
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
