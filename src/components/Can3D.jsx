import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { useTexture } from '@react-three/drei';
import * as THREE from 'three';

/**
 * Can3D — Dynamic 3D Soda Can Component
 *
 * Dimensions:
 * - Top/Bottom Radius: 1
 * - Height: 2.6
 * - Radial Segments: 64
 *
 * Props:
 * - labelTexture: Path string to the 3:1 flat wraparound label texture
 * - autoRotate: Boolean to enable/disable auto-rotation
 * - rotationSpeed: Float for rotation speed
 */
export default function Can3D({
  labelTexture = '/red-fizz-can-label.png',
  autoRotate = true,
  rotationSpeed = 0.5,
  ...props
}) {
  const groupRef = useRef();

  // Dynamically load the texture passed via prop
  const texture = useTexture(labelTexture);

  // Configure UV mapping & wrapping
  useMemo(() => {
    if (texture) {
      texture.wrapS = THREE.RepeatWrapping;
      texture.wrapT = THREE.ClampToEdgeWrapping;
      texture.repeat.set(1, 1);
      texture.offset.set(0.5, 0); // Position seam at back (+Y/-Z orientation)
      texture.colorSpace = THREE.SRGBColorSpace;
      texture.needsUpdate = true;
    }
  }, [texture]);

  // Gentle auto-rotation loop
  useFrame((_, delta) => {
    if (autoRotate && groupRef.current) {
      groupRef.current.rotation.y += delta * rotationSpeed;
    }
  });

  return (
    <group ref={groupRef} {...props}>
      {/* Main Printed Body Cylinder */}
      <mesh castShadow receiveShadow>
        <cylinderGeometry args={[1, 1, 2.6, 64, 1, false]} />
        <meshPhysicalMaterial
          map={texture}
          metalness={0.6}
          roughness={0.25}
          clearcoat={1.0}
          clearcoatRoughness={0.1}
          reflectivity={0.9}
        />
      </mesh>

      {/* --- ALUMINUM DETAILS (Top & Bottom Rims) --- */}
      {/* Top Tapered Rim */}
      <mesh position={[0, 1.34, 0]} castShadow>
        <cylinderGeometry args={[0.88, 1, 0.08, 64]} />
        <meshStandardMaterial color="#E2E8F0" metalness={0.9} roughness={0.15} />
      </mesh>

      {/* Top Lid Surface */}
      <mesh position={[0, 1.38, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.88, 64]} />
        <meshStandardMaterial color="#E2E8F0" metalness={0.9} roughness={0.15} />
      </mesh>

      {/* Pull Tab Details */}
      <group position={[0, 1.385, 0]}>
        {/* Center Rivet */}
        <mesh position={[0, 0.005, 0.08]}>
          <cylinderGeometry args={[0.04, 0.04, 0.015, 16]} />
          <meshStandardMaterial color="#CBD5E1" metalness={0.95} roughness={0.1} />
        </mesh>

        {/* Tab Lever Plate */}
        <mesh position={[0, 0.01, 0.22]} rotation={[0.05, 0, 0]}>
          <boxGeometry args={[0.16, 0.012, 0.32]} />
          <meshStandardMaterial color="#E2E8F0" metalness={0.95} roughness={0.1} />
        </mesh>

        {/* Tab Ring Pull Hole */}
        <mesh position={[0, 0.012, 0.32]} rotation={[-Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.065, 0.015, 16, 32]} />
          <meshStandardMaterial color="#CBD5E1" metalness={0.95} roughness={0.1} />
        </mesh>
      </group>

      {/* Bottom Tapered Rim */}
      <mesh position={[0, -1.34, 0]} castShadow>
        <cylinderGeometry args={[0.88, 1, 0.08, 64]} />
        <meshStandardMaterial color="#CBD5E1" metalness={0.9} roughness={0.15} />
      </mesh>

      {/* Bottom Base Indent */}
      <mesh position={[0, -1.38, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.88, 64]} />
        <meshStandardMaterial color="#94A3B8" metalness={0.9} roughness={0.2} />
      </mesh>
    </group>
  );
}
