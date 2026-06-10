import { BookOpen, Code, Zap, FileText, ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Docs() {
  return (
    <div className="min-h-screen bg-morocco-cream">
      {/* Header */}
      <div className="bg-gradient-to-r from-morocco-teal to-morocco-teal-light text-white py-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 text-center">
          <div className="w-14 h-14 bg-white/20 rounded-2xl flex items-center justify-center mx-auto mb-6">
            <BookOpen className="w-7 h-7" />
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold mb-4">Documentation</h1>
          <p className="text-lg text-white/80">Everything you need to build with Darija AI</p>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12">
        {/* Coming soon notice */}
        <div className="bg-white rounded-2xl shadow-sm border border-morocco-sand-dark/20 p-8 text-center mb-8">
          <div className="w-16 h-16 bg-morocco-sand rounded-2xl flex items-center justify-center mx-auto mb-4">
            <FileText className="w-8 h-8 text-morocco-teal" />
          </div>
          <h2 className="text-2xl font-extrabold text-morocco-dark mb-3">Full Documentation Coming Soon</h2>
          <p className="text-gray-500 max-w-lg mx-auto mb-6">
            We're working on comprehensive API documentation, integration guides, and tutorials. In the meantime, explore our live products!
          </p>
          <span className="inline-flex items-center gap-1 px-4 py-2 bg-amber-100 text-amber-700 rounded-full text-sm font-bold">
            🚧 Under Construction
          </span>
        </div>

        {/* Quick links */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            { icon: Code, title: 'API Reference', desc: 'REST API endpoints for Speech-to-Text, Translation, and TTS', status: 'Coming Soon' },
            { icon: Zap, title: 'Quick Start', desc: 'Get up and running with Darija AI in 5 minutes', status: 'Coming Soon' },
            { icon: BookOpen, title: 'Tutorials', desc: 'Step-by-step guides for common use cases', status: 'Coming Soon' },
            { icon: FileText, title: 'Data Format', desc: 'How to format audio and text data for our APIs', status: 'Coming Soon' },
            { icon: ExternalLink, title: 'SDKs', desc: 'Python, JavaScript, and mobile SDKs', status: 'Coming Soon' },
            { icon: FileText, title: 'About Us', desc: 'Learn about our mission to bring AI to Darija', status: 'Available', link: '/data-platform' },
          ].map((item, i) => (
            item.link ? (
              <Link key={i} to={item.link} className="bg-white rounded-2xl p-6 shadow-sm border border-morocco-sand-dark/20 hover:shadow-md hover:-translate-y-0.5 transition-all">
                <div className="flex items-center justify-between mb-3">
                  <div className="w-10 h-10 bg-morocco-sand rounded-xl flex items-center justify-center">
                    <item.icon className="w-5 h-5 text-morocco-teal" />
                  </div>
                  <span className={`text-xs font-bold px-2 py-1 rounded-full ${
                    item.status === 'Available' ? 'bg-emerald-100 text-emerald-700' : 'bg-gray-100 text-gray-500'
                  }`}>{item.status}</span>
                </div>
                <h3 className="font-bold text-morocco-dark mb-1">{item.title}</h3>
                <p className="text-sm text-gray-500">{item.desc}</p>
              </Link>
            ) : (
              <div key={i} className="bg-white rounded-2xl p-6 shadow-sm border border-morocco-sand-dark/20 opacity-70">
                <div className="flex items-center justify-between mb-3">
                  <div className="w-10 h-10 bg-morocco-sand rounded-xl flex items-center justify-center">
                    <item.icon className="w-5 h-5 text-morocco-teal" />
                  </div>
                  <span className="text-xs font-bold px-2 py-1 rounded-full bg-gray-100 text-gray-500">{item.status}</span>
                </div>
                <h3 className="font-bold text-morocco-dark mb-1">{item.title}</h3>
                <p className="text-sm text-gray-500">{item.desc}</p>
              </div>
            )
          ))}
        </div>

        {/* Contact */}
        <div className="mt-12 bg-gradient-to-br from-morocco-teal to-morocco-teal-light rounded-2xl p-8 text-center text-white">
          <h3 className="text-xl font-extrabold mb-3">Need Help?</h3>
          <p className="text-white/80 mb-6">Reach out to our team or explore the platform</p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link to="/assistant" className="px-6 py-3 bg-morocco-orange hover:bg-morocco-orange-dark text-white font-semibold rounded-xl transition-colors">
              Chat with AI Assistant
            </Link>
            <Link to="/community" className="px-6 py-3 bg-white/10 hover:bg-white/20 text-white font-semibold rounded-xl transition-colors border border-white/30">
              Join Community
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
