import React, { useRef, useMemo } from 'react';
import { useFrame, useLoader } from '@react-three/fiber';
import * as THREE from 'three';

/**
 * Ultra-realistic Pink Grapefruit "Red Fizz" Soda Can
 * Uses high-res 3072x1017 label texture wrapped seamlessly around the can geometry.
 */
export default function SodaCan({
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  scale = 1,
  color = '#F29CA3',
  labelText = 'Red Fizz',
  variant = 'pink',
  autoRotate = true,
  rotationSpeed = 0.2,
}) {
  const groupRef = useRef();

  const R = 0.54;
  const H = 1.75;

  // Load the 3072x1017 label texture
  const labelTexture = useLoader(THREE.TextureLoader, '/red-fizz-can-label.webp');

  useMemo(() => {
    if (labelTexture) {
      labelTexture.wrapS = THREE.RepeatWrapping;
      labelTexture.wrapT = THREE.ClampToEdgeWrapping;
      labelTexture.repeat.set(1, 1);
      labelTexture.offset.set(0.5, 0); // Position seam at back of can
      labelTexture.colorSpace = THREE.SRGBColorSpace;
      labelTexture.needsUpdate = true;
    }
  }, [labelTexture]);

  // Condensation Bump Map Texture
  const bumpTexture = useMemo(() => {
    const c = document.createElement('canvas');
    c.width = 1024;
    c.height = 512;
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#808080';
    ctx.fillRect(0, 0, 1024, 512);

    for (let i = 0; i < 1500; i++) {
      const x = Math.random() * 1024;
      const y = Math.random() * 512;
      const r = Math.random() * 4 + 1;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
      ctx.fill();
    }

    const tex = new THREE.CanvasTexture(c);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.needsUpdate = true;
    return tex;
  }, []);

  useFrame((_, delta) => {
    if (autoRotate && groupRef.current) {
      groupRef.current.rotation.y += delta * rotationSpeed;
    }
  });

  return (
    <group ref={groupRef} position={position} rotation={rotation} scale={scale}>
      {/* Main Soda Can Cylinder */}
      <mesh castShadow receiveShadow>
        <cylinderGeometry args={[R, R, H, 64, 1, false]} />
        <meshPhysicalMaterial
          map={labelTexture}
          bumpMap={bumpTexture}
          bumpScale={0.012}
          metalness={0.45}
          roughness={0.18}
          clearcoat={0.6}
          clearcoatRoughness={0.1}
          reflectivity={0.9}
          envMapIntensity={1.4}
        />
      </mesh>

      {/* Top Taper Rim (Polished Aluminum) */}
      <mesh position={[0, H / 2 + 0.04, 0]} castShadow>
        <cylinderGeometry args={[R * 0.83, R, 0.09, 64]} />
        <meshStandardMaterial color="#E0E0E0" metalness={0.95} roughness={0.08} envMapIntensity={2.0} />
      </mesh>

      {/* Top Lid Face */}
      <mesh position={[0, H / 2 + 0.085, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[R * 0.83, 64]} />
        <meshStandardMaterial color="#E8E8E8" metalness={0.95} roughness={0.08} envMapIntensity={2.0} />
      </mesh>

      {/* Pull Tab */}
      <mesh position={[0, H / 2 + 0.095, 0.12]} rotation={[0.1, 0, 0]}>
        <boxGeometry args={[0.08, 0.01, 0.22]} />
        <meshStandardMaterial color="#F0F0F0" metalness={0.98} roughness={0.05} />
      </mesh>
      <mesh position={[0, H / 2 + 0.095, 0.02]}>
        <cylinderGeometry args={[0.022, 0.022, 0.012, 16]} />
        <meshStandardMaterial color="#D8D8D8" metalness={0.95} roughness={0.08} />
      </mesh>

      {/* Bottom Rim */}
      <mesh position={[0, -H / 2 - 0.02, 0]}>
        <cylinderGeometry args={[R * 0.88, R, 0.05, 64]} />
        <meshStandardMaterial color="#C8C8C8" metalness={0.9} roughness={0.15} />
      </mesh>
    </group>
  );
}
