import React, { useEffect, useState } from 'react';

export default function LoadingScreen({ visible }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!visible) return;
    const interval = setInterval(() => {
      setProgress((p) => {
        if (p >= 100) { clearInterval(interval); return 100; }
        const increment = Math.random() * 15 + 5;
        return Math.min(p + increment, 100);
      });
    }, 200);
    return () => clearInterval(interval);
  }, [visible]);

  const isMobile = typeof window !== 'undefined' &&
    (window.innerWidth <= 768 || window.matchMedia('(pointer: coarse)').matches);

  return (
    <div className={`loading-screen ${!visible ? 'hidden' : ''}`}>
      {/* Bokeh background — skip on mobile (large blurred divs with animate-pulse) */}
      {!isMobile && (
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute w-[400px] h-[400px] rounded-full bg-fizz-red-600/20 blur-[120px] -top-20 -left-20 animate-pulse" />
          <div className="absolute w-[300px] h-[300px] rounded-full bg-fizz-red-800/15 blur-[100px] bottom-10 right-10 animate-pulse" style={{ animationDelay: '1s' }} />
          <div className="absolute w-[200px] h-[200px] rounded-full bg-white/5 blur-[80px] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 animate-pulse" style={{ animationDelay: '0.5s' }} />
        </div>
      )}

      {/* Brand */}
      <div className="relative z-10 text-center">
        <h1 className="font-script text-6xl md:text-7xl text-white mb-2" style={{ textShadow: '0 0 40px rgba(196,30,42,0.5)' }}>
          Red Fizz
        </h1>
        <p className="text-white/40 text-sm tracking-[0.3em] uppercase font-light">
          Bold Refreshment
        </p>
        <div className="loading-bar-track mt-8">
          <div className="loading-bar-fill" style={{ width: `${progress}%` }} />
        </div>
        <p className="text-white/30 text-xs mt-3 tracking-wider">
          {progress < 100 ? 'Loading experience...' : 'Ready'}
        </p>
      </div>
    </div>
  );
}
