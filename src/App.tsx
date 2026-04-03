import React, { useState, MouseEvent, useEffect } from 'react';
import { motion, useMotionValue, useTransform, useSpring } from 'framer-motion';
import { Sidebar } from './components/Sidebar';
import { Dashboard } from './components/Dashboard';
import { LoginModal } from './components/LoginModal';
import { Omnibar } from './components/Omnibar';
import { CopilotWidget } from './components/CopilotWidget';

function App() {
  const [isDark, setIsDark] = useState(true);
  const [token, setToken] = useState<string | null>(() => localStorage.getItem('ag_auth_token'));
  const [wsMessage, setWsMessage] = useState<any>(null);
  const [isBookingOpen, setIsBookingOpen] = useState(false);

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

  // Persistent handler
  const handleSetToken = (newToken: string | null) => {
    if (newToken) {
      localStorage.setItem('ag_auth_token', newToken);
    } else {
      localStorage.removeItem('ag_auth_token');
    }
    setToken(newToken);
  };

  return (
    <div 
      className={`min-h-screen w-full relative overflow-hidden transition-colors duration-1000 flex ${isDark ? 'bg-mesh-dark animate-mesh' : 'bg-mesh-light animate-mesh'}`}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ perspective: '1200px' }}
    >
      {!token && <LoginModal onLogin={handleSetToken} />}
      
      <Sidebar isDark={isDark} toggleTheme={() => setIsDark(!isDark)} />
      
      <motion.div
        className="flex-1 right-0 top-0 h-full origin-center flex pr-8"
        style={{
          rotateX,
          rotateY,
          transformStyle: 'preserve-3d'
        }}
      >
        <Dashboard isDark={isDark} token={token} isBookingOpen={isBookingOpen} setIsBookingOpen={setIsBookingOpen} />
      </motion.div>

      <Omnibar isDark={isDark} toggleTheme={() => setIsDark(!isDark)} openBooking={() => setIsBookingOpen(true)} />
      <CopilotWidget isDark={isDark} token={token} />
    </div>
  );
}

export default App;
