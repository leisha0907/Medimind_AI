import React, { useState, useEffect } from 'react';
import { LineChart, Line, ResponsiveContainer, YAxis } from 'recharts';
import { motion } from 'framer-motion';

export const ECGChart: React.FC<{ isDark: boolean; color?: string }> = ({ isDark, color = "#3b82f6" }) => {
  const [data, setData] = useState<{ uv: number }[]>([]);

  useEffect(() => {
    // Generate initial flatline with some noise
    const initial = Array(50).fill(0).map(() => ({ uv: Math.random() * 10 }));
    setData(initial);

    const interval = setInterval(() => {
      setData((prev) => {
        const newData = [...prev.slice(1)];
        // Simulate a heartbeat peak occasionally
        const isBeat = Math.random() > 0.8;
        if (isBeat) {
          newData.push({ uv: 80 + Math.random() * 20 }); // R peak
          setTimeout(() => {
            setData(current => [...current.slice(1), { uv: -20 }]); // S dip
          }, 100);
        } else {
          newData.push({ uv: Math.random() * 15 }); // Baseline noise
        }
        return newData;
      });
    }, 100);

    return () => clearInterval(interval);
  }, []);

  return (
    <motion.div 
      className={`h-24 w-full rounded-2xl overflow-hidden glass-panel ${isDark ? 'bg-slate-900/30 border-blue-500/20' : 'bg-white/50 border-blue-200'}`}
      initial={{ opacity: 0, height: 0 }}
      animate={{ opacity: 1, height: 96 }}
      transition={{ delay: 0.2 }}
    >
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data}>
          <YAxis domain={[-40, 120]} hide />
          <Line 
            type="monotone" 
            dataKey="uv" 
            stroke={color} 
            strokeWidth={2}
            dot={false}
            isAnimationActive={false} // Disable recharts animation for real-time feel
            style={{ filter: `drop-shadow(0 0 8px ${color})` }}
          />
        </LineChart>
      </ResponsiveContainer>
    </motion.div>
  );
};
