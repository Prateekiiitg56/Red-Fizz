import React, { useRef, useEffect } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

/**
 * WaterSurface — Refractive liquid disc using meshPhysicalMaterial
 * (NOT MeshDistortMaterial, which silently drops transmission/ior/thickness props).
 *
 * Animates a subtle vertex-level wobble on the water surface via useFrame,
 * with a distortion spike on impact.
 */
export default function WaterSurface({ hasImpacted }) {
  const waterMeshRef = useRef();
  const rippleRingRef = useRef();
  const rimRef = useRef();

  const rippleAnimRef = useRef({ active: false, time: 0 });
  const frameCountRef = useRef(0);

  // Mobile: skip frames to reduce per-frame vertex update cost
  const isMobile = useRef(
    typeof window !== 'undefined' &&
    (window.innerWidth <= 768 || window.matchMedia('(pointer: coarse)').matches)
  ).current;

  // Store original vertex positions for wobble animation
  const basePositionsRef = useRef(null);

  useEffect(() => {
    if (hasImpacted) {
      rippleAnimRef.current = { active: true, time: 0 };
    }
  }, [hasImpacted]);

  useFrame(({ clock }, delta) => {
    const safeDelta = Math.min(delta, 0.05);
    const elapsed = clock.getElapsedTime();

    // Mobile: skip every 2 out of 3 frames for vertex updates
    frameCountRef.current++;
    const shouldSkipVertexUpdate = isMobile && (frameCountRef.current % 3 !== 0);

    // --- Animate water surface vertex wobble ---
    if (waterMeshRef.current && !shouldSkipVertexUpdate) {
      const geo = waterMeshRef.current.geometry;
      const posAttr = geo.getAttribute('position');

      // Cache original positions on first frame
      if (!basePositionsRef.current) {
        basePositionsRef.current = new Float32Array(posAttr.array.length);
        basePositionsRef.current.set(posAttr.array);
      }

      const base = basePositionsRef.current;

      // Determine current distort intensity
      let distortAmount = 0.015; // Subtle idle wobble
      if (rippleAnimRef.current.active) {
        rippleAnimRef.current.time += safeDelta;
        const t = rippleAnimRef.current.time / 0.6;
        if (t <= 1) {
          distortAmount = 0.015 + Math.sin(t * Math.PI) * 0.08; // Impact spike
        }
      }

      for (let i = 0; i < posAttr.count; i++) {
        const bx = base[i * 3];
        const by = base[i * 3 + 1];
        const bz = base[i * 3 + 2];

        // Radial distance from center
        const dist = Math.sqrt(bx * bx + by * by);

        // Concentric wave pattern
        const wave = Math.sin(dist * 4.0 - elapsed * 2.0) * distortAmount;
        const wave2 = Math.sin(dist * 6.0 + elapsed * 1.5) * distortAmount * 0.5;

        // Apply displacement to Z (which is "up" for the rotated circle)
        posAttr.array[i * 3] = bx;
        posAttr.array[i * 3 + 1] = by;
        posAttr.array[i * 3 + 2] = bz + wave + wave2;
      }

      posAttr.needsUpdate = true;
      geo.computeVertexNormals();
    }

    // --- Expanding Impact Ripple Ring Animation ---
    if (rippleAnimRef.current.active && rippleRingRef.current) {
      const t = rippleAnimRef.current.time / 0.6;

      if (t <= 1) {
        const scale = THREE.MathUtils.lerp(0.1, 3.2, t);
        const opacity = THREE.MathUtils.lerp(0.9, 0, t);
        rippleRingRef.current.scale.set(scale, scale, 1);
        if (rippleRingRef.current.material) {
          rippleRingRef.current.material.opacity = opacity;
        }
      } else {
        rippleRingRef.current.scale.set(0, 0, 1);
        if (rippleRingRef.current.material) {
          rippleRingRef.current.material.opacity = 0;
        }
      }
    }
  });

  // Mobile: reduced geometry segments and simpler material
  const circleSegs = isMobile ? 48 : 128;
  const ringSegs = isMobile ? 32 : 128;
  const rippleSegs = isMobile ? 24 : 64;

  return (
    <group position={[0, -1.3, 0]}>
      {/* Refractive Physical Water Disc */}
      <mesh ref={waterMeshRef} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <circleGeometry args={[2.0, circleSegs]} />
        {isMobile ? (
          /* Mobile: skip transmission (requires extra render pass) */
          <meshStandardMaterial
            color="#ec4899"
            roughness={0.15}
            metalness={0.1}
            transparent
            opacity={0.75}
            side={THREE.DoubleSide}
          />
        ) : (
          <meshPhysicalMaterial
            color="#ec4899"
            transmission={0.92}
            thickness={0.5}
            roughness={0.05}
            ior={1.33}
            envMapIntensity={1.5}
            transparent
            side={THREE.DoubleSide}
          />
        )}
      </mesh>

      {/* Emissive Meniscus Rim Ring */}
      <mesh ref={rimRef} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.005, 0]}>
        <ringGeometry args={[1.96, 2.02, ringSegs]} />
        <meshStandardMaterial
          color="#f472b6"
          emissive="#f472b6"
          emissiveIntensity={0.5}
          roughness={0.1}
          transparent
          opacity={0.8}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Expanding Ripple Ring */}
      <mesh
        ref={rippleRingRef}
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, 0.02, 0]}
        scale={[0, 0, 1]}
      >
        <ringGeometry args={[0.5, 0.68, rippleSegs]} />
        <meshBasicMaterial
          color="#f9a8d4"
          transparent
          opacity={0}
          side={THREE.DoubleSide}
        />
      </mesh>
    </group>
  );
}
