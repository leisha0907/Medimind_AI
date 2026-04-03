import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { VitalOrb } from './VitalOrb';
import { ShieldAlert, ChevronRight, Plus, HeartPulse } from 'lucide-react';
import { BookingModal } from './BookingModal';
import { ECGChart } from './ECGChart';

export const Dashboard: React.FC<{ 
  isDark: boolean; 
  token: string | null;
  isBookingOpen: boolean;
  setIsBookingOpen: (open: boolean) => void;
}> = ({ isDark, token, isBookingOpen, setIsBookingOpen }) => {

  return (
    <div className="flex-1 ml-32 p-8 pt-10 h-full overflow-y-auto overflow-x-hidden">
      <header className="flex justify-between items-end mb-12">
        <motion.div
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 300, damping: 20, delay: 0.1 }}
        >
          <h1 className={`text-5xl font-extrabold tracking-tight mb-2 ${isDark ? 'text-white' : 'text-slate-900'}`}>
            Overview
          </h1>
          <p className={`text-lg font-medium ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
            Welcome back, Dr. Sarah. You have 3 critical patients today.
          </p>
        </motion.div>
        
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 300, damping: 20, delay: 0.2 }}
          className="flex items-center gap-4"
        >
          <button 
            onClick={() => setIsBookingOpen(true)}
            className="flex items-center gap-2 px-6 py-3 rounded-full backdrop-blur-xl bg-blue-500 hover:bg-blue-400 text-white font-bold transition-colors shadow-[0_0_15px_rgba(59,130,246,0.4)]"
          >
            <Plus size={20} />
            New Appointment
          </button>
          <div className={`flex items-center gap-4 px-6 py-3 rounded-full backdrop-blur-xl border ${
            isDark ? 'bg-rose-500/10 border-rose-500/20 text-rose-400' : 'bg-rose-50 border-rose-200 text-rose-600'
          }`}>
            <ShieldAlert size={20} />
            <span className="font-semibold tracking-wide">3 Alerts Priority</span>
          </div>
        </motion.div>
      </header>

      {/* Live ECG Telemetry Panel */}
      <motion.div 
        className="mb-8"
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.3 }}
      >
        <div className="flex items-center gap-2 mb-4">
          <HeartPulse className={isDark ? "text-blue-400" : "text-blue-600"} size={20} />
          <h3 className={`font-bold tracking-wider uppercase text-sm ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>Live Telemetry Feed</h3>
        </div>
        <ECGChart isDark={isDark} />
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main highlight card - Patient Status */}
        <motion.div
          className={`col-span-1 lg:col-span-2 rounded-[32px] p-8 relative overflow-hidden saturate-150 animate-float`}
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 300, damping: 20, delay: 0.3 }}
          style={{ animationDelay: '0s' }}
        >
          <div className={`absolute inset-0 -z-10 ${isDark ? 'glass-panel' : 'glass-panel-light'} rounded-[32px]`}></div>
          
          <div className="flex justify-between items-start mb-10">
            <div>
              <h2 className={`text-2xl font-bold mb-1 tracking-tight ${isDark ? 'text-white' : 'text-slate-900'}`}>
                Liam Henderson
              </h2>
              <p className={`font-medium ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                ICU - Bed 4 (Post-Op)
              </p>
            </div>
            <div className={`px-4 py-2 rounded-2xl font-bold text-sm tracking-widest uppercase shadow-[0_0_20px_rgba(244,63,94,0.3)]
              ${isDark ? 'bg-rose-500/20 text-rose-400 border border-rose-500/30' : 'bg-rose-100 text-rose-600 border border-rose-200'}`}
            >
              Critical
            </div>
          </div>

          <div className="flex justify-around item-center py-6">
            <VitalOrb value={128} label="Heart Rate" status="critical" unit="bpm" isDark={isDark} />
            <VitalOrb value={88} label="Blood Oxygen" status="warning" unit="SpO2" isDark={isDark} />
            <VitalOrb value={140} label="Systolic BP" status="warning" unit="mmHg" isDark={isDark} />
          </div>
        </motion.div>

        {/* Secondary Info Card */}
        <motion.div
          className={`col-span-1 rounded-[32px] p-8 relative animate-float`}
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 300, damping: 20, delay: 0.4 }}
          style={{ animationDelay: '1.5s' }}
        >
          <div className={`absolute inset-0 -z-10 ${isDark ? 'glass-panel' : 'glass-panel-light'} rounded-[32px]`}></div>
          
          <h3 className={`text-xl font-bold mb-6 tracking-tight ${isDark ? 'text-white' : 'text-slate-900'}`}>
            Upcoming Rounds
          </h3>
          
          <div className="flex flex-col gap-4">
            <PatientRow name="Emma Wong" details="Cardiac - Room 204" time="10:00 AM" status="normal" isDark={isDark} />
            <PatientRow name="Marcus Johnson" details="Neuro - Room 301" time="10:30 AM" status="warning" isDark={isDark} />
            <PatientRow name="Sophia Davis" details="Ortho - Room 102" time="11:15 AM" status="normal" isDark={isDark} />
          </div>
          
          <button className={`mt-8 w-full py-4 rounded-2xl font-bold tracking-wide transition flex items-center justify-center gap-2 group
            ${isDark ? 'bg-white/5 hover:bg-white/10 text-white' : 'bg-slate-900/5 hover:bg-slate-900/10 text-slate-900'}`}
          >
            View All Schedule
            <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </button>
        </motion.div>
      </div>

      <BookingModal 
        isOpen={isBookingOpen} 
        onClose={() => setIsBookingOpen(false)} 
        token={token || ''}
      />
    </div>
  );
};

const PatientRow: React.FC<{ name: string; details: string; time: string; status: 'normal' | 'warning' | 'critical'; isDark: boolean }> = ({ name, details, time, status, isDark }) => {
  const getStatusDot = () => {
    switch (status) {
      case 'critical': return 'bg-rose-500 shadow-[0_0_10px_rgba(244,63,94,0.8)]';
      case 'warning': return 'bg-amber-500 shadow-[0_0_10px_rgba(245,158,11,0.8)]';
      case 'normal': return 'bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.8)]';
    }
  };

  return (
    <div className={`flex items-center gap-4 p-4 rounded-[20px] transition-colors hover:bg-white/5 cursor-pointer
      ${isDark ? 'bg-white/5 border border-white/5' : 'bg-slate-900/5 border border-slate-900/5'}
    `}>
      <div className={`w-3 h-3 rounded-full ${getStatusDot()}`} />
      <div className="flex-1">
        <h4 className={`font-bold tracking-tight ${isDark ? 'text-white' : 'text-slate-900'}`}>{name}</h4>
        <p className={`text-sm font-medium ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>{details}</p>
      </div>
      <div className={`font-bold text-sm tracking-wider ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>{time}</div>
    </div>
  );
};
