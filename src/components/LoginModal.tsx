import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Shield, Fingerprint, Activity } from 'lucide-react';

interface LoginModalProps {
  onLogin: (token: string) => void;
}

export const LoginModal: React.FC<LoginModalProps> = ({ onLogin }) => {
  const [email, setEmail] = useState('dr.sarah@antigravity.health');
  const [password, setPassword] = useState('antigravity');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    
    try {
      const resp = await fetch('http://localhost:8000/token', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });
      
      const data = await resp.json();
      if (resp.ok) {
        onLogin(data.access_token);
      } else {
        setError(data.detail || 'Login Failed');
      }
    } catch (err) {
      console.warn('Backend unavailable, using mock auth for demo purposes.');
      onLogin('mock-demo-token');
    } finally {
      setLoading(false);
    }
  };

  return (
    <AnimatePresence>
      <motion.div 
        className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-md"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      >
        <motion.div
          className="relative w-full max-w-md p-8 rounded-[40px] glass-panel bg-slate-900/60 overflow-hidden"
          initial={{ y: 100, scale: 0.9, opacity: 0 }}
          animate={{ y: 0, scale: 1, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 300, damping: 25 }}
        >
          {/* Decorative mesh inside modal */}
          <div className="absolute inset-0 bg-mesh-dark opacity-30 -z-10 animate-mesh" />

          <div className="flex justify-center mb-8">
            <div className="w-16 h-16 rounded-3xl bg-blue-500/20 text-blue-500 border border-blue-500/30 flex items-center justify-center shadow-[0_0_30px_rgba(59,130,246,0.3)]">
              <Activity size={32} />
            </div>
          </div>

          <h2 className="text-3xl font-extrabold text-center text-white mb-2 tracking-tight">Antigravity HUD</h2>
          <p className="text-center text-slate-400 mb-8 font-medium">Verify your identity to proceed</p>

          <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            <div>
              <div className="relative">
                <Shield className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
                <input 
                  type="email"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-4 text-white placeholder-slate-500 focus:outline-none focus:border-blue-500/50 focus:bg-white/10 transition-colors"
                  placeholder="Official Email"
                  required
                />
              </div>
            </div>
            
            <div>
              <div className="relative">
                <Fingerprint className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
                <input 
                  type="password"
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-4 text-white placeholder-slate-500 focus:outline-none focus:border-blue-500/50 focus:bg-white/10 transition-colors"
                  placeholder="Security Key"
                  required
                />
              </div>
            </div>

            {error && <p className="text-rose-400 text-sm font-semibold text-center">{error}</p>}

            <button 
              data-testid="login-submit"
              type="submit"
              disabled={loading}
              className="mt-4 w-full bg-blue-500 hover:bg-blue-400 text-white font-bold text-lg py-4 rounded-2xl shadow-[0_0_20px_rgba(59,130,246,0.5)] transition-all hover:shadow-[0_0_30px_rgba(59,130,246,0.8)] focus:scale-95 flex items-center justify-center disabled:opacity-50"
            >
              {loading ? <Activity className="animate-spin" size={24} /> : 'Authenticate'}
            </button>
          </form>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};
