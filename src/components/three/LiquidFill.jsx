import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

/**
 * Rising liquid fill effect inside a transparent cylinder.
 * Uses a clipping plane approach — the liquid mesh is only visible
 * below a Y threshold controlled by `fillLevel` (0 to 1).
 */
export default function LiquidFill({ 
  fillLevel = 0, 
  color = '#C41E2A',
  radius = 0.5,
  height = 1.6,
  position = [0, 0, 0],
}) {
  const liquidRef = useRef();
  const surfaceRef = useRef();
  const bubblesRef = useRef();

  // Wobble the liquid surface
  useFrame((state) => {
    if (surfaceRef.current) {
      const t = state.clock.elapsedTime;
      surfaceRef.current.position.y = -height / 2 + fillLevel * height;
      surfaceRef.current.rotation.x = Math.sin(t * 2) * 0.02;
      surfaceRef.current.rotation.z = Math.cos(t * 1.5) * 0.02;
    }
    if (liquidRef.current) {
      // Scale the liquid cylinder based on fill level
      liquidRef.current.scale.y = Math.max(fillLevel, 0.001);
      liquidRef.current.position.y = -height / 2 + (fillLevel * height) / 2;
    }
    // Animate bubbles
    if (bubblesRef.current && fillLevel > 0.05) {
      const positions = bubblesRef.current.geometry.attributes.position.array;
      for (let i = 0; i < positions.length; i += 3) {
        positions[i + 1] += 0.008 + Math.random() * 0.005; // rise
        positions[i] += Math.sin(state.clock.elapsedTime * 2 + i) * 0.002; // wobble
        const maxY = -height / 2 + fillLevel * height;
        if (positions[i + 1] > maxY) {
          positions[i + 1] = -height / 2;
          positions[i] = (Math.random() - 0.5) * radius * 1.5;
          positions[i + 2] = (Math.random() - 0.5) * radius * 1.5;
        }
      }
      bubblesRef.current.geometry.attributes.position.needsUpdate = true;
    }
  });

  // Bubble positions
  const bubblePositions = useMemo(() => {
    const count = 60;
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (Math.random() - 0.5) * radius * 1.5;
      arr[i * 3 + 1] = -height / 2 + Math.random() * height * 0.5;
      arr[i * 3 + 2] = (Math.random() - 0.5) * radius * 1.5;
    }
    return arr;
  }, [radius, height]);

  const liquidColor = new THREE.Color(color);

  return (
    <group position={position}>
      {/* Liquid body */}
      <mesh ref={liquidRef}>
        <cylinderGeometry args={[radius * 0.98, radius * 0.98, height, 32]} />
        <meshPhysicalMaterial
          color={liquidColor}
          transparent
          opacity={0.75}
          roughness={0.1}
          metalness={0.05}
          transmission={0.3}
          thickness={0.5}
        />
      </mesh>

      {/* Liquid surface (top disc with fresnel-ish look) */}
      <mesh ref={surfaceRef} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[radius * 0.98, 32]} />
        <meshPhysicalMaterial
          color={liquidColor}
          transparent
          opacity={0.85}
          roughness={0.05}
          metalness={0.1}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Carbonation bubbles */}
      {fillLevel > 0.05 && (
        <points ref={bubblesRef}>
          <bufferGeometry>
            <bufferAttribute
              attach="attributes-position"
              count={bubblePositions.length / 3}
              array={bubblePositions}
              itemSize={3}
            />
          </bufferGeometry>
          <pointsMaterial
            color="#ffffff"
            size={0.02}
            transparent
            opacity={0.6}
            sizeAttenuation
          />
        </points>
      )}
    </group>
  );
}
