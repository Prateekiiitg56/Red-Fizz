import { useState, useEffect } from 'react';

/**
 * useMobileDetect — Detects if the current device is a mobile / low-power device.
 *
 * Uses a combination of viewport width, touch capability, and device memory
 * to determine if we should reduce GPU-intensive effects (3D, blur, particles, etc).
 *
 * Returns: { isMobile, isLowPower }
 * - isMobile: viewport <= 768px OR coarse pointer
 * - isLowPower: isMobile OR low device memory OR known low-end GPU signals
 */
export default function useMobileDetect() {
  const [result, setResult] = useState(() => detect());
  
  useEffect(() => {
    const onResize = () => setResult(detect());
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  return result;
}

function detect() {
  if (typeof window === 'undefined') return { isMobile: false, isLowPower: false };
  
  const width = window.innerWidth;
  const isTouchPrimary = window.matchMedia('(pointer: coarse)').matches;
  const isMobile = width <= 768 || isTouchPrimary;
  
  // Low device memory (< 4GB) or mobile = low power
  const deviceMemory = navigator.deviceMemory || 8; // Default to 8 if unsupported
  const hardwareConcurrency = navigator.hardwareConcurrency || 4;
  const isLowPower = isMobile || deviceMemory < 4 || hardwareConcurrency <= 2;
  
  return { isMobile, isLowPower };
}

// Static one-shot check (for use outside React)
export const isMobileDevice = () => detect().isMobile;
export const isLowPowerDevice = () => detect().isLowPower;
