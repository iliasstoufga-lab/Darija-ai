import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-morocco-teal text-white mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-morocco-orange rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xs">AI</span>
              </div>
              <span className="text-lg font-bold">داريجا AI</span>
            </div>
            <p className="text-sm text-white/70 leading-relaxed">
              Morocco's first AI platform built for Darija. Making technology accessible in الدارجة.
            </p>
          </div>
          <div>
            <h4 className="font-semibold mb-3 text-morocco-orange">Products</h4>
            <div className="space-y-2 text-sm text-white/70">
              <Link to="/speech-to-text" className="block hover:text-white transition-colors">Speech-to-Text</Link>
              <Link to="/translation" className="block hover:text-white transition-colors">Translation</Link>
              <Link to="/text-to-speech" className="block hover:text-white transition-colors">Text-to-Speech</Link>
              <Link to="/assistant" className="block hover:text-white transition-colors">AI Assistant</Link>
            </div>
          </div>
          <div>
            <h4 className="font-semibold mb-3 text-morocco-orange">Platform</h4>
            <div className="space-y-2 text-sm text-white/70">
              <Link to="/data-platform" className="block hover:text-white transition-colors">Data Platform</Link>
              <Link to="/community" className="block hover:text-white transition-colors">Community</Link>
              <Link to="/docs" className="block hover:text-white transition-colors">Documentation</Link>
            </div>
          </div>
          <div>
            <h4 className="font-semibold mb-3 text-morocco-orange">Company</h4>
            <div className="space-y-2 text-sm text-white/70">
              <Link to="/docs" className="block hover:text-white transition-colors">About</Link>
              <Link to="/docs" className="block hover:text-white transition-colors">Careers</Link>
              <Link to="/docs" className="block hover:text-white transition-colors">Contact</Link>
              <Link to="/docs" className="block hover:text-white transition-colors">Privacy Policy</Link>
            </div>
          </div>
        </div>
        <div className="border-t border-white/20 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-white/60">
            © 2024 Darija AI. All rights reserved.
          </p>
          <p className="text-sm text-white/80">
            Made with ❤️ in Morocco 🇲🇦
          </p>
        </div>
      </div>
    </footer>
  );
}
