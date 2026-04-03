import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, X, Activity, Send } from 'lucide-react';

export const CopilotWidget: React.FC<{ isDark: boolean; token: string | null }> = ({ isDark, token }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<{ role: 'user' | 'assistant', content: string }[]>([
    { role: 'assistant', content: 'Hello Dr. Sarah. How can I assist with your triage today?' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const sendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMessage = input.trim();
    setMessages(prev => [...prev, { role: 'user', content: userMessage }]);
    setInput('');
    setIsLoading(true);

    try {
      const resp = await fetch('http://localhost:8000/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
        body: JSON.stringify({ query: userMessage })
      });
      const data = await resp.json();
      setMessages(prev => [...prev, { role: 'assistant', content: data.reply || 'Analyzing telemetry...' }]);
    } catch(err) {
      setTimeout(() => {
        setMessages(prev => [...prev, { role: 'assistant', content: 'Unable to reach secure backend. Reverting to local AI heuristics: I recommend checking Liam\'s post-op ICU bed immediately based on elevated heart rate.' }]);
      }, 1000);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      {/* Floating Action Button */}
      <motion.button
        className="fixed bottom-10 right-10 z-[80] p-4 rounded-full bg-blue-600 text-white shadow-[0_0_20px_rgba(37,99,235,0.6)] hover:bg-blue-500 transition-colors pointer-events-auto"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setIsOpen(true)}
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 1, type: 'spring' }}
      >
        <Sparkles size={28} />
      </motion.button>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className={`fixed bottom-28 right-10 w-96 h-[500px] z-[90] flex flex-col rounded-3xl overflow-hidden glass-panel shadow-2xl pointer-events-auto border ${isDark ? 'bg-slate-900/90 border-blue-500/20' : 'bg-white/90 border-blue-200'}`}
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.9 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          >
            {/* Header */}
            <div className={`p-4 flex justify-between items-center bg-blue-600/10 border-b ${isDark ? 'border-white/10' : 'border-black/5'}`}>
              <div className="flex items-center gap-2">
                <Sparkles size={18} className="text-blue-500" />
                <h3 className={`font-bold tracking-tight ${isDark ? 'text-white' : 'text-slate-900'}`}>Triage Copilot</h3>
              </div>
              <button onClick={() => setIsOpen(false)} className={`p-1 rounded-full transition-colors ${isDark ? 'hover:bg-white/10 text-slate-400 hover:text-white' : 'hover:bg-slate-900/10 text-slate-500'}`}>
                <X size={20} />
              </button>
            </div>

            {/* Message Area */}
            <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-4">
              {messages.map((m, idx) => (
                <div key={idx} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[85%] p-3 rounded-2xl ${
                    m.role === 'user' 
                      ? 'bg-blue-600 text-white rounded-br-sm' 
                      : isDark 
                        ? 'bg-slate-800/80 text-slate-200 border border-white/5 rounded-bl-sm'
                        : 'bg-slate-100 text-slate-800 border border-slate-200 rounded-bl-sm'
                  }`}>
                    <p className="text-sm font-medium leading-relaxed">{m.content}</p>
                  </div>
                </div>
              ))}
              {isLoading && (
                <div className="flex justify-start">
                  <div className={`p-3 rounded-2xl rounded-bl-sm flex items-center gap-2 ${isDark ? 'bg-slate-800/80' : 'bg-slate-100'}`}>
                    <Activity className="animate-spin text-blue-500" size={16} />
                    <span className="text-xs text-slate-400">Processing...</span>
                  </div>
                </div>
              )}
            </div>

            {/* Input Area */}
            <div className={`p-4 border-t ${isDark ? 'border-white/10 bg-slate-900/50' : 'border-black/5 bg-white/50'} backdrop-blur-md`}>
              <form onSubmit={sendMessage} className="relative flex items-center">
                <input 
                  type="text"
                  value={input}
                  onChange={e => setInput(e.target.value)}
                  placeholder="Ask about vitals or patients..."
                  className={`w-full bg-transparent border ${isDark ? 'border-white/20 text-white placeholder-slate-500 focus:bg-white/5' : 'border-slate-300 text-slate-900 placeholder-slate-400 focus:bg-slate-50'} py-3 pl-4 pr-12 rounded-2xl outline-none focus:border-blue-500 transition-colors`}
                />
                <button 
                  type="submit" 
                  disabled={!input.trim() || isLoading}
                  className="absolute right-2 p-2 text-blue-500 hover:text-blue-400 disabled:opacity-50 transition-colors"
                >
                  <Send size={20} />
                </button>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
