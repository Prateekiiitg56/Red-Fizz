import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { useTexture, Decal } from '@react-three/drei';
import * as THREE from 'three';

/**
 * Bottle3D — Dynamic 3D Glass Bottle Component for Ruby Sparks
 *
 * Structure:
 * - Body: Cylinder (Radius 0.9, Height 2.2) centered at Y = -0.6 (Y range: -1.7 to 0.5)
 * - Shoulder: Lathe (revolves profile curve from Y = 0.5, R = 0.9 to Y = 1.1, R = 0.25)
 * - Neck: Cylinder (Radius 0.25, Height 0.6) centered at Y = 1.4 (Y range: 1.1 to 1.7)
 * - Cap: Cylinder (Radius 0.26, Height 0.15) centered at Y = 1.755
 *
 * Material:
 * - Glass: MeshPhysicalMaterial with transmission, ior 1.5, thickness, and ruby-red color
 * - Cap: Gunmetal silver metallic material
 * - Label: Decal projected onto the front face of the body cylinder
 */
export default function Bottle3D({
  labelTexture = '/labels/ruby-sparks-front.png',
  autoRotate = true,
  rotationSpeed = 0.5,
  ...props
}) {
  const groupRef = useRef();

  // Load the label texture dynamically (e.g., ruby-sparks-front.png)
  const texture = useTexture(labelTexture);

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
    return new THREE.MeshPhysicalMaterial({
      color: '#9B1B30', // Deep ruby red
      transmission: 0.85, // Glass transparency
      opacity: 1,
      roughness: 0.04,
      ior: 1.5, // Refractive index of glass
      thickness: 0.35, // Wall thickness for refraction
      clearcoat: 1.0,
      clearcoatRoughness: 0.04,
      reflectivity: 0.9,
      envMapIntensity: 1.6,
      transparent: true,
      side: THREE.DoubleSide,
    });
  }, []);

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
        <cylinderGeometry args={[0.9, 0.9, 2.2, 64, 1, false]} />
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
        <latheGeometry args={[shoulderPoints, 64]} />
      </mesh>

      {/* 3. Bottle Neck (Cylinder) */}
      <mesh castShadow receiveShadow position={[0, 1.4, 0]} material={glassMaterial}>
        <cylinderGeometry args={[0.25, 0.25, 0.6, 32, 1, false]} />
      </mesh>

      {/* 4. Metallic Bottle Cap */}
      <mesh castShadow position={[0, 1.755, 0]}>
        <cylinderGeometry args={[0.26, 0.26, 0.15, 32]} />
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
