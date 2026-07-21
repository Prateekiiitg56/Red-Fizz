import React, { useRef, useEffect } from 'react';

/**
 * SplashHero — Direct Fullscreen Navy-Background Hero Video Component
 *
 * Renders /red-fizz-splash-navy-bg.mp4 directly in full-bleed fullscreen.
 * Receives isMuted state from parent page to sync audio playback.
 */
export default function SplashHero({ isMuted }) {
  const videoRef = useRef(null);

  // Sync muted state directly to the video element's DOM property
  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.muted = isMuted;
    }
  }, [isMuted]);

  const handleReplay = () => {
    if (videoRef.current) {
      videoRef.current.currentTime = 0;
      videoRef.current.play().catch(() => {});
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
        loop
        playsInline
        defaultMuted
        className="absolute inset-0 w-full h-full object-cover pointer-events-none z-10"
      />
    </div>
  );
}
