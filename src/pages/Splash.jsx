import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { motion, AnimatePresence } from 'framer-motion';
import { Shield } from 'lucide-react';

export default function Splash() {
  const navigate = useNavigate();
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    const t1 = setTimeout(() => setPhase(1), 400);
    const t2 = setTimeout(() => setPhase(2), 1200);
    const t3 = setTimeout(() => setPhase(3), 2000);
    const t4 = setTimeout(() => navigate(createPageUrl('Dashboard')), 3500);
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); clearTimeout(t4); };
  }, [navigate]);

  return (
    <div className="fixed inset-0 flex items-center justify-center overflow-hidden"
      style={{ background: 'linear-gradient(135deg, #0a0a1a 0%, #0d0b2e 50%, #1a0a2e 100%)' }}>
      
      {/* Aura rings */}
      {[1, 2, 3].map(i => (
        <motion.div
          key={i}
          className="absolute rounded-full"
          style={{
            width: 200 + i * 120,
            height: 200 + i * 120,
            border: `1px solid rgba(99, 102, 241, ${0.15 - i * 0.03})`,
            boxShadow: `0 0 ${30 + i * 10}px rgba(99, 102, 241, ${0.08 - i * 0.02}), inset 0 0 ${20 + i * 10}px rgba(139, 92, 246, ${0.05 - i * 0.01})`,
          }}
          initial={{ scale: 0, opacity: 0 }}
          animate={{ 
            scale: phase >= 1 ? 1 : 0, 
            opacity: phase >= 1 ? 1 : 0,
          }}
          transition={{ duration: 1.2, delay: i * 0.2, ease: 'easeOut' }}
        />
      ))}

      {/* Pulsing core glow */}
      <motion.div
        className="absolute w-40 h-40 rounded-full"
        style={{
          background: 'radial-gradient(circle, rgba(99,102,241,0.3) 0%, rgba(139,92,246,0.15) 40%, transparent 70%)',
        }}
        initial={{ scale: 0 }}
        animate={{ 
          scale: phase >= 1 ? [1, 1.3, 1] : 0,
        }}
        transition={{ 
          scale: { duration: 3, repeat: Infinity, ease: 'easeInOut' },
        }}
      />

      <div className="relative z-10 flex flex-col items-center text-center px-6">
        {/* Shield icon */}
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: phase >= 1 ? 1 : 0, opacity: phase >= 1 ? 1 : 0 }}
          transition={{ duration: 0.6, type: 'spring', stiffness: 200 }}
          className="mb-6"
        >
          <div className="relative">
            <div className="absolute inset-0 rounded-2xl bg-indigo-500/20 blur-xl scale-150" />
            <div className="relative w-16 h-16 rounded-2xl bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center shadow-lg">
              <Shield className="w-8 h-8 text-white" />
            </div>
          </div>
        </motion.div>

        {/* Title */}
        <motion.h1
          className="text-4xl font-bold tracking-tight"
          style={{
            background: 'linear-gradient(135deg, #e2e8f0 0%, #818cf8 50%, #a78bfa 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
          }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: phase >= 2 ? 1 : 0, y: phase >= 2 ? 0 : 20 }}
          transition={{ duration: 0.8 }}
        >
          Project Aura
        </motion.h1>

        {/* Acronym */}
        <motion.div
          className="mt-4 flex gap-1.5"
          initial={{ opacity: 0 }}
          animate={{ opacity: phase >= 2 ? 1 : 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          {['Automated', 'Universal', 'Risk', 'Analysis'].map((word, i) => (
            <motion.span
              key={word}
              className="text-[11px] font-semibold tracking-widest uppercase px-2 py-1 rounded-full"
              style={{
                background: 'rgba(99, 102, 241, 0.1)',
                border: '1px solid rgba(99, 102, 241, 0.2)',
                color: '#a5b4fc',
              }}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: phase >= 2 ? 1 : 0, scale: phase >= 2 ? 1 : 0.8 }}
              transition={{ duration: 0.4, delay: 0.4 + i * 0.1 }}
            >
              {word[0]}
            </motion.span>
          ))}
        </motion.div>

        {/* Tagline */}
        <motion.p
          className="mt-5 text-sm text-slate-400 max-w-[260px] leading-relaxed"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: phase >= 3 ? 1 : 0, y: phase >= 3 ? 0 : 10 }}
          transition={{ duration: 0.8 }}
        >
          Automated Risk Intelligence for Students
        </motion.p>

        {/* Loading bar */}
        <motion.div
          className="mt-8 w-48 h-0.5 rounded-full overflow-hidden bg-white/5"
          initial={{ opacity: 0 }}
          animate={{ opacity: phase >= 3 ? 1 : 0 }}
          transition={{ duration: 0.4 }}
        >
          <motion.div
            className="h-full rounded-full"
            style={{ background: 'linear-gradient(90deg, #6366f1, #8b5cf6, #06b6d4)' }}
            initial={{ width: '0%' }}
            animate={{ width: phase >= 3 ? '100%' : '0%' }}
            transition={{ duration: 1.5, ease: 'easeInOut' }}
          />
        </motion.div>
      </div>
    </div>
  );
}