import React from 'react';

export const BackgroundGlow = () => {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {/* Background Grid Pattern */}
      <div className="absolute inset-0 bg-grid-pattern opacity-40"></div>

      {/* Top Left Radial Gradient Glow (Emerald) */}
      <div className="absolute -top-40 -left-40 w-96 h-96 bg-emerald-500/10 rounded-full blur-[120px]" />

      {/* Hero Right Ambient Glow (Violet) */}
      <div className="absolute top-20 right-10 w-[30rem] h-[30rem] bg-violet-600/10 rounded-full blur-[140px]" />

      {/* Middle Background Glow (Cyan) */}
      <div className="absolute top-[45%] left-[20%] w-[35rem] h-[35rem] bg-cyan-500/5 rounded-full blur-[160px]" />

      {/* Lower Background Glow (Emerald Accent) */}
      <div className="absolute bottom-20 right-[15%] w-[30rem] h-[30rem] bg-emerald-600/10 rounded-full blur-[150px]" />
    </div>
  );
};
