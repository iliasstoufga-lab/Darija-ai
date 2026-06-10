import { useState, useEffect, useRef } from 'react';
import { Volume2, Play, Pause, Square, AlertCircle, Settings2, RotateCcw } from 'lucide-react';
import { latinToArabic, isArabicScript } from '../utils/transliterate';

interface VoiceOption {
  voice: SpeechSynthesisVoice;
  isArabic: boolean;
  quality: 'high' | 'medium' | 'low';
}

export default function TextToSpeech() {
  const [text, setText] = useState('');
  const [convertedText, setConvertedText] = useState('');
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [volume, setVolume] = useState(80);
  const [rate, setRate] = useState(1);
  const [pitch, setPitch] = useState(1);
  const [voices, setVoices] = useState<VoiceOption[]>([]);
  const [selectedVoiceIndex, setSelectedVoiceIndex] = useState(0);
  const [convertToArabic, setConvertToArabic] = useState(true);
  const [showSettings, setShowSettings] = useState(false);
  const utterRef = useRef<SpeechSynthesisUtterance | null>(null);

  // Categorize and sort voices
  const categorizeVoice = (voice: SpeechSynthesisVoice): VoiceOption => {
    const isArabic = voice.lang.startsWith('ar');
    let quality: 'high' | 'medium' | 'low' = 'low';
    
    // Heuristics for voice quality
    const name = voice.name.toLowerCase();
    if (name.includes('premium') || name.includes('enhanced') || name.includes('natural') || name.includes('neural')) {
      quality = 'high';
    } else if (name.includes('google') || name.includes('microsoft') || name.includes('apple')) {
      quality = 'medium';
    }
    
    return { voice, isArabic, quality };
  };

  useEffect(() => {
    const loadVoices = () => {
      const allVoices = speechSynthesis.getVoices();
      const categorized = allVoices.map(categorizeVoice);
      
      // Sort: Arabic first, then by quality
      const sorted = categorized.sort((a, b) => {
        if (a.isArabic && !b.isArabic) return -1;
        if (!a.isArabic && b.isArabic) return 1;
        const qualityOrder = { high: 0, medium: 1, low: 2 };
        return qualityOrder[a.quality] - qualityOrder[b.quality];
      });
      
      setVoices(sorted);
      
      // Auto-select first Arabic voice if available
      const firstArabicIndex = sorted.findIndex(v => v.isArabic);
      if (firstArabicIndex !== -1) {
        setSelectedVoiceIndex(firstArabicIndex);
      }
    };
    
    loadVoices();
    speechSynthesis.onvoiceschanged = loadVoices;
    
    return () => {
      speechSynthesis.cancel();
    };
  }, []);

  // Auto-convert text when toggling or typing
  useEffect(() => {
    if (convertToArabic && text && !isArabicScript(text)) {
      setConvertedText(latinToArabic(text));
    } else {
      setConvertedText(text);
    }
  }, [text, convertToArabic]);

  const speak = () => {
    if (!convertedText.trim() || voices.length === 0) return;

    speechSynthesis.cancel();
    
    const utterance = new SpeechSynthesisUtterance(convertedText);
    const selectedVoice = voices[selectedVoiceIndex];
    
    if (selectedVoice) {
      utterance.voice = selectedVoice.voice;
    }
    
    utterance.volume = volume / 100;
    utterance.rate = rate;
    utterance.pitch = pitch;
    
    utterance.onend = () => {
      setIsSpeaking(false);
      setIsPaused(false);
    };
    
    utterance.onerror = (e) => {
      console.error('TTS error:', e);
      setIsSpeaking(false);
      setIsPaused(false);
    };

    utterRef.current = utterance;
    speechSynthesis.speak(utterance);
    setIsSpeaking(true);
    setIsPaused(false);
  };

  const togglePause = () => {
    if (isPaused) {
      speechSynthesis.resume();
      setIsPaused(false);
    } else {
      speechSynthesis.pause();
      setIsPaused(true);
    }
  };

  const stop = () => {
    speechSynthesis.cancel();
    setIsSpeaking(false);
    setIsPaused(false);
  };

  const sampleTexts = [
    { darija: 'salam, kifash nta lyoum?', arabic: 'السلام، كيفاش نتا اليوم؟' },
    { darija: 'mrhba bik f lmghrib', arabic: 'مرحبا بيك في المغرب' },
    { darija: 'shukran bzzaf khouya', arabic: 'شكراً بزاف خويا' },
    { darija: 'bghit atay b na3na3', arabic: 'بغيت أتاي بالنعناع' },
    { darija: 'fin kayn suq lyoum?', arabic: 'فين كاين السوق اليوم؟' },
    { darija: 'ana j3an, bghit nakul', arabic: 'أنا جعان، بغيت ناكل' },
  ];

  const selectedVoice = voices[selectedVoiceIndex];
  const arabicVoicesCount = voices.filter(v => v.isArabic).length;

  return (
    <div className="min-h-screen bg-morocco-cream">
      {/* Header */}
      <div className="bg-gradient-to-r from-morocco-teal to-morocco-teal-light text-white py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center">
              <Volume2 className="w-5 h-5" />
            </div>
            <span className="text-xs font-bold bg-amber-500/30 px-2 py-1 rounded-full">Beta</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold mb-2">Text-to-Speech</h1>
          <p className="text-white/80 text-lg">تحويل النص إلى كلام</p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8">
        {/* Info notice */}
        <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 mb-6 flex items-start gap-3">
          <AlertCircle className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
          <div>
            <p className="text-sm font-semibold text-amber-800">Beta Feature</p>
            <p className="text-sm text-amber-700">
              Using Web Speech API with {arabicVoicesCount > 0 ? `${arabicVoicesCount} Arabic voice${arabicVoicesCount > 1 ? 's' : ''} detected` : 'available system voices'}. 
              Enable "Convert to Arabic script" for better pronunciation with Arabic voices.
            </p>
          </div>
        </div>

        {/* TTS box */}
        <div className="bg-white rounded-2xl shadow-sm border border-morocco-sand-dark/20 p-6 mb-6">
          {/* Input */}
          <div className="mb-4">
            <label className="block text-sm font-medium text-morocco-dark mb-2">Enter text (Darija or Arabic):</label>
            <textarea
              value={text}
              onChange={e => setText(e.target.value)}
              placeholder="Type Darija text here... e.g., salam, kifash nta?"
              className="w-full h-32 resize-none outline-none text-lg text-morocco-dark placeholder-gray-300 p-4 border border-morocco-sand-dark/30 rounded-xl focus:border-morocco-orange focus:ring-2 focus:ring-morocco-orange/20"
            />
          </div>

          {/* Arabic conversion toggle */}
          <div className="flex items-center justify-between p-4 bg-morocco-sand/30 rounded-xl mb-4">
            <div>
              <p className="text-sm font-semibold text-morocco-dark">Convert Latin Darija to Arabic Script</p>
              <p className="text-xs text-gray-500">Better pronunciation with Arabic voices (e.g., "kifash" → "كيفاش")</p>
            </div>
            <button
              onClick={() => setConvertToArabic(!convertToArabic)}
              className={`w-14 h-8 rounded-full transition-colors ${convertToArabic ? 'bg-morocco-orange' : 'bg-gray-300'}`}
            >
              <div className={`w-6 h-6 bg-white rounded-full shadow transition-transform ${convertToArabic ? 'translate-x-7' : 'translate-x-1'}`} />
            </button>
          </div>

          {/* Preview converted text */}
          {convertToArabic && text && !isArabicScript(text) && (
            <div className="mb-4 p-4 bg-blue-50 border border-blue-200 rounded-xl">
              <p className="text-xs font-bold text-blue-600 uppercase mb-1">Will be spoken as:</p>
              <p className="text-lg text-blue-900 font-arabic" dir="rtl">{convertedText}</p>
            </div>
          )}

          {/* Voice selection */}
          <div className="mb-4">
            <div className="flex items-center justify-between mb-2">
              <label className="text-sm font-medium text-morocco-dark">Voice</label>
              <button
                onClick={() => setShowSettings(!showSettings)}
                className="flex items-center gap-1 text-xs text-morocco-teal hover:text-morocco-orange"
              >
                <Settings2 className="w-3 h-3" /> {showSettings ? 'Hide' : 'Show'} settings
              </button>
            </div>
            <select
              value={selectedVoiceIndex}
              onChange={e => setSelectedVoiceIndex(parseInt(e.target.value))}
              className="w-full px-4 py-3 rounded-xl border border-morocco-sand-dark/30 text-sm outline-none focus:border-morocco-orange"
            >
              {voices.length === 0 && <option>Loading voices...</option>}
              {voices.map((v, i) => (
                <option key={i} value={i}>
                  {v.isArabic ? '🇸🇦 ' : '🌐 '}
                  {v.voice.name} ({v.voice.lang})
                  {v.quality === 'high' && ' ⭐'}
                  {v.quality === 'medium' && ' ✓'}
                </option>
              ))}
            </select>
            {selectedVoice && (
              <p className="text-xs text-gray-400 mt-1">
                {selectedVoice.isArabic ? '✓ Arabic voice - recommended for Darija' : '⚠️ Non-Arabic voice - may not pronounce correctly'}
              </p>
            )}
          </div>

          {/* Advanced settings */}
          {showSettings && (
            <div className="grid sm:grid-cols-3 gap-4 mb-6 p-4 bg-morocco-sand/20 rounded-xl animate-fade-in">
              <div>
                <label className="block text-xs font-bold text-gray-400 uppercase mb-1">Speed: {rate}x</label>
                <input
                  type="range"
                  min="0.5"
                  max="2"
                  step="0.1"
                  value={rate}
                  onChange={e => setRate(parseFloat(e.target.value))}
                  className="w-full accent-morocco-orange"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-400 uppercase mb-1">Pitch: {pitch}</label>
                <input
                  type="range"
                  min="0.5"
                  max="2"
                  step="0.1"
                  value={pitch}
                  onChange={e => setPitch(parseFloat(e.target.value))}
                  className="w-full accent-morocco-orange"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-400 uppercase mb-1">Volume: {volume}%</label>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={volume}
                  onChange={e => setVolume(parseInt(e.target.value))}
                  className="w-full accent-morocco-orange"
                />
              </div>
            </div>
          )}

          {/* Controls */}
          <div className="flex items-center gap-3">
            {!isSpeaking ? (
              <button
                onClick={speak}
                disabled={!text.trim() || voices.length === 0}
                className="flex items-center gap-2 px-8 py-3 bg-morocco-orange hover:bg-morocco-orange-dark disabled:bg-gray-300 text-white font-semibold rounded-xl transition-colors shadow-md"
              >
                <Play className="w-5 h-5" /> Speak
              </button>
            ) : (
              <>
                <button
                  onClick={togglePause}
                  className="flex items-center gap-2 px-6 py-3 bg-morocco-teal hover:bg-morocco-teal-light text-white font-semibold rounded-xl transition-colors"
                >
                  {isPaused ? <Play className="w-5 h-5" /> : <Pause className="w-5 h-5" />}
                  {isPaused ? 'Resume' : 'Pause'}
                </button>
                <button
                  onClick={stop}
                  className="flex items-center gap-2 px-6 py-3 bg-red-500 hover:bg-red-600 text-white font-semibold rounded-xl transition-colors"
                >
                  <Square className="w-4 h-4" /> Stop
                </button>
              </>
            )}
            {text && (
              <button
                onClick={() => { setText(''); setConvertedText(''); }}
                className="flex items-center gap-1 px-4 py-3 text-gray-500 hover:text-gray-700 text-sm"
              >
                <RotateCcw className="w-4 h-4" /> Clear
              </button>
            )}
          </div>
        </div>

        {/* Sample texts */}
        <div className="bg-white rounded-2xl shadow-sm border border-morocco-sand-dark/20 p-6">
          <h3 className="font-bold text-morocco-dark mb-4">Sample Phrases</h3>
          <div className="grid sm:grid-cols-2 gap-3">
            {sampleTexts.map((s, i) => (
              <button
                key={i}
                onClick={() => setText(s.darija)}
                className="text-left p-4 rounded-xl bg-morocco-sand/30 hover:bg-morocco-sand/50 transition-colors"
              >
                <p className="text-sm font-medium text-morocco-dark mb-1">{s.darija}</p>
                <p className="text-xs text-gray-400" dir="rtl">{s.arabic}</p>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
