import { useState, useEffect } from 'react';
import { Languages, ArrowLeftRight, Copy, History, Check, Lightbulb, Plus, X, BookOpen } from 'lucide-react';
import { useAuth } from '../store/auth';
import { useToast } from '../components/Toast';
import { addTranslation, getTranslations, type Translation as TranslationType } from '../store/database';
import { 
  darijaDictionary, 
  translateFromDictionary, 
  translateToDarijaFromDictionary,
  getRandomPhrases,
  getAllCategories,
  getPhrasesByCategory,
  type DictionaryEntry 
} from '../data/darijaDictionary';
import { Link } from 'react-router-dom';

const languages = ['Darija', 'Arabic', 'French', 'English'];

// Suggestion storage
interface Suggestion {
  id: string;
  sourceText: string;
  sourceLang: string;
  suggestedTranslation: string;
  targetLang: string;
  createdAt: string;
}

function getSuggestions(): Suggestion[] {
  try {
    return JSON.parse(localStorage.getItem('darija_translation_suggestions') || '[]');
  } catch { return []; }
}

function addSuggestion(s: Omit<Suggestion, 'id' | 'createdAt'>) {
  const suggestions = getSuggestions();
  suggestions.push({
    ...s,
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
  });
  localStorage.setItem('darija_translation_suggestions', JSON.stringify(suggestions));
}

export default function Translation() {
  const { user } = useAuth();
  const { addToast } = useToast();
  const [sourceText, setSourceText] = useState('');
  const [translatedText, setTranslatedText] = useState('');
  const [sourceLang, setSourceLang] = useState('Darija');
  const [targetLang, setTargetLang] = useState('French');
  const [isTranslating, setIsTranslating] = useState(false);
  const [history, setHistory] = useState<TranslationType[]>([]);
  const [copied, setCopied] = useState(false);
  const [showNotFound, setShowNotFound] = useState(false);
  const [showSuggestionModal, setShowSuggestionModal] = useState(false);
  const [suggestionText, setSuggestionText] = useState('');
  const [showBrowser, setShowBrowser] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [browseEntries, setBrowseEntries] = useState<DictionaryEntry[]>([]);

  useEffect(() => {
    if (user) setHistory(getTranslations(user.id));
  }, [user]);

  // Get random suggestions for the UI
  const [quickPhrases] = useState(() => getRandomPhrases(12));
  const categories = getAllCategories();

  useEffect(() => {
    if (selectedCategory) {
      setBrowseEntries(getPhrasesByCategory(selectedCategory));
    } else {
      setBrowseEntries(getRandomPhrases(20));
    }
  }, [selectedCategory]);

  const handleTranslate = async () => {
    if (!sourceText.trim()) return;
    setIsTranslating(true);
    setTranslatedText('');
    setShowNotFound(false);

    // Simulate processing delay
    await new Promise(r => setTimeout(r, 400 + Math.random() * 400));

    let result: string | null = null;

    if (sourceLang === 'Darija') {
      // Translate from Darija
      const target = targetLang === 'French' ? 'french' : 'english';
      result = translateFromDictionary(sourceText, target);
    } else if (targetLang === 'Darija') {
      // Translate to Darija
      const source = sourceLang === 'French' ? 'french' : 'english';
      result = translateToDarijaFromDictionary(sourceText, source);
    } else {
      // Non-Darija translation - not supported
      result = null;
    }

    if (result) {
      setTranslatedText(result);
      setShowNotFound(false);
    } else {
      setShowNotFound(true);
      setTranslatedText('');
    }

    setIsTranslating(false);

    // Save to database
    addTranslation({
      userId: user?.id,
      source_text: sourceText,
      translated_text: result || '[Not found]',
      source_lang: sourceLang,
      target_lang: targetLang,
    });

    if (user) setHistory(getTranslations(user.id));
  };

  const swapLanguages = () => {
    if (translatedText && !showNotFound) {
      setSourceText(translatedText);
    }
    setSourceLang(targetLang);
    setTargetLang(sourceLang);
    setTranslatedText('');
    setShowNotFound(false);
  };

  const copyResult = () => {
    navigator.clipboard.writeText(translatedText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
    addToast('Copied to clipboard!', 'success');
  };

  const handleSuggestionSubmit = () => {
    if (!suggestionText.trim()) return;
    addSuggestion({
      sourceText: sourceText,
      sourceLang: sourceLang,
      suggestedTranslation: suggestionText,
      targetLang: targetLang,
    });
    addToast('Thank you! Your suggestion has been saved.', 'success');
    setShowSuggestionModal(false);
    setSuggestionText('');
  };

  const selectPhrase = (entry: DictionaryEntry) => {
    setSourceText(entry.darija);
    setSourceLang('Darija');
    setTranslatedText('');
    setShowNotFound(false);
    setShowBrowser(false);
  };

  return (
    <div className="min-h-screen bg-morocco-cream">
      {/* Header */}
      <div className="bg-gradient-to-r from-morocco-teal to-morocco-teal-light text-white py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between">
            <div>
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center">
                  <Languages className="w-5 h-5" />
                </div>
                <span className="text-xs font-bold bg-emerald-500/30 px-2 py-1 rounded-full">Live</span>
              </div>
              <h1 className="text-3xl sm:text-4xl font-extrabold mb-2">Translation</h1>
              <p className="text-white/80 text-lg">الترجمة</p>
            </div>
            <div className="text-right">
              <div className="text-2xl font-extrabold">{darijaDictionary.length.toLocaleString()}+</div>
              <div className="text-sm text-white/70">phrases</div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8">
        {/* Dictionary stats */}
        <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4 mb-6 flex items-center gap-3">
          <BookOpen className="w-5 h-5 text-emerald-600 shrink-0" />
          <div className="flex-1">
            <p className="text-sm text-emerald-800">
              <strong>{darijaDictionary.length.toLocaleString()} Darija phrases</strong> in our dictionary, covering {categories.length} categories. 
              <button onClick={() => setShowBrowser(true)} className="ml-2 underline hover:text-emerald-900">Browse dictionary</button>
            </p>
          </div>
        </div>

        {/* Translation box */}
        <div className="bg-white rounded-2xl shadow-sm border border-morocco-sand-dark/20 overflow-hidden mb-6">
          {/* Language selectors */}
          <div className="flex items-center border-b border-morocco-sand-dark/20 bg-morocco-sand/30">
            <div className="flex-1 p-4">
              <select
                value={sourceLang}
                onChange={e => { setSourceLang(e.target.value); setTranslatedText(''); setShowNotFound(false); }}
                className="bg-transparent text-sm font-semibold text-morocco-dark outline-none cursor-pointer"
              >
                {languages.map(l => (
                  <option key={l} value={l} disabled={l === targetLang}>{l}</option>
                ))}
              </select>
            </div>
            <button onClick={swapLanguages} className="p-2 hover:bg-morocco-sand rounded-lg transition-colors mx-2">
              <ArrowLeftRight className="w-5 h-5 text-morocco-teal" />
            </button>
            <div className="flex-1 p-4 text-right">
              <select
                value={targetLang}
                onChange={e => { setTargetLang(e.target.value); setTranslatedText(''); setShowNotFound(false); }}
                className="bg-transparent text-sm font-semibold text-morocco-dark outline-none cursor-pointer text-right"
              >
                {languages.map(l => (
                  <option key={l} value={l} disabled={l === sourceLang}>{l}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Text areas */}
          <div className="flex flex-col md:flex-row divide-y md:divide-y-0 md:divide-x divide-morocco-sand-dark/20">
            <div className="flex-1 p-4">
              <textarea
                value={sourceText}
                onChange={e => { setSourceText(e.target.value); setShowNotFound(false); }}
                placeholder={`Type or paste ${sourceLang} text...`}
                className="w-full h-40 resize-none outline-none text-lg text-morocco-dark placeholder-gray-300"
              />
              <div className="flex items-center justify-between mt-2">
                <span className="text-xs text-gray-400">{sourceText.length} characters</span>
                {sourceText && (
                  <button onClick={() => { setSourceText(''); setTranslatedText(''); setShowNotFound(false); }} className="text-xs text-gray-400 hover:text-gray-600">
                    Clear
                  </button>
                )}
              </div>
            </div>
            <div className="flex-1 p-4 bg-morocco-sand/20">
              {isTranslating ? (
                <div className="h-40 flex items-center justify-center">
                  <div className="w-8 h-8 border-3 border-morocco-sand border-t-morocco-orange rounded-full animate-spin" />
                </div>
              ) : translatedText ? (
                <div>
                  <p className="text-lg text-morocco-dark whitespace-pre-line leading-relaxed">{translatedText}</p>
                  <button onClick={copyResult} className="mt-3 flex items-center gap-1 text-xs text-morocco-teal hover:text-morocco-orange transition-colors">
                    {copied ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                    {copied ? 'Copied!' : 'Copy'}
                  </button>
                </div>
              ) : showNotFound ? (
                <div className="h-40 flex flex-col items-center justify-center text-center">
                  <Lightbulb className="w-8 h-8 text-amber-500 mb-2" />
                  <p className="text-sm text-gray-500 mb-3">This phrase isn't in our dictionary yet.</p>
                  <button
                    onClick={() => { setShowSuggestionModal(true); setSuggestionText(''); }}
                    className="flex items-center gap-1 px-4 py-2 bg-amber-100 hover:bg-amber-200 text-amber-800 rounded-lg text-sm font-medium transition-colors"
                  >
                    <Plus className="w-4 h-4" /> Suggest Translation
                  </button>
                </div>
              ) : (
                <div className="h-40 flex items-center justify-center text-gray-300 text-lg">
                  Translation will appear here
                </div>
              )}
            </div>
          </div>

          {/* Translate button */}
          <div className="p-4 border-t border-morocco-sand-dark/20 bg-morocco-sand/20">
            <button
              onClick={handleTranslate}
              disabled={!sourceText.trim() || isTranslating}
              className="w-full sm:w-auto px-8 py-3 bg-morocco-orange hover:bg-morocco-orange-dark disabled:bg-gray-300 text-white font-semibold rounded-xl transition-colors shadow-md disabled:shadow-none"
            >
              {isTranslating ? 'Translating...' : 'Translate'}
            </button>
          </div>
        </div>

        {/* Quick phrases */}
        <div className="mb-6">
          <p className="text-xs font-bold text-gray-400 uppercase mb-2">Try these phrases:</p>
          <div className="flex flex-wrap gap-2">
            {quickPhrases.slice(0, 8).map((p, i) => (
              <button
                key={i}
                onClick={() => { setSourceText(p.darija); setSourceLang('Darija'); setTranslatedText(''); setShowNotFound(false); }}
                className="px-3 py-1.5 bg-white border border-morocco-sand-dark/30 rounded-lg text-sm text-morocco-dark hover:bg-morocco-sand hover:border-morocco-orange/30 transition-colors"
              >
                {p.darija}
              </button>
            ))}
            <button
              onClick={() => setShowBrowser(true)}
              className="px-3 py-1.5 bg-morocco-teal/10 border border-morocco-teal/30 rounded-lg text-sm text-morocco-teal hover:bg-morocco-teal/20 transition-colors"
            >
              Browse all →
            </button>
          </div>
        </div>

        {/* History */}
        {user && history.length > 0 && (
          <div className="bg-white rounded-2xl shadow-sm border border-morocco-sand-dark/20 p-6">
            <div className="flex items-center gap-2 mb-4">
              <History className="w-5 h-5 text-morocco-teal" />
              <h3 className="font-bold text-morocco-dark">Translation History</h3>
            </div>
            <div className="space-y-3">
              {history.slice(0, 10).map(t => (
                <div
                  key={t.id}
                  className="p-3 rounded-xl bg-morocco-sand/30 hover:bg-morocco-sand/50 transition-colors cursor-pointer"
                  onClick={() => {
                    setSourceText(t.source_text);
                    setTranslatedText(t.translated_text === '[Not found]' ? '' : t.translated_text);
                    setSourceLang(t.source_lang);
                    setTargetLang(t.target_lang);
                    setShowNotFound(t.translated_text === '[Not found]');
                  }}
                >
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-[10px] font-bold text-morocco-teal bg-morocco-teal/10 px-2 py-0.5 rounded-full">{t.source_lang} → {t.target_lang}</span>
                    <span className="text-[10px] text-gray-400">{new Date(t.created_at).toLocaleDateString()}</span>
                  </div>
                  <p className="text-sm text-morocco-dark truncate">{t.source_text}</p>
                  <p className="text-xs text-gray-500 truncate mt-0.5">{t.translated_text}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {!user && (
          <div className="bg-morocco-sand/50 rounded-2xl p-6 text-center">
            <p className="text-sm text-gray-500 mb-3">Sign in to save translations and access your history</p>
            <Link to="/signin" className="inline-flex items-center gap-2 px-5 py-2.5 bg-morocco-teal hover:bg-morocco-teal-light text-white font-medium rounded-xl transition-colors text-sm">
              Sign In
            </Link>
          </div>
        )}
      </div>

      {/* Suggestion Modal */}
      {showSuggestionModal && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4" onClick={() => setShowSuggestionModal(false)}>
          <div className="bg-white rounded-2xl max-w-md w-full p-6" onClick={e => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-morocco-dark">Suggest Translation</h3>
              <button onClick={() => setShowSuggestionModal(false)} className="text-gray-400 hover:text-gray-600">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="mb-4">
              <p className="text-sm text-gray-500 mb-2">Original ({sourceLang}):</p>
              <p className="bg-morocco-sand/50 rounded-lg p-3 text-sm text-morocco-dark">{sourceText}</p>
            </div>
            <div className="mb-4">
              <label className="block text-sm font-medium text-morocco-dark mb-1">Your translation ({targetLang}):</label>
              <textarea
                value={suggestionText}
                onChange={e => setSuggestionText(e.target.value)}
                placeholder={`Enter the ${targetLang} translation...`}
                className="w-full px-4 py-3 rounded-xl border border-morocco-sand-dark/30 focus:border-morocco-orange focus:ring-2 focus:ring-morocco-orange/20 outline-none text-sm resize-none h-24"
              />
            </div>
            <div className="flex gap-3">
              <button
                onClick={() => setShowSuggestionModal(false)}
                className="flex-1 py-2.5 text-sm font-medium text-gray-600 hover:bg-gray-100 rounded-xl transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleSuggestionSubmit}
                disabled={!suggestionText.trim()}
                className="flex-1 py-2.5 text-sm font-semibold bg-morocco-orange hover:bg-morocco-orange-dark disabled:bg-gray-300 text-white rounded-xl transition-colors"
              >
                Submit Suggestion
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Browse Dictionary Modal */}
      {showBrowser && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4" onClick={() => setShowBrowser(false)}>
          <div className="bg-white rounded-2xl max-w-3xl w-full max-h-[80vh] flex flex-col" onClick={e => e.stopPropagation()}>
            <div className="flex items-center justify-between p-6 border-b border-morocco-sand-dark/20">
              <div>
                <h3 className="text-lg font-bold text-morocco-dark">Browse Dictionary</h3>
                <p className="text-sm text-gray-500">{darijaDictionary.length.toLocaleString()} phrases</p>
              </div>
              <button onClick={() => setShowBrowser(false)} className="text-gray-400 hover:text-gray-600">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-4 border-b border-morocco-sand-dark/20">
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={() => setSelectedCategory(null)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                    !selectedCategory ? 'bg-morocco-teal text-white' : 'bg-morocco-sand/50 text-morocco-dark hover:bg-morocco-sand'
                  }`}
                >
                  All
                </button>
                {categories.map(cat => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors capitalize ${
                      selectedCategory === cat ? 'bg-morocco-teal text-white' : 'bg-morocco-sand/50 text-morocco-dark hover:bg-morocco-sand'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>
            <div className="flex-1 overflow-y-auto p-4">
              <div className="grid gap-2">
                {browseEntries.map((entry, i) => (
                  <button
                    key={i}
                    onClick={() => selectPhrase(entry)}
                    className="text-left p-3 rounded-xl bg-morocco-sand/30 hover:bg-morocco-sand/50 transition-colors"
                  >
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-semibold text-morocco-dark">{entry.darija}</span>
                      <span className="text-[10px] px-1.5 py-0.5 bg-morocco-teal/10 text-morocco-teal rounded-full capitalize">{entry.category}</span>
                    </div>
                    <p className="text-xs text-gray-500">🇫🇷 {entry.french}</p>
                    <p className="text-xs text-gray-500">🇬🇧 {entry.english}</p>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
