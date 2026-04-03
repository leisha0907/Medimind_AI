import React from 'react';
import { motion } from 'framer-motion';
import { Activity, Users, FileText, Settings, LayoutDashboard, Bell, Sun, Moon } from 'lucide-react';

const navItems = [
  { icon: LayoutDashboard, label: 'Dashboard', active: true },
  { icon: Users, label: 'Patients', active: false },
  { icon: Activity, label: 'Vitals', active: false },
  { icon: FileText, label: 'Reports', active: false },
];

export const Sidebar: React.FC<{ isDark: boolean; toggleTheme: () => void }> = ({ isDark, toggleTheme }) => {
  return (
    <motion.div
      initial={{ x: -100, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className={`fixed left-5 top-5 bottom-5 w-24 rounded-[32px] flex flex-col items-center py-8 z-50 transition-colors duration-500
        ${isDark ? 'glass-panel' : 'glass-panel-light'}
      `}
    >
      <div className="w-12 h-12 rounded-full bg-blue-500/20 text-blue-500 flex items-center justify-center mb-12 shadow-[0_0_15px_rgba(59,130,246,0.5)]">
        <Activity size={24} />
      </div>

      <nav className="flex flex-col gap-8 flex-1">
        {navItems.map((item, index) => (
          <motion.div
            key={index}
            whileHover={{ scale: 1.1, x: 5 }}
            whileTap={{ scale: 0.95 }}
            className="cursor-pointer relative group flex justify-center"
          >
            {item.active && (
              <motion.div
                layoutId="activeIndicator"
                className="absolute inset-0 bg-blue-500/20 rounded-2xl -z-10"
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
              />
            )}
            <div className={`p-3 rounded-2xl transition-colors duration-300
              ${item.active 
                ? 'text-blue-500 shadow-[0_0_15px_rgba(59,130,246,0.3)]' 
                : isDark ? 'text-slate-400 hover:text-white' : 'text-slate-500 hover:text-slate-900'}
            `}>
              <item.icon strokeWidth={2} size={24} />
            </div>
            
            {/* Tooltip */}
            <div className={`absolute left-16 opacity-0 group-hover:opacity-100 transition-opacity px-3 py-1.5 rounded-xl text-sm font-medium whitespace-nowrap pointer-events-none backdrop-blur-xl border
              ${isDark ? 'bg-slate-800/80 text-white border-white/10' : 'bg-white/80 text-slate-900 border-slate-900/10'}
            `}>
              {item.label}
            </div>
          </motion.div>
        ))}
      </nav>

      <div className="mt-auto flex flex-col gap-6">
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={toggleTheme}
          className={`p-3 rounded-full ${isDark ? 'text-amber-400 hover:bg-white/5' : 'text-indigo-500 hover:bg-slate-900/5'}`}
        >
          {isDark ? <Sun size={24} /> : <Moon size={24} />}
        </motion.button>
        <motion.div
          whileHover={{ scale: 1.1 }}
          className={`cursor-pointer p-3 rounded-2xl ${isDark ? 'text-slate-400 hover:text-white' : 'text-slate-500 hover:text-slate-900'}`}
        >
          <Settings size={24} />
        </motion.div>
      </div>
    </motion.div>
  );
};
