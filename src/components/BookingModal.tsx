import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, User, Clock, X, Activity } from 'lucide-react';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  token: string;
}

export const BookingModal: React.FC<BookingModalProps> = ({ isOpen, onClose, token }) => {
  const [patientId, setPatientId] = useState('');
  const [details, setDetails] = useState('');
  const [time, setTime] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      // In a real app patientId would be a lookup select, for demo we just pass the text
      await fetch('http://localhost:8000/appointments', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ patientId: patientId || "unknown", details, time })
      });
      onClose();
    } catch(err) {
      console.warn('Backend unavailable, using mock submission for demo purposes.', err);
      onClose();
    } finally {
      setLoading(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div 
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/40 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            className="relative w-full max-w-lg p-8 rounded-[40px] glass-panel bg-slate-900/80 overflow-hidden"
            initial={{ y: 50, scale: 0.95, opacity: 0 }}
            animate={{ y: 0, scale: 1, opacity: 1 }}
            exit={{ y: 50, scale: 0.95, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 300, damping: 25 }}
          >
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-2xl font-extrabold text-white tracking-tight flex items-center gap-3">
                <Calendar className="text-blue-500" />
                Schedule Appointment
              </h2>
              <button onClick={onClose} className="p-2 rounded-full hover:bg-white/10 text-slate-400 hover:text-white transition-colors">
                <X size={24} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="flex flex-col gap-6">
              <div>
                <label className="block text-sm font-semibold text-slate-400 mb-2 pl-2">Patient ID or Name</label>
                <div className="relative">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={20} />
                  <input 
                    type="text"
                    value={patientId}
                    onChange={e => setPatientId(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 rounded-2xl py-3 pl-12 pr-4 text-white placeholder-slate-600 focus:outline-none focus:border-blue-500/50 focus:bg-white/10 transition-colors"
                    placeholder="e.g. Emma Wong"
                    required
                  />
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-semibold text-slate-400 mb-2 pl-2">Appointment Time</label>
                <div className="relative">
                  <Clock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={20} />
                  <input 
                    type="datetime-local"
                    value={time}
                    onChange={e => setTime(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 rounded-2xl py-3 pl-12 pr-4 text-white placeholder-slate-600 focus:outline-none focus:border-blue-500/50 focus:bg-white/10 transition-colors calendar-picker-dark"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-400 mb-2 pl-2">Medical Notes</label>
                <textarea 
                  value={details}
                  onChange={e => setDetails(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-2xl py-3 px-4 text-white placeholder-slate-600 focus:outline-none focus:border-blue-500/50 focus:bg-white/10 transition-colors min-h-[100px]"
                  placeholder="Reason for visit..."
                  required
                />
              </div>

              <button 
                type="submit"
                disabled={loading}
                className="mt-2 w-full bg-blue-500/20 text-blue-400 hover:bg-blue-500 hover:text-white border border-blue-500/50 font-bold text-lg py-4 rounded-2xl transition-all disabled:opacity-50 flex items-center justify-center"
              >
                {loading ? <Activity className="animate-spin" size={24} /> : 'Confirm Booking'}
              </button>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
