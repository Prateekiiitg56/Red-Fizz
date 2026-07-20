import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import useTransparentImages from '../hooks/useTransparentImages';

const ASSET_PATHS = [
  '/25.png',       // Mist
  '/21.png',       // Logo watermark
  '/cap.png',      // Shadow
  '/waterRing.png', // Ripple ring
  '/can.png',      // Can
  '/waterDrop.png',// Droplet
  '/24.png',       // Slice
  '/23.png',       // Wedges
  '/22.png'        // Mint leaf
];

export default function InteractiveSplash2D() {
  const transparentImages = useTransparentImages(ASSET_PATHS);
  const isLoaded = Object.keys(transparentImages).length === ASSET_PATHS.length;

  const containerRef = useRef(null);
  const canRef = useRef(null);
  const shadowRef = useRef(null);
  const ringRef = useRef(null);
  const logoRef = useRef(null);
  const mistRef = useRef(null);
  
  // Floating assets refs
  const sliceRef = useRef(null);
  const wedgesRef = useRef(null);
  const leaf1Ref = useRef(null);
  const leaf2Ref = useRef(null);
  
  // Droplet refs
  const dropletRefs = useRef([]);
  dropletRefs.current = [];

  const addDropletRef = (el) => {
    if (el && !dropletRefs.current.includes(el)) {
      dropletRefs.current.push(el);
    }
  };

  const timelineRef = useRef(null);

  useEffect(() => {
    if (!isLoaded) return;

    // 1. Idle Floating Animation for Fruits & Leaves (Looping)
    const floatTl = gsap.timeline({ defaults: { ease: 'sine.inOut' } });
    
    if (sliceRef.current) {
      gsap.to(sliceRef.current, {
        y: '+=12',
        rotation: '+=6',
        duration: 3.2,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut'
      });
    }
    if (wedgesRef.current) {
      gsap.to(wedgesRef.current, {
        y: '-=15',
        rotation: '-=8',
        duration: 3.8,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut'
      });
    }
    if (leaf1Ref.current) {
      gsap.to(leaf1Ref.current, {
        y: '+=10',
        rotation: '+=12',
        duration: 2.8,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut'
      });
    }
    if (leaf2Ref.current) {
      gsap.to(leaf2Ref.current, {
        y: '-=8',
        rotation: '-=10',
        duration: 3.5,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut'
      });
    }

    // 2. Slow Looping Mist Drift
    if (mistRef.current) {
      gsap.to(mistRef.current, {
        y: '-=25',
        scale: 1.05,
        opacity: 0.16,
        duration: 6,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut'
      });
    }

    // 3. Brand Logo subtle pulse
    if (logoRef.current) {
      gsap.to(logoRef.current, {
        scale: 1.02,
        opacity: 0.09,
        duration: 4.5,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut'
      });
    }

    // 4. Build Main Splash Timeline
    const tl = gsap.timeline({ paused: true });
    timelineRef.current = tl;

    // Reset initial states
    tl.set(canRef.current, { y: -500, rotation: -25, opacity: 1 })
      .set(shadowRef.current, { scale: 0.1, opacity: 0 })
      .set(ringRef.current, { scale: 0, opacity: 0 })
      .set(dropletRefs.current, { x: 0, y: 0, scale: 0, opacity: 0 });

    // Can Drops (Gravity)
    tl.to(canRef.current, {
      y: 0,
      rotation: 0,
      duration: 0.75,
      ease: 'power2.in',
    });

    // Can Hits Water - Ripple, Shadow, Droplets Burst, Fruit reaction
    tl.addLabel('impact');

    // Shadow expansion & opacity increase on impact
    tl.to(shadowRef.current, {
      scale: 1,
      opacity: 0.7,
      duration: 0.15,
      ease: 'power2.out',
    }, 'impact');

    // Splash ring pops & expands
    tl.to(ringRef.current, {
      scale: 1.25,
      opacity: 0.9,
      duration: 0.12,
      ease: 'power1.out',
    }, 'impact')
    .to(ringRef.current, {
      scale: 1.7,
      opacity: 0,
      duration: 0.45,
      ease: 'power2.out',
    }, 'impact+=0.12');

    // Can Bounces Up and Settle
    tl.to(canRef.current, {
      y: -35,
      rotation: 3,
      duration: 0.25,
      ease: 'power1.out',
    }, 'impact')
    .to(canRef.current, {
      y: 0,
      rotation: 0,
      duration: 0.4,
      ease: 'bounce.out',
    }, 'impact+=0.25');

    // Shadow moves/scales with bounce
    tl.to(shadowRef.current, {
      scale: 0.85,
      opacity: 0.5,
      duration: 0.25,
      ease: 'power1.out',
    }, 'impact')
    .to(shadowRef.current, {
      scale: 1,
      opacity: 0.75,
      duration: 0.4,
      ease: 'power2.out',
    }, 'impact+=0.25');

    // Droplets Burst Outward
    dropletRefs.current.forEach((drop, i) => {
      const angle = (i / dropletRefs.current.length) * Math.PI - Math.PI; // upward arc (-180 to 0 deg)
      const force = 160 + Math.random() * 120;
      const targetX = Math.cos(angle) * force * 1.5;
      const targetY = Math.sin(angle) * force - 50;
      const dropScale = 0.3 + Math.random() * 0.5;

      // Burst UP
      tl.to(drop, {
        x: targetX * 0.5,
        y: targetY,
        scale: dropScale,
        opacity: 0.9,
        rotation: gsap.utils.random(-90, 90),
        duration: 0.3,
        ease: 'power1.out',
      }, `impact+=${gsap.utils.random(0, 0.08)}`);

      // Fall DOWN
      tl.to(drop, {
        x: targetX,
        y: targetY + 250,
        opacity: 0,
        scale: dropScale * 0.6,
        duration: 0.5,
        ease: 'power2.in',
      }, 'impact+=0.3');
    });

    // Fruits / Leaves react to impact (shockwave shake)
    const reactionElements = [sliceRef.current, wedgesRef.current, leaf1Ref.current, leaf2Ref.current];
    reactionElements.forEach((el) => {
      if (el) {
        tl.to(el, {
          y: '+=20',
          scale: 1.08,
          duration: 0.1,
          ease: 'power1.out',
        }, 'impact')
        .to(el, {
          y: '-=20',
          scale: 1,
          duration: 0.4,
          ease: 'elastic.out(1.2, 0.5)',
        }, 'impact+=0.1');
      }
    });

    // Play on load
    tl.play();

    return () => {
      floatTl.kill();
      tl.kill();
    };
  }, [isLoaded]);

  const handleReplay = () => {
    if (timelineRef.current) {
      timelineRef.current.restart();
    }
  };

  if (!isLoaded) {
    return (
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="w-8 h-8 rounded-full border-2 border-pink-400/20 border-t-pink-400 animate-spin" />
      </div>
    );
  }

  return (
    <div 
      ref={containerRef}
      onClick={handleReplay}
      className="relative w-full h-full select-none cursor-pointer overflow-hidden"
    >
      {/* 1. Mist / Smoke (Background) */}
      <img
        ref={mistRef}
        src={transparentImages['/25.png']}
        alt="Mist background"
        className="absolute inset-0 w-full h-full object-cover opacity-[0.12] pointer-events-none mix-blend-screen"
      />

      {/* 2. Brand Logo watermark */}
      <img
        ref={logoRef}
        src={transparentImages['/21.png']}
        alt="Red Fizz Logo Watermark"
        className="absolute left-1/2 top-[42%] -translate-x-1/2 -translate-y-1/2 w-[52%] opacity-[0.07] pointer-events-none"
      />

      {/* 3. Contact Shadow (under the can) */}
      <img
        ref={shadowRef}
        src={transparentImages['/cap.png']}
        alt="Can Contact Shadow"
        className="absolute left-1/2 -translate-x-1/2 w-[22%] bottom-[12%] opacity-0 pointer-events-none"
      />

      {/* 4. Water Splash Ring */}
      <img
        ref={ringRef}
        src={transparentImages['/waterRing.png']}
        alt="Splash Ring"
        className="absolute left-1/2 -translate-x-1/2 w-[45%] bottom-[5%] opacity-0 pointer-events-none"
      />

      {/* 5. The Can */}
      <img
        ref={canRef}
        src={transparentImages['/can.png']}
        alt="Red Fizz Can"
        className="absolute left-1/2 -translate-x-1/2 w-[20%] bottom-[13%] z-30 drop-shadow-[0_20px_40px_rgba(0,0,0,0.6)]"
      />

      {/* 6. Droplets (Instanced particles) */}
      {Array.from({ length: 12 }).map((_, i) => (
        <img
          key={i}
          ref={addDropletRef}
          src={transparentImages['/waterDrop.png']}
          alt="Water Droplet"
          className="absolute left-1/2 -translate-x-1/2 w-[3%] bottom-[15%] opacity-0 pointer-events-none z-40"
        />
      ))}

      {/* 7. Floating Fruits & Leaves */}
      {/* Grapefruit Slice - Left */}
      <img
        ref={sliceRef}
        src={transparentImages['/24.png']}
        alt="Grapefruit Slice"
        className="absolute left-[12%] bottom-[32%] w-[16%] z-40 pointer-events-none"
      />

      {/* Grapefruit Wedges - Right */}
      <img
        ref={wedgesRef}
        src={transparentImages['/23.png']}
        alt="Grapefruit Wedges"
        className="absolute right-[10%] bottom-[38%] w-[18%] z-40 pointer-events-none"
      />

      {/* Mint Leaf 1 - Left Lower */}
      <img
        ref={leaf1Ref}
        src={transparentImages['/22.png']}
        alt="Mint Leaf Lower"
        className="absolute left-[22%] bottom-[18%] w-[8%] z-40 pointer-events-none"
      />

      {/* Mint Leaf 2 - Right Upper */}
      <img
        ref={leaf2Ref}
        src={transparentImages['/22.png']}
        alt="Mint Leaf Upper"
        className="absolute right-[24%] top-[22%] w-[7%] z-40 pointer-events-none"
      />
    </div>
  );
}
