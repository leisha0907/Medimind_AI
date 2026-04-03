import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, User, Moon, Sun, Calendar } from 'lucide-react';

export const Omnibar: React.FC<{
  isDark: boolean;
  toggleTheme: () => void;
  openBooking: () => void;
}> = ({ isDark, toggleTheme, openBooking }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState('');

  // Handle Cmd+K / Ctrl+K
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setIsOpen((prev) => !prev);
      }
      if (e.key === 'Escape') {
        setIsOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const actions = [
    { id: 'theme', icon: isDark ? Sun : Moon, label: `Toggle ${isDark ? 'Light' : 'Dark'} Mode`, action: toggleTheme },
    { id: 'book', icon: Calendar, label: 'Book New Appointment', action: openBooking },
    { id: 'search-p1', icon: User, label: 'Liam Henderson (ICU)', action: () => alert('Navigating to Liam Henderson...') },
    { id: 'search-p2', icon: User, label: 'Emma Wong (Cardiac)', action: () => alert('Navigating to Emma Wong...') },
  ];

  const filteredActions = actions.filter(a => a.label.toLowerCase().includes(query.toLowerCase()));

  const handleSelect = (actionFn: () => void) => {
    actionFn();
    setIsOpen(false);
    setQuery('');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[150] flex items-start justify-center pt-32">
          {/* Backdrop */}
          <motion.div 
            className="absolute inset-0 bg-black/60 backdrop-blur-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsOpen(false)}
          />
          
          <motion.div 
            className={`relative w-full max-w-xl mx-4 rounded-3xl overflow-hidden glass-panel shadow-2xl ${isDark ? 'bg-slate-900/80' : 'bg-white/80'}`}
            initial={{ opacity: 0, scale: 0.95, y: -20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -20 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          >
            <div className="flex items-center px-6 py-4 border-b border-white/10">
              <Search className="text-blue-400 mr-4" size={24} />
              <input 
                type="text" 
                value={query}
                onChange={e => setQuery(e.target.value)}
                placeholder="Search commands, patients, or actions..."
                className={`w-full bg-transparent border-none outline-none text-lg ${isDark ? 'text-white placeholder-slate-500' : 'text-slate-900 placeholder-slate-400'}`}
                autoFocus
              />
              <div className={`px-2 py-1 rounded text-xs ml-4 ${isDark ? 'bg-white/10 text-slate-400' : 'bg-slate-200 text-slate-500'}`}>
                ESC
              </div>
            </div>

            <div className="max-h-[300px] overflow-y-auto py-2">
              {filteredActions.length === 0 ? (
                <div className="px-6 py-8 text-center text-slate-500">No results found for "{query}"</div>
              ) : (
                filteredActions.map((action, i) => (
                  <button
                    key={action.id}
                    onClick={() => handleSelect(action.action)}
                    className={`w-full flex items-center px-6 py-4 transition-colors ${
                      isDark 
                        ? 'hover:bg-white/10 text-slate-300 hover:text-white' 
                        : 'hover:bg-slate-900/10 text-slate-700 hover:text-black'
                    }`}
                  >
                    <action.icon className="mr-4" size={18} />
                    <span className="font-semibold">{action.label}</span>
                  </button>
                ))
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
