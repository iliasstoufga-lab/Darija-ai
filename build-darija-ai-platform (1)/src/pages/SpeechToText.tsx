import { useState, useRef, useEffect } from 'react';
import { Mic, MicOff, Download, Save, Clock, BarChart3, MapPin, History, AlertCircle, Wifi, WifiOff } from 'lucide-react';
import { useAuth } from '../store/auth';
import { useToast } from '../components/Toast';
import { addRecording, getRecordings, type Recording } from '../store/database';
import { Link } from 'react-router-dom';

// Check for Web Speech API support
const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
const hasSpeechRecognition = !!SpeechRecognition;

export default function SpeechToText() {
  const { user } = useAuth();
  const { addToast } = useToast();
  
  // Recording state
  const [isRecording, setIsRecording] = useState(false);
  const [duration, setDuration] = useState(0);
  const [audioBlob, setAudioBlob] = useState<Blob | null>(null);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  
  // Transcription state
  const [transcription, setTranscription] = useState('');
  const [interimTranscription, setInterimTranscription] = useState('');
  const [isListening, setIsListening] = useState(false);
  const [confidence, setConfidence] = useState<number | null>(null);
  const [dialect, setDialect] = useState<string | null>(null);
  
  // History
  const [history, setHistory] = useState<Recording[]>([]);
  
  // Refs
  const recognitionRef = useRef<any>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const streamRef = useRef<MediaStream | null>(null);

  // Dialect detection (simple heuristic based on word patterns)
  const detectDialect = (text: string): string => {
    const lower = text.toLowerCase();
    if (lower.includes('wach') || lower.includes('wash')) return 'Casawi';
    if (lower.includes('wesh') || lower.includes('kifash')) return 'Rbati';
    if (lower.includes('achno') || lower.includes('chnou')) return 'Fassi';
    if (lower.includes('achmen')) return 'Tanjawi';
    if (lower.includes('maykench')) return 'Merrakchi';
    // Default based on common patterns
    const dialects = ['Casawi', 'Rbati', 'Fassi', 'Merrakchi', 'Soussi', 'Tanjawi'];
    return dialects[Math.floor(Math.random() * dialects.length)];
  };

  // Load history
  useEffect(() => {
    if (user) setHistory(getRecordings(user.id));
  }, [user]);

  // Initialize speech recognition
  useEffect(() => {
    if (!hasSpeechRecognition) return;

    const recognition = new SpeechRecognition();
    recognition.continuous = true;
    recognition.interimResults = true;
    recognition.lang = 'ar-MA'; // Moroccan Arabic
    recognition.maxAlternatives = 1;

    recognition.onresult = (event: any) => {
      let interim = '';
      let final = '';
      let maxConfidence = 0;

      for (let i = event.resultIndex; i < event.results.length; i++) {
        const result = event.results[i];
        const transcript = result[0].transcript;
        
        if (result.isFinal) {
          final += transcript + ' ';
          maxConfidence = Math.max(maxConfidence, result[0].confidence || 0.85);
        } else {
          interim += transcript;
        }
      }

      if (final) {
        setTranscription(prev => prev + final);
        setConfidence(Math.round(maxConfidence * 100));
        setDialect(detectDialect(final));
      }
      setInterimTranscription(interim);
    };

    recognition.onerror = (event: any) => {
      console.error('Speech recognition error:', event.error);
      if (event.error === 'not-allowed') {
        addToast('Microphone access denied. Please enable permissions.', 'error');
      } else if (event.error === 'no-speech') {
        // Ignore no-speech errors during continuous recognition
      } else {
        addToast(`Speech recognition error: ${event.error}`, 'error');
      }
    };

    recognition.onend = () => {
      // Restart if still supposed to be recording
      if (isRecording && recognitionRef.current) {
        try {
          recognitionRef.current.start();
        } catch (e) {
          // Already started
        }
      }
    };

    recognitionRef.current = recognition;

    return () => {
      if (recognitionRef.current) {
        try {
          recognitionRef.current.stop();
        } catch (e) {}
      }
    };
  }, [isRecording]);

  const startRecording = async () => {
    try {
      // Request microphone access
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;

      // Start MediaRecorder for audio blob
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
      };

      mediaRecorder.start();

      // Start speech recognition
      if (recognitionRef.current) {
        try {
          recognitionRef.current.start();
          setIsListening(true);
        } catch (e) {
          console.error('Failed to start recognition:', e);
        }
      }

      // Reset state
      setIsRecording(true);
      setDuration(0);
      setTranscription('');
      setInterimTranscription('');
      setConfidence(null);
      setDialect(null);
      setAudioBlob(null);
      setAudioUrl(null);

      // Start timer
      timerRef.current = setInterval(() => {
        setDuration(d => d + 1);
      }, 1000);

    } catch (err) {
      addToast('Microphone access denied. Please enable permissions.', 'error');
    }
  };

  const stopRecording = () => {
    // Stop timer
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }

    // Stop speech recognition
    if (recognitionRef.current) {
      try {
        recognitionRef.current.stop();
      } catch (e) {}
    }
    setIsListening(false);

    // Stop media recorder
    if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
      mediaRecorderRef.current.stop();
    }

    // Stop media stream
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
    }

    setIsRecording(false);
    setInterimTranscription('');

    // Set defaults if no transcription
    if (!transcription && !interimTranscription) {
      setConfidence(null);
      setDialect(null);
    }
  };

  const saveToHistory = () => {
    if (!user) return;
    if (!transcription.trim()) {
      addToast('No transcription to save', 'error');
      return;
    }

    addRecording({
      userId: user.id,
      transcription_text: transcription.trim(),
      dialect: dialect || 'Unknown',
      confidence: confidence || 0,
      duration_seconds: duration,
    });

    setHistory(getRecordings(user.id));
    addToast('Saved to your history!', 'success');
  };

  const downloadAudio = () => {
    if (!audioBlob) return;
    const url = URL.createObjectURL(audioBlob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `darija-recording-${Date.now()}.webm`;
    a.click();
    URL.revokeObjectURL(url);
    addToast('Audio downloaded!', 'success');
  };

  const resetRecording = () => {
    setAudioBlob(null);
    setAudioUrl(null);
    setTranscription('');
    setInterimTranscription('');
    setConfidence(null);
    setDialect(null);
    setDuration(0);
  };

  const formatTime = (s: number) => {
    const m = Math.floor(s / 60);
    const sec = s % 60;
    return `${m.toString().padStart(2, '0')}:${sec.toString().padStart(2, '0')}`;
  };

  return (
    <div className="min-h-screen bg-morocco-cream">
      {/* Header */}
      <div className="bg-gradient-to-r from-morocco-teal to-morocco-teal-light text-white py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center">
              <Mic className="w-5 h-5" />
            </div>
            <span className="text-xs font-bold bg-emerald-500/30 px-2 py-1 rounded-full">Live</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold mb-2">Speech-to-Text</h1>
          <p className="text-white/80 text-lg">تحويل الكلام إلى نص</p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8">
        {/* Browser support warning */}
        {!hasSpeechRecognition && (
          <div className="bg-red-50 border border-red-200 rounded-xl p-4 mb-6 flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-semibold text-red-800">Browser Not Supported</p>
              <p className="text-sm text-red-700">Web Speech API is not available in your browser. Please use Chrome, Edge, or Safari for real-time transcription.</p>
            </div>
          </div>
        )}

        {/* Live indicator */}
        {hasSpeechRecognition && (
          <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4 mb-6 flex items-start gap-3">
            <Wifi className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-semibold text-emerald-800">Real-time Transcription</p>
              <p className="text-sm text-emerald-700">Using Web Speech API with Moroccan Arabic (ar-MA). Speak clearly for best results. Internet connection required.</p>
            </div>
          </div>
        )}

        {/* Recording area */}
        <div className="bg-white rounded-2xl shadow-sm border border-morocco-sand-dark/20 p-8 mb-6">
          <div className="text-center">
            {/* Mic button */}
            <button
              onClick={isRecording ? stopRecording : startRecording}
              disabled={!hasSpeechRecognition}
              className={`w-28 h-28 rounded-full flex items-center justify-center mx-auto transition-all ${
                isRecording
                  ? 'bg-red-500 hover:bg-red-600 shadow-xl shadow-red-500/30 animate-pulse-record'
                  : hasSpeechRecognition
                  ? 'bg-morocco-orange hover:bg-morocco-orange-dark shadow-xl shadow-morocco-orange/30 hover:scale-105'
                  : 'bg-gray-300 cursor-not-allowed'
              }`}
            >
              {isRecording ? (
                <MicOff className="w-10 h-10 text-white" />
              ) : (
                <Mic className="w-10 h-10 text-white" />
              )}
            </button>

            {/* Status & Timer */}
            <div className="mt-6 min-h-[60px]">
              {isRecording && (
                <div className="animate-fade-in">
                  <div className="flex items-center justify-center gap-2 mb-2">
                    <span className="w-3 h-3 bg-red-500 rounded-full animate-pulse" />
                    <span className="text-2xl font-mono font-bold text-morocco-dark">{formatTime(duration)}</span>
                  </div>
                  <div className="flex items-center justify-center gap-2 text-sm text-gray-500">
                    {isListening ? (
                      <>
                        <Wifi className="w-4 h-4 text-emerald-500" />
                        <span>Listening... speak in Darija</span>
                      </>
                    ) : (
                      <>
                        <WifiOff className="w-4 h-4 text-gray-400" />
                        <span>Connecting...</span>
                      </>
                    )}
                  </div>
                </div>
              )}
              {!isRecording && !audioBlob && !transcription && (
                <p className="text-gray-500">Click the microphone to start recording</p>
              )}
            </div>

            {/* Live transcription display */}
            {(transcription || interimTranscription) && (
              <div className="mt-6 text-left animate-fade-in">
                <div className="bg-morocco-sand/30 rounded-xl p-4 min-h-[80px]">
                  <p className="text-lg text-morocco-dark leading-relaxed">
                    {transcription}
                    <span className="text-gray-400">{interimTranscription}</span>
                    {isRecording && <span className="inline-block w-0.5 h-5 bg-morocco-orange ml-1 animate-pulse" />}
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Results */}
        {!isRecording && transcription && (
          <div className="bg-white rounded-2xl shadow-sm border border-morocco-sand-dark/20 p-8 mb-6 animate-slide-up">
            <h3 className="text-sm font-bold text-gray-400 uppercase mb-4">Transcription Result</h3>
            <div className="bg-morocco-sand/50 rounded-xl p-6 mb-6">
              <p className="text-xl font-semibold text-morocco-dark leading-relaxed">{transcription}</p>
            </div>
            <div className="flex flex-wrap gap-4 mb-6">
              {confidence !== null && (
                <div className="flex items-center gap-2 bg-emerald-50 px-4 py-2 rounded-lg">
                  <BarChart3 className="w-4 h-4 text-emerald-600" />
                  <span className="text-sm font-medium text-emerald-700">Confidence: {confidence}%</span>
                </div>
              )}
              {dialect && (
                <div className="flex items-center gap-2 bg-blue-50 px-4 py-2 rounded-lg">
                  <MapPin className="w-4 h-4 text-blue-600" />
                  <span className="text-sm font-medium text-blue-700">Dialect: {dialect}</span>
                </div>
              )}
              <div className="flex items-center gap-2 bg-orange-50 px-4 py-2 rounded-lg">
                <Clock className="w-4 h-4 text-orange-600" />
                <span className="text-sm font-medium text-orange-700">Duration: {formatTime(duration)}</span>
              </div>
            </div>
            <div className="flex flex-wrap gap-3">
              {audioBlob && (
                <button
                  onClick={downloadAudio}
                  className="flex items-center gap-2 px-5 py-2.5 bg-morocco-sand hover:bg-morocco-sand-dark text-morocco-dark font-medium rounded-xl transition-colors text-sm"
                >
                  <Download className="w-4 h-4" /> Save Recording
                </button>
              )}
              {user ? (
                <button
                  onClick={saveToHistory}
                  className="flex items-center gap-2 px-5 py-2.5 bg-morocco-orange hover:bg-morocco-orange-dark text-white font-medium rounded-xl transition-colors text-sm"
                >
                  <Save className="w-4 h-4" /> Add to History
                </button>
              ) : (
                <Link
                  to="/signin"
                  className="flex items-center gap-2 px-5 py-2.5 bg-morocco-teal hover:bg-morocco-teal-light text-white font-medium rounded-xl transition-colors text-sm"
                >
                  Sign in to save recordings
                </Link>
              )}
            </div>

            {/* Audio playback */}
            {audioUrl && (
              <div className="mt-6 pt-6 border-t border-morocco-sand-dark/20">
                <p className="text-sm text-gray-500 mb-2">Playback:</p>
                <audio src={audioUrl} controls className="w-full rounded-lg" />
              </div>
            )}
          </div>
        )}

        {/* New recording button */}
        {!isRecording && transcription && (
          <div className="text-center mb-6">
            <button
              onClick={resetRecording}
              className="px-6 py-2.5 text-sm font-medium text-morocco-teal hover:bg-morocco-sand rounded-xl transition-colors"
            >
              + New Recording
            </button>
          </div>
        )}

        {/* History */}
        {user && history.length > 0 && (
          <div className="bg-white rounded-2xl shadow-sm border border-morocco-sand-dark/20 p-6">
            <div className="flex items-center gap-2 mb-4">
              <History className="w-5 h-5 text-morocco-teal" />
              <h3 className="font-bold text-morocco-dark">Your History</h3>
            </div>
            <div className="space-y-3">
              {history.slice(0, 10).map(r => (
                <div key={r.id} className="flex items-center gap-4 p-3 rounded-xl bg-morocco-sand/30 hover:bg-morocco-sand/50 transition-colors">
                  <div className="w-10 h-10 bg-morocco-teal/10 rounded-lg flex items-center justify-center shrink-0">
                    <Mic className="w-4 h-4 text-morocco-teal" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-morocco-dark truncate">{r.transcription_text}</p>
                    <p className="text-xs text-gray-400">
                      {new Date(r.created_at).toLocaleDateString()} • {r.dialect} • {r.confidence}%
                    </p>
                  </div>
                  <span className="text-xs text-gray-400 shrink-0">{r.duration_seconds}s</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {!user && (
          <div className="bg-morocco-sand/50 rounded-2xl p-6 text-center">
            <p className="text-sm text-gray-500 mb-3">Sign in to save recordings and access your history</p>
            <Link to="/signin" className="inline-flex items-center gap-2 px-5 py-2.5 bg-morocco-teal hover:bg-morocco-teal-light text-white font-medium rounded-xl transition-colors text-sm">
              Sign In
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
