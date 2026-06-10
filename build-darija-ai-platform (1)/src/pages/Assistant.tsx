import { useState, useRef, useEffect } from 'react';
import { MessageSquare, Send, Trash2, AlertCircle, Bot, User } from 'lucide-react';
import { useAuth } from '../store/auth';
import { addAssistantMessage } from '../store/database';
import { getAssistantResponse, getWelcomeMessage } from '../data/assistant';

interface ChatMessage {
  id: string;
  role: 'user' | 'bot';
  text: string;
  timestamp: string;
}

export default function Assistant() {
  const { user } = useAuth();
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: '0',
      role: 'bot',
      text: getWelcomeMessage(),
      timestamp: new Date().toISOString(),
    },
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const sendMessage = async () => {
    const text = input.trim();
    if (!text) return;

    const userMsg: ChatMessage = {
      id: crypto.randomUUID(),
      role: 'user',
      text,
      timestamp: new Date().toISOString(),
    };

    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    // Simulate typing delay
    await new Promise(r => setTimeout(r, 800 + Math.random() * 1200));

    const response = getAssistantResponse(text);

    const botMsg: ChatMessage = {
      id: crypto.randomUUID(),
      role: 'bot',
      text: response,
      timestamp: new Date().toISOString(),
    };

    setMessages(prev => [...prev, botMsg]);
    setIsTyping(false);

    // Save to database if logged in
    if (user) {
      addAssistantMessage({
        userId: user.id,
        user_message: text,
        bot_response: response,
      });
    }

    inputRef.current?.focus();
  };

  const clearChat = () => {
    setMessages([
      {
        id: crypto.randomUUID(),
        role: 'bot',
        text: 'Salam! 👋 Chat cleared. ' + getWelcomeMessage().split('\n')[0].replace(/^.*?!/, ''),
        timestamp: new Date().toISOString(),
      },
    ]);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  const quickMessages = ['Salam!', 'Gol liya nkta', 'Chno smitk?', 'Hder 3la lmghrib', 'Kifash l jaw?', 'Football'];

  return (
    <div className="min-h-screen bg-morocco-cream flex flex-col">
      {/* Header */}
      <div className="bg-gradient-to-r from-morocco-teal to-morocco-teal-light text-white py-8">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center">
                  <MessageSquare className="w-5 h-5" />
                </div>
                <span className="text-xs font-bold bg-emerald-500/30 px-2 py-1 rounded-full">Live</span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-extrabold">AI Assistant</h1>
              <p className="text-white/80">المساعد الذكي</p>
            </div>
            <button
              onClick={clearChat}
              className="flex items-center gap-2 px-4 py-2 bg-white/10 hover:bg-white/20 rounded-xl text-sm font-medium transition-colors"
            >
              <Trash2 className="w-4 h-4" /> Clear
            </button>
          </div>
        </div>
      </div>

      {/* Demo notice */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 w-full">
        <div className="bg-amber-50 border border-amber-200 rounded-xl p-3 mt-4 flex items-start gap-2">
          <AlertCircle className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
          <p className="text-xs text-amber-700">Demo assistant using rule-based responses. Try keywords like: salam, joke/nkta, morocco/lmghrib, darija, food/makla, cities (casa, fes, marrakech)... Full AI model coming soon.</p>
        </div>
      </div>

      {/* Chat area */}
      <div className="flex-1 max-w-4xl mx-auto px-4 sm:px-6 w-full py-4">
        <div className="bg-white rounded-2xl shadow-sm border border-morocco-sand-dark/20 flex flex-col" style={{ height: 'calc(100vh - 340px)', minHeight: '400px' }}>
          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.map(msg => (
              <div key={msg.id} className={`flex items-start gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : ''} animate-fade-in`}>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${
                  msg.role === 'user' ? 'bg-morocco-orange' : 'bg-morocco-teal'
                }`}>
                  {msg.role === 'user' ? (
                    <User className="w-4 h-4 text-white" />
                  ) : (
                    <Bot className="w-4 h-4 text-white" />
                  )}
                </div>
                <div className={`max-w-[80%] rounded-2xl px-4 py-3 ${
                  msg.role === 'user'
                    ? 'bg-morocco-orange text-white rounded-br-md'
                    : 'bg-morocco-sand/50 text-morocco-dark rounded-bl-md'
                }`}>
                  <p className="text-sm whitespace-pre-line leading-relaxed">{msg.text}</p>
                  <p className={`text-[10px] mt-1 ${msg.role === 'user' ? 'text-white/60' : 'text-gray-400'}`}>
                    {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </p>
                </div>
              </div>
            ))}

            {isTyping && (
              <div className="flex items-start gap-3 animate-fade-in">
                <div className="w-8 h-8 rounded-full bg-morocco-teal flex items-center justify-center">
                  <Bot className="w-4 h-4 text-white" />
                </div>
                <div className="bg-morocco-sand/50 rounded-2xl rounded-bl-md px-4 py-3">
                  <div className="flex gap-1">
                    <span className="w-2 h-2 bg-morocco-teal/50 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                    <span className="w-2 h-2 bg-morocco-teal/50 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                    <span className="w-2 h-2 bg-morocco-teal/50 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                  </div>
                </div>
              </div>
            )}

            <div ref={chatEndRef} />
          </div>

          {/* Quick messages */}
          {messages.length <= 2 && (
            <div className="px-4 pb-2 flex flex-wrap gap-2">
              {quickMessages.map(q => (
                <button
                  key={q}
                  onClick={() => { setInput(q); }}
                  className="px-3 py-1.5 bg-morocco-sand/50 hover:bg-morocco-sand border border-morocco-sand-dark/20 rounded-full text-xs font-medium text-morocco-dark transition-colors"
                >
                  {q}
                </button>
              ))}
            </div>
          )}

          {/* Input */}
          <div className="p-4 border-t border-morocco-sand-dark/20">
            <div className="flex items-center gap-2">
              <input
                ref={inputRef}
                value={input}
                onChange={e => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Type your message in Darija, Arabic, or English..."
                className="flex-1 px-4 py-3 rounded-xl border border-morocco-sand-dark/30 focus:border-morocco-orange focus:ring-2 focus:ring-morocco-orange/20 outline-none text-sm"
              />
              <button
                onClick={sendMessage}
                disabled={!input.trim() || isTyping}
                className="w-12 h-12 bg-morocco-orange hover:bg-morocco-orange-dark disabled:bg-gray-300 text-white rounded-xl flex items-center justify-center transition-colors shrink-0"
              >
                <Send className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
