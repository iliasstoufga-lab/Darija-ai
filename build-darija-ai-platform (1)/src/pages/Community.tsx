import { useState, useRef, useEffect } from 'react';
import { Mic, MicOff, Trophy, RefreshCw, Check, AlertCircle } from 'lucide-react';
import { useAuth } from '../store/auth';
import { useToast } from '../components/Toast';
import { addVoiceContribution, getTopContributors, getVoiceContributions } from '../store/database';
import { getRandomPhrase, dialects } from '../data/phrases';
import { Link } from 'react-router-dom';

export default function Community() {
  const { user } = useAuth();
  const { addToast } = useToast();
  const [phrase, setPhrase] = useState(getRandomPhrase());
  const [isRecording, setIsRecording] = useState(false);
  const [audioBlob, setAudioBlob] = useState<Blob | null>(null);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [duration, setDuration] = useState(0);
  const [dialect, setDialect] = useState(dialects[0]);
  const [submitted, setSubmitted] = useState(false);
  const [topContributors, setTopContributors] = useState(getTopContributors());
  const [myContributions, setMyContributions] = useState(0);

  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (user) {
      setMyContributions(getVoiceContributions(user.id).length);
    }
  }, [user]);

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;
      chunksRef.current = [];

      mediaRecorder.ondataavailable = (e) => {
        if (e.data.size > 0) chunksRef.current.push(e.data);
      };

      mediaRecorder.onstop = () => {
        const blob = new Blob(chunksRef.current, { type: 'audio/webm' });
        setAudioBlob(blob);
        setAudioUrl(URL.createObjectURL(blob));
        stream.getTracks().forEach(t => t.stop());
      };

      mediaRecorder.start();
      setIsRecording(true);
      setDuration(0);
      setSubmitted(false);
      setAudioBlob(null);
      setAudioUrl(null);

      timerRef.current = setInterval(() => setDuration(d => d + 1), 1000);
    } catch {
      addToast('Microphone access denied. Please enable permissions.', 'error');
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
    }
  };

  const submitContribution = () => {
    if (!user) {
      addToast('Please sign in to contribute', 'error');
      return;
    }
    if (!audioBlob) return;

    addVoiceContribution({
      userId: user.id,
      userName: user.name,
      phrase_text: phrase,
      dialect: dialect,
    });

    setSubmitted(true);
    setTopContributors(getTopContributors());
    setMyContributions(getVoiceContributions(user.id).length);
    addToast('Shukran! Your contribution has been saved! 🎉', 'success');
  };

  const nextPhrase = () => {
    setPhrase(getRandomPhrase());
    setAudioBlob(null);
    setAudioUrl(null);
    setSubmitted(false);
    setDuration(0);
  };

  const formatTime = (s: number) => `${Math.floor(s / 60).toString().padStart(2, '0')}:${(s % 60).toString().padStart(2, '0')}`;

  return (
    <div className="min-h-screen bg-morocco-cream">
      {/* Header */}
      <div className="bg-gradient-to-r from-morocco-teal to-morocco-teal-light text-white py-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 text-center">
          <h1 className="text-3xl sm:text-5xl font-extrabold mb-4">Contribute Your Voice</h1>
          <p className="text-xl text-white/80 mb-2">ساهم بصوتك</p>
          <p className="text-white/70 max-w-xl mx-auto">Help build the world's largest Darija dataset. Read a phrase and record your voice. Every contribution makes our AI smarter.</p>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main recording area */}
          <div className="lg:col-span-2">
            {!user && (
              <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 mb-6 flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-semibold text-amber-800">Sign in required</p>
                  <p className="text-sm text-amber-700">
                    You need to <Link to="/signin" className="underline font-semibold">sign in</Link> to submit voice contributions. You can still practice recording!
                  </p>
                </div>
              </div>
            )}

            {/* Phrase card */}
            <div className="bg-white rounded-2xl shadow-sm border border-morocco-sand-dark/20 p-8 mb-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xs font-bold text-gray-400 uppercase">Read this phrase aloud:</h3>
                <button onClick={nextPhrase} className="flex items-center gap-1 text-sm text-morocco-teal hover:text-morocco-orange transition-colors">
                  <RefreshCw className="w-4 h-4" /> New Phrase
                </button>
              </div>

              <div className="bg-morocco-sand/50 rounded-xl p-6 mb-8 text-center">
                <p className="text-2xl sm:text-3xl font-bold text-morocco-dark leading-relaxed">{phrase}</p>
              </div>

              {/* Dialect selector */}
              <div className="mb-6">
                <label className="block text-xs font-bold text-gray-400 uppercase mb-2">Your dialect / region:</label>
                <select
                  value={dialect}
                  onChange={e => setDialect(e.target.value)}
                  className="w-full sm:w-auto px-4 py-2.5 rounded-xl border border-morocco-sand-dark/30 text-sm outline-none focus:border-morocco-orange"
                >
                  {dialects.map(d => (
                    <option key={d} value={d}>{d}</option>
                  ))}
                </select>
              </div>

              {/* Record button */}
              <div className="text-center">
                {!submitted ? (
                  <>
                    <button
                      onClick={isRecording ? stopRecording : startRecording}
                      className={`w-24 h-24 rounded-full flex items-center justify-center mx-auto transition-all ${
                        isRecording
                          ? 'bg-red-500 hover:bg-red-600 shadow-xl shadow-red-500/30 animate-pulse-record'
                          : 'bg-morocco-orange hover:bg-morocco-orange-dark shadow-xl shadow-morocco-orange/30 hover:scale-105'
                      }`}
                    >
                      {isRecording ? <MicOff className="w-8 h-8 text-white" /> : <Mic className="w-8 h-8 text-white" />}
                    </button>

                    {isRecording && (
                      <div className="flex items-center justify-center gap-2 mt-4 animate-fade-in">
                        <span className="w-3 h-3 bg-red-500 rounded-full animate-pulse" />
                        <span className="text-lg font-mono font-bold text-morocco-dark">{formatTime(duration)}</span>
                      </div>
                    )}

                    {!isRecording && !audioBlob && (
                      <p className="text-gray-500 text-sm mt-4">Tap the microphone to start recording</p>
                    )}

                    {audioBlob && audioUrl && !isRecording && (
                      <div className="mt-4 animate-fade-in">
                        <p className="text-sm text-gray-600 mb-2">Preview your recording ({formatTime(duration)}):</p>
                        <audio src={audioUrl} controls className="mx-auto mb-4 rounded-lg" />
                        <div className="flex items-center justify-center gap-3">
                          <button
                            onClick={startRecording}
                            className="px-5 py-2.5 bg-morocco-sand hover:bg-morocco-sand-dark text-morocco-dark font-medium rounded-xl text-sm transition-colors"
                          >
                            Re-record
                          </button>
                          <button
                            onClick={submitContribution}
                            disabled={!user}
                            className="px-8 py-2.5 bg-morocco-orange hover:bg-morocco-orange-dark disabled:bg-gray-300 text-white font-semibold rounded-xl text-sm transition-colors shadow-md"
                          >
                            Submit Contribution
                          </button>
                        </div>
                      </div>
                    )}
                  </>
                ) : (
                  <div className="animate-slide-up text-center py-8">
                    <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Check className="w-8 h-8 text-emerald-600" />
                    </div>
                    <h3 className="text-2xl font-bold text-morocco-dark mb-2">!شكراً</h3>
                    <p className="text-gray-500 mb-6">Your voice contribution has been saved. Want to contribute more?</p>
                    <button
                      onClick={nextPhrase}
                      className="px-8 py-3 bg-morocco-orange hover:bg-morocco-orange-dark text-white font-semibold rounded-xl transition-colors shadow-md"
                    >
                      Contribute Another
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* How it works */}
            <div className="bg-white rounded-2xl shadow-sm border border-morocco-sand-dark/20 p-6">
              <h3 className="font-bold text-morocco-dark mb-4">How It Works</h3>
              <div className="grid sm:grid-cols-3 gap-4">
                {[
                  { step: '1', title: 'Read the Phrase', desc: 'A random Darija phrase appears above' },
                  { step: '2', title: 'Record Your Voice', desc: 'Click the mic and read the phrase aloud' },
                  { step: '3', title: 'Submit & Repeat', desc: 'Submit your recording and get a new phrase' },
                ].map(s => (
                  <div key={s.step} className="flex gap-3">
                    <div className="w-8 h-8 bg-morocco-orange text-white rounded-full flex items-center justify-center font-bold text-sm shrink-0">
                      {s.step}
                    </div>
                    <div>
                      <h4 className="font-semibold text-sm text-morocco-dark">{s.title}</h4>
                      <p className="text-xs text-gray-500">{s.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Your stats */}
            {user && (
              <div className="bg-white rounded-2xl shadow-sm border border-morocco-sand-dark/20 p-6">
                <h3 className="font-bold text-morocco-dark mb-3">Your Contributions</h3>
                <div className="text-center py-4">
                  <div className="text-4xl font-extrabold text-morocco-orange">{myContributions}</div>
                  <p className="text-sm text-gray-500 mt-1">recordings submitted</p>
                </div>
              </div>
            )}

            {/* Leaderboard */}
            <div className="bg-white rounded-2xl shadow-sm border border-morocco-sand-dark/20 p-6">
              <div className="flex items-center gap-2 mb-4">
                <Trophy className="w-5 h-5 text-morocco-orange" />
                <h3 className="font-bold text-morocco-dark">Top Contributors</h3>
              </div>
              {topContributors.length > 0 ? (
                <div className="space-y-3">
                  {topContributors.map((c, i) => (
                    <div key={i} className="flex items-center gap-3">
                      <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold ${
                        i === 0 ? 'bg-yellow-100 text-yellow-700' :
                        i === 1 ? 'bg-gray-100 text-gray-600' :
                        i === 2 ? 'bg-orange-100 text-orange-700' :
                        'bg-morocco-sand text-gray-500'
                      }`}>
                        {i + 1}
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-medium text-morocco-dark">{c.userName}</p>
                      </div>
                      <span className="text-sm font-bold text-morocco-teal">{c.count}</span>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-6">
                  <p className="text-sm text-gray-400">Be the first contributor!</p>
                  <p className="text-xs text-gray-300 mt-1">Record a phrase to get started</p>
                </div>
              )}
            </div>

            {/* Dialect coverage */}
            <div className="bg-white rounded-2xl shadow-sm border border-morocco-sand-dark/20 p-6">
              <h3 className="font-bold text-morocco-dark mb-3">Dialects Needed</h3>
              <div className="space-y-2">
                {['Casawi', 'Rbati', 'Fassi', 'Merrakchi', 'Tanjawi', 'Soussi', 'Oujdi', 'Jebli'].map(d => (
                  <div key={d} className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-morocco-orange rounded-full" />
                    <span className="text-sm text-gray-600">{d}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
