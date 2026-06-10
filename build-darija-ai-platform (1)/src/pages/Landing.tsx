import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mic, Languages, Volume2, MessageSquare, Database, Users, Globe, Clock, ArrowRight, X, Play, ChevronRight, Mail } from 'lucide-react';
import { useToast } from '../components/Toast';
import { addToWaitlist } from '../store/database';

export default function Landing() {
  const [showDemo, setShowDemo] = useState(false);
  const [waitlistEmail, setWaitlistEmail] = useState('');
  const { addToast } = useToast();

  const handleWaitlist = (e: React.FormEvent) => {
    e.preventDefault();
    if (!waitlistEmail.trim()) return;
    const result = addToWaitlist(waitlistEmail);
    if (result.success) {
      addToast('Welcome to the waitlist! We\'ll be in touch soon.', 'success');
      setWaitlistEmail('');
    } else {
      addToast(result.error || 'Already on the waitlist', 'info');
    }
  };

  return (
    <div className="overflow-hidden">
      {/* Hero */}
      <section className="relative bg-gradient-to-br from-morocco-teal via-morocco-teal-light to-morocco-teal min-h-[90vh] flex items-center">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-10 w-72 h-72 bg-morocco-orange rounded-full blur-3xl" />
          <div className="absolute bottom-10 right-20 w-96 h-96 bg-morocco-orange rounded-full blur-3xl" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] border border-white/20 rounded-full" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] border border-white/10 rounded-full" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-20 text-center">
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm text-white px-4 py-2 rounded-full text-sm font-medium mb-8 border border-white/20">
            <span className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
            Now Live — Start Building with Darija AI
          </div>
          <h1 className="text-4xl sm:text-5xl md:text-7xl font-extrabold text-white leading-tight mb-6">
            Morocco's First<br />
            <span className="text-morocco-orange">Darija AI</span> Platform
          </h1>
          <p className="text-xl sm:text-2xl text-white/80 mb-10 max-w-2xl mx-auto font-light">
            AI that speaks <span className="font-arabic text-morocco-orange font-semibold">الدارجة</span> — Speech recognition, translation, and AI assistant built for Moroccan Arabic
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to="/signup" className="w-full sm:w-auto px-8 py-4 bg-morocco-orange hover:bg-morocco-orange-dark text-white font-bold rounded-2xl text-lg shadow-xl shadow-morocco-orange/30 transition-all hover:scale-105 flex items-center justify-center gap-2">
              Start Free <ArrowRight className="w-5 h-5" />
            </Link>
            <button
              onClick={() => setShowDemo(true)}
              className="w-full sm:w-auto px-8 py-4 bg-white/10 backdrop-blur-sm hover:bg-white/20 text-white font-semibold rounded-2xl text-lg border border-white/30 transition-all flex items-center justify-center gap-2"
            >
              <Play className="w-5 h-5" /> Watch Demo
            </button>
          </div>
        </div>
      </section>

      {/* Stats bar */}
      <section className="bg-white border-b border-morocco-sand-dark/30 -mt-8 relative z-10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <div className="bg-white rounded-2xl shadow-xl border border-morocco-sand-dark/20 grid grid-cols-2 md:grid-cols-4 divide-x divide-morocco-sand-dark/20">
            {[
              { value: '1,247+', label: 'Hours of Speech Data', icon: Clock },
              { value: '15.2M', label: 'Text Tokens', icon: Database },
              { value: '2,891', label: 'Community Contributors', icon: Users },
              { value: '12', label: 'Regional Dialects', icon: Globe },
            ].map((stat, i) => (
              <div key={i} className="p-6 text-center">
                <stat.icon className="w-6 h-6 text-morocco-orange mx-auto mb-2" />
                <div className="text-2xl sm:text-3xl font-extrabold text-morocco-teal">{stat.value}</div>
                <div className="text-xs sm:text-sm text-gray-500 mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Product Suite */}
      <section className="py-20 bg-morocco-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-14">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-morocco-dark mb-4">Our Product Suite</h2>
            <p className="text-gray-500 text-lg max-w-xl mx-auto">Complete AI infrastructure for Moroccan Darija</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Mic, name: 'Speech-to-Text', nameAr: 'تحويل الكلام إلى نص', desc: 'Convert Darija speech to text with dialect detection. Record or upload audio for instant transcription.', status: 'Live', statusColor: 'bg-emerald-100 text-emerald-700', path: '/speech-to-text' },
              { icon: Languages, name: 'Translation', nameAr: 'الترجمة', desc: 'Translate between Darija, Arabic, French and English with context-aware results.', status: 'Live', statusColor: 'bg-emerald-100 text-emerald-700', path: '/translation' },
              { icon: Volume2, name: 'Text-to-Speech', nameAr: 'تحويل النص إلى كلام', desc: 'Convert written Darija text to natural-sounding speech with regional accents.', status: 'Beta', statusColor: 'bg-amber-100 text-amber-700', path: '/text-to-speech' },
              { icon: MessageSquare, name: 'AI Assistant', nameAr: 'المساعد الذكي', desc: 'Chat with an AI that understands and responds in Darija. Your personal Moroccan AI companion.', status: 'Live', statusColor: 'bg-emerald-100 text-emerald-700', path: '/assistant' },
            ].map((p, i) => (
              <Link key={i} to={p.path} className="group bg-white rounded-2xl p-6 shadow-sm border border-morocco-sand-dark/20 hover:shadow-lg hover:border-morocco-orange/30 transition-all hover:-translate-y-1">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 bg-morocco-sand rounded-xl flex items-center justify-center group-hover:bg-morocco-orange/10 transition-colors">
                    <p.icon className="w-6 h-6 text-morocco-teal group-hover:text-morocco-orange transition-colors" />
                  </div>
                  <span className={`text-xs font-bold px-2 py-1 rounded-full ${p.statusColor}`}>{p.status}</span>
                </div>
                <h3 className="font-bold text-morocco-dark text-lg mb-1">{p.name}</h3>
                <p className="text-sm text-morocco-orange mb-3">{p.nameAr}</p>
                <p className="text-sm text-gray-500 leading-relaxed">{p.desc}</p>
                <div className="mt-4 text-sm font-semibold text-morocco-teal flex items-center gap-1 group-hover:text-morocco-orange transition-colors">
                  Try Now <ChevronRight className="w-4 h-4" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Data Flywheel */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-14">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-morocco-dark mb-4">The Data Flywheel</h2>
            <p className="text-gray-500 text-lg max-w-2xl mx-auto">Every interaction makes our AI smarter. A virtuous cycle powered by the Moroccan community.</p>
          </div>
          <div className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-2">
            {[
              { icon: '🎤', title: 'Users Use Products', desc: 'Speech, translation, chat' },
              { icon: '📊', title: 'Usage Generates Data', desc: 'Audio, text, interactions' },
              { icon: '✅', title: 'Community Validates', desc: 'Quality assurance' },
              { icon: '📈', title: 'Dataset Grows', desc: 'More diverse data' },
              { icon: '🧠', title: 'Better Models', desc: 'Improved accuracy' },
              { icon: '🚀', title: 'Better Products', desc: 'Enhanced experience' },
            ].map((step, i) => (
              <div key={i} className="flex items-center gap-2 md:gap-2">
                <div className="bg-morocco-sand rounded-2xl p-5 text-center min-w-[140px] shadow-sm border border-morocco-sand-dark/20">
                  <div className="text-3xl mb-2">{step.icon}</div>
                  <h4 className="font-bold text-morocco-dark text-sm mb-1">{step.title}</h4>
                  <p className="text-xs text-gray-500">{step.desc}</p>
                </div>
                {i < 5 && (
                  <div className="text-morocco-orange font-bold text-xl md:block hidden">→</div>
                )}
                {i < 5 && (
                  <div className="text-morocco-orange font-bold text-xl md:hidden block rotate-90">→</div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Morocco Map */}
      <section className="py-20 bg-morocco-sand/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-14">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-morocco-dark mb-4">Regional Coverage</h2>
            <p className="text-gray-500 text-lg max-w-xl mx-auto">Supporting all major Moroccan dialects and regions</p>
          </div>
          <div className="relative max-w-2xl mx-auto">
            {/* Simplified Morocco map shape */}
            <svg viewBox="0 0 500 450" className="w-full h-auto">
              {/* Map background */}
              <path d="M 100 50 Q 150 30 200 40 Q 250 20 300 35 Q 350 25 400 50 Q 420 80 430 120 Q 440 160 420 200 Q 410 240 400 280 Q 380 310 360 340 Q 340 360 300 380 Q 260 400 220 410 Q 180 420 140 400 Q 110 380 90 350 Q 70 320 60 280 Q 50 240 55 200 Q 60 160 70 120 Q 80 80 100 50 Z" fill="#1B4A4A" opacity="0.15" stroke="#1B4A4A" strokeWidth="2" />
              {/* Cities */}
              {[
                { x: 160, y: 80, name: 'Tangier', dialect: 'Tanjawi' },
                { x: 230, y: 100, name: 'Tetouan', dialect: 'Tetouani' },
                { x: 300, y: 130, name: 'Oujda', dialect: 'Oujdi' },
                { x: 200, y: 140, name: 'Fes', dialect: 'Fassi' },
                { x: 170, y: 160, name: 'Meknes', dialect: 'Meknassi' },
                { x: 150, y: 200, name: 'Rabat', dialect: 'Rbati' },
                { x: 150, y: 230, name: 'Casablanca', dialect: 'Casawi' },
                { x: 220, y: 280, name: 'Marrakech', dialect: 'Merrakchi' },
                { x: 150, y: 340, name: 'Agadir', dialect: 'Soussi' },
                { x: 350, y: 210, name: 'Errachidia', dialect: 'Filali' },
                { x: 280, y: 350, name: 'Ouarzazate', dialect: 'Drawi' },
                { x: 180, y: 120, name: 'Kenitra', dialect: 'Gharbi' },
              ].map((city, i) => (
                <g key={i}>
                  <circle cx={city.x} cy={city.y} r="6" fill="#E07A34" stroke="white" strokeWidth="2" />
                  <text x={city.x + 10} y={city.y - 8} className="text-[10px] font-bold" fill="#1B4A4A">{city.name}</text>
                  <text x={city.x + 10} y={city.y + 4} className="text-[8px]" fill="#666">{city.dialect}</text>
                </g>
              ))}
            </svg>
          </div>
        </div>
      </section>

      {/* Early Access */}
      <section className="py-16 bg-white">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 text-center">
          <Mail className="w-10 h-10 text-morocco-orange mx-auto mb-4" />
          <h3 className="text-2xl font-bold text-morocco-dark mb-3">Get Early Access</h3>
          <p className="text-gray-500 mb-6">Not ready to sign up? Join our waitlist and be the first to know about new features.</p>
          <form onSubmit={handleWaitlist} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input
              type="email"
              value={waitlistEmail}
              onChange={e => setWaitlistEmail(e.target.value)}
              placeholder="your@email.com"
              required
              className="flex-1 px-4 py-3 rounded-xl border border-morocco-sand-dark focus:border-morocco-orange focus:ring-2 focus:ring-morocco-orange/20 outline-none text-sm"
            />
            <button type="submit" className="px-6 py-3 bg-morocco-teal hover:bg-morocco-teal-light text-white font-semibold rounded-xl transition-colors text-sm">
              Join Waitlist
            </button>
          </form>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-br from-morocco-teal to-morocco-teal-light">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-6">Join the Darija AI Revolution</h2>
          <p className="text-lg text-white/80 mb-10 max-w-xl mx-auto">Be part of building Morocco's AI future. Every contribution counts.</p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to="/signup" className="w-full sm:w-auto px-8 py-4 bg-morocco-orange hover:bg-morocco-orange-dark text-white font-bold rounded-2xl text-lg shadow-xl transition-all hover:scale-105">
              Get Started Free
            </Link>
            <Link to="/community" className="w-full sm:w-auto px-8 py-4 bg-white/10 backdrop-blur-sm hover:bg-white/20 text-white font-semibold rounded-2xl text-lg border border-white/30 transition-all">
              Join Community
            </Link>
          </div>
        </div>
      </section>

      {/* Demo Modal */}
      {showDemo && (
        <div className="fixed inset-0 z-[100] bg-black/60 backdrop-blur-sm flex items-center justify-center p-4" onClick={() => setShowDemo(false)}>
          <div className="bg-white rounded-2xl max-w-2xl w-full p-6 relative" onClick={e => e.stopPropagation()}>
            <button onClick={() => setShowDemo(false)} className="absolute top-4 right-4 text-gray-400 hover:text-gray-600">
              <X className="w-6 h-6" />
            </button>
            <h3 className="text-xl font-bold text-morocco-dark mb-4">Darija AI Product Tour</h3>
            <div className="bg-morocco-sand rounded-xl p-8 text-center mb-4">
              <div className="w-16 h-16 bg-morocco-orange/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Play className="w-8 h-8 text-morocco-orange" />
              </div>
              <p className="text-gray-600 mb-2 font-medium">Product Demo</p>
              <p className="text-sm text-gray-400">Explore our live products below:</p>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <Link to="/speech-to-text" onClick={() => setShowDemo(false)} className="p-3 rounded-xl bg-morocco-sand/50 hover:bg-morocco-sand text-sm font-medium text-morocco-dark flex items-center gap-2">
                <Mic className="w-4 h-4 text-morocco-orange" /> Try Speech-to-Text
              </Link>
              <Link to="/translation" onClick={() => setShowDemo(false)} className="p-3 rounded-xl bg-morocco-sand/50 hover:bg-morocco-sand text-sm font-medium text-morocco-dark flex items-center gap-2">
                <Languages className="w-4 h-4 text-morocco-orange" /> Try Translation
              </Link>
              <Link to="/assistant" onClick={() => setShowDemo(false)} className="p-3 rounded-xl bg-morocco-sand/50 hover:bg-morocco-sand text-sm font-medium text-morocco-dark flex items-center gap-2">
                <MessageSquare className="w-4 h-4 text-morocco-orange" /> Try AI Assistant
              </Link>
              <Link to="/community" onClick={() => setShowDemo(false)} className="p-3 rounded-xl bg-morocco-sand/50 hover:bg-morocco-sand text-sm font-medium text-morocco-dark flex items-center gap-2">
                <Users className="w-4 h-4 text-morocco-orange" /> Join Community
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
