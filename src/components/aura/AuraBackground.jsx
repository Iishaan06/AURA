import React from 'react';

export default function AuraBackground({ children, className = '' }) {
  return (
    <div className={`relative min-h-screen overflow-hidden ${className}`}>
      {/* Ambient orbs */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div 
          className="absolute top-[-20%] left-[-10%] w-[500px] h-[500px] rounded-full opacity-20"
          style={{
            background: 'radial-gradient(circle, rgba(99,102,241,0.4) 0%, transparent 70%)',
            animation: 'aura-pulse 8s ease-in-out infinite',
          }}
        />
        <div 
          className="absolute bottom-[-15%] right-[-10%] w-[400px] h-[400px] rounded-full opacity-15"
          style={{
            background: 'radial-gradient(circle, rgba(139,92,246,0.4) 0%, transparent 70%)',
            animation: 'aura-pulse 10s ease-in-out infinite 2s',
          }}
        />
        <div 
          className="absolute top-[40%] right-[20%] w-[300px] h-[300px] rounded-full opacity-10"
          style={{
            background: 'radial-gradient(circle, rgba(6,182,212,0.3) 0%, transparent 70%)',
            animation: 'aura-pulse 12s ease-in-out infinite 4s',
          }}
        />
      </div>
      <div className="relative z-10">
        {children}
      </div>
    </div>
  );
}