import React, { useState, MouseEvent, useEffect } from 'react';
import { motion, useMotionValue, useTransform, useSpring } from 'framer-motion';
import { Sidebar } from './components/Sidebar';
import { Dashboard } from './components/Dashboard';
import { LoginModal } from './components/LoginModal';

function App() {
  const [isDark, setIsDark] = useState(true);
  const [token, setToken] = useState<string | null>(null);
  const [wsMessage, setWsMessage] = useState<any>(null);

  useEffect(() => {
    if (!token) return;
    const ws = new WebSocket('ws://localhost:8000/ws/live-hud');
    ws.onmessage = (event) => setWsMessage(event.data);
    return () => ws.close();
  }, [token]);

  // Parallax / tilt effect values
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Dampen the movement with spring
  const springX = useSpring(mouseX, { stiffness: 100, damping: 30 });
  const springY = useSpring(mouseY, { stiffness: 100, damping: 30 });

  // Map mouse position to a max of 2.5 degrees of rotation tilt
  const rotateX = useTransform(springY, [-0.5, 0.5], [2.5, -2.5]);
  const rotateY = useTransform(springX, [-0.5, 0.5], [-2.5, 2.5]);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    // Normalize coordinates from -0.5 to 0.5
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(x);
    mouseY.set(y);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <div 
      className={`min-h-screen w-full relative overflow-hidden transition-colors duration-1000 flex ${isDark ? 'bg-mesh-dark animate-mesh' : 'bg-mesh-light animate-mesh'}`}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ perspective: '1200px' }}
    >
      {!token && <LoginModal onLogin={setToken} />}
      
      <Sidebar isDark={isDark} toggleTheme={() => setIsDark(!isDark)} />
      
      <motion.div
        className="flex-1 right-0 top-0 h-full origin-center flex pr-8"
        style={{
          rotateX,
          rotateY,
          transformStyle: 'preserve-3d'
        }}
      >
        <Dashboard isDark={isDark} token={token} />
      </motion.div>
    </div>
  );
}

export default App;
