import React from 'react';
import { motion } from 'framer-motion';

type VitalOrbProps = {
  value: number;
  label: string;
  status: 'normal' | 'warning' | 'critical';
  unit: string;
};

const getStatusColors = (status: VitalOrbProps['status']) => {
  switch (status) {
    case 'critical':
      return {
        bg: 'bg-rose-500/20',
        border: 'border-rose-500/50',
        glow: 'shadow-[0_0_30px_rgba(244,63,94,0.6)]',
        text: 'text-rose-500',
        textLight: 'text-rose-600',
      };
    case 'warning':
      return {
        bg: 'bg-amber-500/20',
        border: 'border-amber-500/50',
        glow: 'shadow-[0_0_20px_rgba(245,158,11,0.4)]',
        text: 'text-amber-500',
        textLight: 'text-amber-600',
      };
    case 'normal':
    default:
      return {
        bg: 'bg-emerald-500/20',
        border: 'border-emerald-500/50',
        glow: 'shadow-[0_0_15px_rgba(16,185,129,0.2)]',
        text: 'text-emerald-400',
        textLight: 'text-emerald-600',
      };
  }
};

export const VitalOrb: React.FC<VitalOrbProps & { isDark: boolean }> = ({ value, label, status, unit, isDark }) => {
  const colors = getStatusColors(status);

  return (
    <div className="flex flex-col items-center justify-center gap-3">
      <motion.div
        className={`relative flex items-center justify-center w-28 h-28 rounded-full ${colors.bg} ${colors.border} border-2 backdrop-blur-md`}
        animate={{
          boxShadow: [
            colors.glow.replace('shadow-[', '').replace(']', ''), 
            '0 0 10px rgba(0,0,0,0)', 
            colors.glow.replace('shadow-[', '').replace(']', '')
          ]
        }}
        transition={{
          duration: status === 'critical' ? 1.5 : status === 'warning' ? 2 : 3,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      >
        <div className="flex flex-col items-center">
          <span className={`text-2xl font-bold tracking-tight ${isDark ? 'text-white' : 'text-slate-900'}`}>
            {value}
          </span>
          <span className={`text-xs font-semibold ${isDark ? colors.text : colors.textLight}`}>
            {unit}
          </span>
        </div>
      </motion.div>
      <span className={`text-sm font-medium ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
        {label}
      </span>
    </div>
  );
};
