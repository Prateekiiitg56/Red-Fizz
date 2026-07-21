import React, { useRef, useMemo, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { useTexture, Decal } from '@react-three/drei';
import * as THREE from 'three';
import useCondensation from '../hooks/useCondensation';

export default function Bottle3D({
  labelTexture = '/ruby-sparks-front.webp',
  autoRotate = true,
  rotationSpeed = 0.5,
  ...props
}) {
  const groupRef = useRef();
  const [isMobile] = useState(() =>
    typeof window !== 'undefined' &&
    (window.innerWidth <= 768 || window.matchMedia('(pointer: coarse)').matches)
  );
  const segs = isMobile ? 32 : 64;

  // Load the label texture dynamically (e.g., ruby-sparks-front.webp)
  const texture = useTexture(labelTexture);
  const condensationTexture = useCondensation();

  // Configure texture settings for high fidelity
  useMemo(() => {
    if (texture) {
      texture.colorSpace = THREE.SRGBColorSpace;
      texture.needsUpdate = true;
    }
  }, [texture]);

  // Generate shoulder curve profile points for LatheGeometry
  const shoulderPoints = useMemo(() => {
    const points = [];
    const steps = 16;
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      // Interpolate radius from 0.9 to 0.25 and height from 0.5 to 1.1
      const y = 0.5 + t * 0.6;
      // Smooth out the transition curve using sine ease-out
      const r = 0.9 - (0.9 - 0.25) * Math.sin(t * Math.PI / 2);
      points.push(new THREE.Vector2(r, y));
    }
    return points;
  }, []);

  // Shared premium ruby-red glass material
  const glassMaterial = useMemo(() => {
    if (isMobile) {
      // Mobile: simpler material without transmission
      return new THREE.MeshStandardMaterial({
        color: '#9B1B30',
        roughness: 0.15,
        metalness: 0.2,
        transparent: true,
        opacity: 0.85,
        side: THREE.DoubleSide,
      });
    }
    return new THREE.MeshPhysicalMaterial({
      color: '#9B1B30',
      transmission: 0.85,
      opacity: 1,
      roughness: 0.04,
      ior: 1.5,
      thickness: 0.35,
      clearcoat: 1.0,
      clearcoatRoughness: 0.04,
      reflectivity: 0.9,
      envMapIntensity: 1.6,
      transparent: true,
      side: THREE.DoubleSide,
      normalMap: condensationTexture,
      normalScale: new THREE.Vector2(0.2, 0.2)
    });
  }, [condensationTexture, isMobile]);

  // Gentle auto-rotation loop
  useFrame((_, delta) => {
    if (autoRotate && groupRef.current) {
      groupRef.current.rotation.y += delta * rotationSpeed;
    }
  });

  return (
    <group ref={groupRef} {...props}>
      {/* 1. Main Bottle Body (Cylinder) */}
      <mesh castShadow receiveShadow position={[0, -0.6, 0]} material={glassMaterial}>
        <cylinderGeometry args={[0.9, 0.9, 2.2, segs, 1, false]} />
        {/* Project front label onto the glass cylinder using Drei's Decal */}
        {texture && (
          <Decal
            position={[0, 0.1, 0.901]} // Projected onto outer surface (R=0.9)
            rotation={[0, 0, 0]}
            scale={[1.1, 1.4, 0.2]} // Flat aspect projection
            map={texture}
          />
        )}
      </mesh>

      {/* 2. Shoulder Taper Transition (Lathe) */}
      <mesh castShadow receiveShadow material={glassMaterial}>
        <latheGeometry args={[shoulderPoints, segs]} />
      </mesh>

      {/* 3. Bottle Neck (Cylinder) */}
      <mesh castShadow receiveShadow position={[0, 1.4, 0]} material={glassMaterial}>
        <cylinderGeometry args={[0.25, 0.25, 0.6, isMobile ? 16 : 32, 1, false]} />
      </mesh>

      {/* 4. Metallic Bottle Cap */}
      <mesh castShadow position={[0, 1.755, 0]}>
        <cylinderGeometry args={[0.26, 0.26, 0.15, isMobile ? 16 : 32]} />
        <meshStandardMaterial
          color="#CCCCCC" // Silver/gunmetal
          metalness={0.9}
          roughness={0.12}
          envMapIntensity={2.0}
        />
      </mesh>
    </group>
  );
}
