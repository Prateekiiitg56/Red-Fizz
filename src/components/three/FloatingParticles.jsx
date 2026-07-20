import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

/**
 * Ambient floating particles — tiny luminous dots with gentle drift
 * and subtle pulsing opacity for atmosphere.
 */
export default function FloatingParticles({ count = 100, color = '#C41E2A', spread = 8 }) {
  const pointsRef = useRef();
  const speedsRef = useRef([]);

  const { positions, opacities } = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const ops = new Float32Array(count);
    const speeds = [];
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * spread;
      pos[i * 3 + 1] = (Math.random() - 0.5) * spread;
      pos[i * 3 + 2] = (Math.random() - 0.5) * spread * 0.6;
      ops[i] = Math.random();
      speeds.push({
        drift: (Math.random() - 0.5) * 0.1,
        rise: Math.random() * 0.05 + 0.01,
        phase: Math.random() * Math.PI * 2,
        pulseSpeed: Math.random() * 0.5 + 0.3,
      });
    }
    speedsRef.current = speeds;
    return { positions: pos, opacities: ops };
  }, [count, spread]);

  useFrame((state) => {
    if (!pointsRef.current) return;
    const t = state.clock.elapsedTime;
    const pos = pointsRef.current.geometry.attributes.position.array;

    for (let i = 0; i < count; i++) {
      const s = speedsRef.current[i];
      // Gentle drift
      pos[i * 3] += Math.sin(t * s.pulseSpeed + s.phase) * 0.001;
      pos[i * 3 + 1] += s.rise * 0.02;
      pos[i * 3 + 2] += Math.cos(t * s.pulseSpeed * 0.7 + s.phase) * 0.0005;

      // Wrap around when going too high
      if (pos[i * 3 + 1] > spread / 2) {
        pos[i * 3 + 1] = -spread / 2;
      }
    }

    pointsRef.current.geometry.attributes.position.needsUpdate = true;
    pointsRef.current.rotation.y = t * 0.01;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        color={color}
        size={0.015}
        transparent
        opacity={0.35}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}
