import { Link } from 'react-router-dom';
import { Database, Users, Clock, TrendingUp, Shield, Zap, Target, ArrowRight } from 'lucide-react';
import { getStats } from '../store/database';

export default function DataPlatform() {
  const stats = getStats();

  return (
    <div className="min-h-screen bg-morocco-cream">
      {/* Header */}
      <div className="bg-gradient-to-r from-morocco-teal to-morocco-teal-light text-white py-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 text-center">
          <div className="w-14 h-14 bg-white/20 rounded-2xl flex items-center justify-center mx-auto mb-6">
            <Database className="w-7 h-7" />
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold mb-4">Data Platform</h1>
          <p className="text-lg text-white/80 max-w-2xl mx-auto">The engine behind Morocco's AI revolution. Every voice contribution and interaction builds the world's largest Darija dataset.</p>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12">
        {/* Live Stats */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-16 -mt-12">
          {[
            { label: 'Hours of Speech', value: (1247 + stats.totalDurationHours).toLocaleString(), icon: Clock, color: 'text-blue-600 bg-blue-50' },
            { label: 'Text Tokens', value: '15.2M+', icon: Database, color: 'text-purple-600 bg-purple-50' },
            { label: 'Contributors', value: (2891 + stats.uniqueContributors).toLocaleString(), icon: Users, color: 'text-emerald-600 bg-emerald-50' },
            { label: 'Recordings', value: (8420 + stats.totalRecordings).toLocaleString(), icon: TrendingUp, color: 'text-orange-600 bg-orange-50' },
            { label: 'Translations', value: (52100 + stats.totalTranslations).toLocaleString(), icon: Target, color: 'text-teal-600 bg-teal-50' },
          ].map((s, i) => (
            <div key={i} className="bg-white rounded-2xl p-5 shadow-sm border border-morocco-sand-dark/20 text-center">
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center mx-auto mb-3 ${s.color}`}>
                <s.icon className="w-5 h-5" />
              </div>
              <div className="text-2xl font-extrabold text-morocco-dark">{s.value}</div>
              <div className="text-xs text-gray-500 mt-1">{s.label}</div>
            </div>
          ))}
        </div>

        {/* Data Flywheel */}
        <section className="mb-16">
          <h2 className="text-2xl font-extrabold text-morocco-dark mb-3 text-center">The Data Flywheel</h2>
          <p className="text-gray-500 text-center mb-8 max-w-lg mx-auto">A self-reinforcing cycle where every user interaction makes our AI smarter</p>
          <div className="bg-white rounded-2xl p-8 shadow-sm border border-morocco-sand-dark/20">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              {[
                { emoji: '🎤', title: 'Products Used', sub: 'STT, Translation, TTS, Chat' },
                { emoji: '📊', title: 'Data Generated', sub: 'Audio, text, corrections' },
                { emoji: '👥', title: 'Community Validates', sub: 'Quality assurance' },
                { emoji: '🗄️', title: 'Dataset Grows', sub: 'Diverse & rich corpus' },
                { emoji: '🧠', title: 'Models Improve', sub: 'Higher accuracy' },
              ].map((step, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="text-center min-w-[100px]">
                    <div className="text-3xl mb-1">{step.emoji}</div>
                    <h4 className="text-sm font-bold text-morocco-dark">{step.title}</h4>
                    <p className="text-[11px] text-gray-400">{step.sub}</p>
                  </div>
                  {i < 4 && <span className="text-morocco-orange text-2xl font-bold hidden md:block">→</span>}
                  {i < 4 && <span className="text-morocco-orange text-2xl font-bold md:hidden rotate-90">→</span>}
                </div>
              ))}
            </div>
            <div className="text-center mt-6">
              <span className="text-morocco-orange font-bold text-lg">↻ Cycle Repeats</span>
            </div>
          </div>
        </section>

        {/* Growth Goals */}
        <section className="mb-16">
          <h2 className="text-2xl font-extrabold text-morocco-dark mb-8 text-center">Growth Roadmap</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                year: 'Year 1',
                period: '2024-2025',
                goals: ['5,000 hours of speech data', '50M text tokens', '10,000 contributors', 'Cover all 12 dialects'],
                color: 'border-morocco-orange',
                bg: 'bg-morocco-orange/5',
              },
              {
                year: 'Year 2',
                period: '2025-2026',
                goals: ['25,000 hours of speech', '200M text tokens', '50,000 contributors', 'Domain-specific models'],
                color: 'border-morocco-teal',
                bg: 'bg-morocco-teal/5',
              },
              {
                year: 'Year 3',
                period: '2026-2027',
                goals: ['100,000 hours of speech', '1B text tokens', '200,000 contributors', 'State-of-the-art Darija NLP'],
                color: 'border-purple-500',
                bg: 'bg-purple-50',
              },
            ].map((goal, i) => (
              <div key={i} className={`${goal.bg} rounded-2xl p-6 border-2 ${goal.color}`}>
                <div className="text-sm font-bold text-gray-400 mb-1">{goal.period}</div>
                <h3 className="text-xl font-extrabold text-morocco-dark mb-4">{goal.year}</h3>
                <ul className="space-y-2">
                  {goal.goals.map((g, j) => (
                    <li key={j} className="flex items-start gap-2 text-sm text-gray-600">
                      <span className="text-morocco-orange mt-0.5">✓</span> {g}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Moat */}
        <section className="mb-16">
          <h2 className="text-2xl font-extrabold text-morocco-dark mb-8 text-center">Why This Dataset Is Our Moat</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                icon: Shield,
                title: 'Defensibility',
                desc: 'No one else is collecting Darija data at this scale. Our dataset can\'t be replicated overnight. Every day we grow further ahead.',
              },
              {
                icon: TrendingUp,
                title: 'Compounding Value',
                desc: 'More data → better models → more users → more data. Each cycle makes competition harder. The flywheel accelerates.',
              },
              {
                icon: Zap,
                title: 'First-Mover Advantage',
                desc: 'We\'re the first platform dedicated to Darija AI. Early contributors help shape the future of Moroccan technology.',
              },
            ].map((item, i) => (
              <div key={i} className="bg-white rounded-2xl p-6 shadow-sm border border-morocco-sand-dark/20">
                <div className="w-12 h-12 bg-morocco-sand rounded-xl flex items-center justify-center mb-4">
                  <item.icon className="w-6 h-6 text-morocco-teal" />
                </div>
                <h3 className="font-bold text-morocco-dark text-lg mb-2">{item.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* CTA */}
        <div className="bg-gradient-to-br from-morocco-teal to-morocco-teal-light rounded-2xl p-8 text-center text-white">
          <h3 className="text-2xl font-extrabold mb-3">Help Build the Dataset</h3>
          <p className="text-white/80 mb-6 max-w-md mx-auto">Your voice matters. Contribute to the community and help make Darija AI better for everyone.</p>
          <Link
            to="/community"
            className="inline-flex items-center gap-2 px-8 py-3 bg-morocco-orange hover:bg-morocco-orange-dark text-white font-bold rounded-xl transition-colors shadow-lg"
          >
            Join Community <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
