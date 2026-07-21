import React, { useRef, useState } from 'react';

/**
 * SplashHero — Direct Fullscreen Navy-Background Hero Video Component
 *
 * Renders /red-fizz-splash-navy-bg.mp4 directly in full-bleed fullscreen.
 * The video background matches the site's dark navy color (#080e18) exactly.
 * Includes a premium mute/unmute control to comply with browser autoplay policies.
 */
export default function SplashHero() {
  const videoRef = useRef(null);
  const [isMuted, setIsMuted] = useState(true);

  const handleReplay = () => {
    if (videoRef.current) {
      videoRef.current.currentTime = 0;
      videoRef.current.play().catch(() => {});
    }
  };

  const toggleMute = (e) => {
    e.stopPropagation(); // Prevent replaying the video when clicking the volume button
    if (videoRef.current) {
      const nextMuted = !videoRef.current.muted;
      videoRef.current.muted = nextMuted;
      setIsMuted(nextMuted);
    }
  };

  return (
    <div
      onClick={handleReplay}
      className="absolute inset-0 w-full h-full cursor-pointer select-none overflow-hidden bg-[#080e18]"
      title="Click to replay video splash"
    >
      {/* Soft Pink Ambient Glow Backdrop */}
      <div
        className="absolute inset-0 pointer-events-none z-0 animate-pulse"
        style={{
          background: 'radial-gradient(circle at 50% 50%, rgba(236,72,153,0.15) 0%, rgba(236,72,153,0.04) 45%, transparent 70%)',
          filter: 'blur(60px)',
          animationDuration: '5s',
        }}
      />

      {/* Direct Native Video Element with Navy Background */}
      <video
        ref={videoRef}
        src="/red-fizz-splash-navy-bg.mp4"
        autoPlay
        muted={isMuted}
        loop
        playsInline
        className="absolute inset-0 w-full h-full object-cover pointer-events-none z-10"
      />

      {/* Floating Glassmorphic Volume Toggle Button */}
      <button
        onClick={toggleMute}
        className="absolute bottom-8 right-8 z-30 w-12 h-12 rounded-full border border-white/10 bg-black/40 backdrop-blur-md flex items-center justify-center text-white hover:bg-white/20 transition-all duration-300 hover:scale-110 active:scale-95 shadow-lg"
        title={isMuted ? "Unmute sound" : "Mute sound"}
      >
        {isMuted ? (
          /* Muted Speaker SVG */
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
            <path d="M11 5L6 9H2v6h4l5 4V5z" />
            <line x1="23" y1="9" x2="17" y2="15" />
            <line x1="17" y1="9" x2="23" y2="15" />
          </svg>
        ) : (
          /* Unmuted Speaker SVG */
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
            <path d="M11 5L6 9H2v6h4l5 4V5z" />
            <path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07" />
          </svg>
        )}
      </button>
    </div>
  );
}
