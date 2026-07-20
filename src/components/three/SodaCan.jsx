import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

/**
 * Ultra-realistic Pink Grapefruit "Red Fizz" Soda Can
 * Features pastel pink finish, realistic grapefruit slice graphic,
 * crisp brand typography, and condensation bump mapping.
 */
export default function SodaCan({
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  scale = 1,
  color = '#F29CA3', // Pastel Pink
  labelText = 'Red Fizz',
  variant = 'pink',
  autoRotate = true,
  rotationSpeed = 0.2,
}) {
  const groupRef = useRef();

  const R = 0.54;
  const H = 1.75;

  // High-res procedural canvas texture with Grapefruit slice & Red Fizz logo
  const labelTexture = useMemo(() => {
    const c = document.createElement('canvas');
    c.width = 2048;
    c.height = 1024;
    const ctx = c.getContext('2d');

    // 1. Pastel Pink Background with subtle vertical shading
    const bgGrad = ctx.createLinearGradient(0, 0, 2048, 0);
    bgGrad.addColorStop(0, '#E88B95');
    bgGrad.addColorStop(0.25, '#F5A6B0');
    bgGrad.addColorStop(0.5, '#FFB7C0');
    bgGrad.addColorStop(0.75, '#F5A6B0');
    bgGrad.addColorStop(1, '#E88B95');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, 2048, 1024);

    // Subtle white floral/sparkle micro-pattern overlay
    ctx.fillStyle = 'rgba(255, 255, 255, 0.15)';
    for (let i = 0; i < 300; i++) {
      const px = Math.random() * 2048;
      const py = Math.random() * 1024;
      const pr = Math.random() * 6 + 2;
      ctx.beginPath();
      ctx.arc(px, py, pr, 0, Math.PI * 2);
      ctx.fill();
    }

    // 2. Draw Grapefruit Slice Graphic in Center (Front & Back)
    const drawGrapefruit = (centerX, centerY, radius) => {
      ctx.save();
      ctx.translate(centerX, centerY);

      // Outer rind (Yellow/Orange rim)
      ctx.beginPath();
      ctx.arc(0, 0, radius, 0, Math.PI * 2);
      ctx.fillStyle = '#FFAA33';
      ctx.fill();

      // White pith layer
      ctx.beginPath();
      ctx.arc(0, 0, radius * 0.94, 0, Math.PI * 2);
      ctx.fillStyle = '#FFFFF0';
      ctx.fill();

      // Pink Ruby Pulp base
      ctx.beginPath();
      ctx.arc(0, 0, radius * 0.88, 0, Math.PI * 2);
      const pulpGrad = ctx.createRadialGradient(0, 0, 10, 0, 0, radius * 0.88);
      pulpGrad.addColorStop(0, '#E63946');
      pulpGrad.addColorStop(0.7, '#F75C6A');
      pulpGrad.addColorStop(1, '#FF7582');
      ctx.fillStyle = pulpGrad;
      ctx.fill();

      // Pulp Segments (10 segments)
      const numSegments = 10;
      for (let i = 0; i < numSegments; i++) {
        const angle1 = (i * 2 * Math.PI) / numSegments + 0.05;
        const angle2 = ((i + 1) * 2 * Math.PI) / numSegments - 0.05;

        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.arc(0, 0, radius * 0.85, angle1, angle2);
        ctx.closePath();
        ctx.fillStyle = '#E63040';
        ctx.fill();

        // White segment membrane lines
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(Math.cos(angle1) * radius * 0.88, Math.sin(angle1) * radius * 0.88);
        ctx.strokeStyle = 'rgba(255, 255, 240, 0.8)';
        ctx.lineWidth = 4;
        ctx.stroke();
      }

      // Juice vesicles details (vesicle sparkles)
      ctx.fillStyle = 'rgba(255, 255, 255, 0.4)';
      for (let j = 0; j < 80; j++) {
        const rPos = Math.random() * radius * 0.7 + 15;
        const aPos = Math.random() * Math.PI * 2;
        ctx.beginPath();
        ctx.arc(Math.cos(aPos) * rPos, Math.sin(aPos) * rPos, Math.random() * 3 + 1, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.restore();
    };

    // Draw main grapefruit graphic on front (1024, 460)
    drawGrapefruit(1024, 460, 260);
    // Draw secondary grapefruit graphic on back (0/2048, 460)
    drawGrapefruit(0, 460, 240);
    drawGrapefruit(2048, 460, 240);

    // 3. Draw Brand Typography "RED FIZZ" + Logo Badge
    const drawLogo = (centerX, centerY) => {
      ctx.save();
      ctx.textAlign = 'center';

      // Badge Container
      ctx.fillStyle = 'rgba(255, 255, 255, 0.95)';
      ctx.beginPath();
      ctx.roundRect(centerX - 240, centerY - 80, 480, 160, 30);
      ctx.fill();
      ctx.shadowColor = 'rgba(0, 0, 0, 0.15)';
      ctx.shadowBlur = 15;
      ctx.shadowOffsetY = 6;

      // "RED FIZZ" bold text
      ctx.fillStyle = '#C41E2A';
      ctx.font = '900 68px "Inter", "Arial Black", sans-serif';
      ctx.fillText('RED FIZZ', centerX - 20, centerY + 22);

      // Citrus icon next to text
      ctx.beginPath();
      ctx.arc(centerX + 170, centerY - 2, 32, 0, Math.PI * 2);
      ctx.fillStyle = '#C41E2A';
      ctx.fill();

      // Icon inner slice lines
      ctx.strokeStyle = '#FFFFFF';
      ctx.lineWidth = 3;
      for (let k = 0; k < 6; k++) {
        const a = (k * Math.PI) / 3;
        ctx.beginPath();
        ctx.moveTo(centerX + 170, centerY - 2);
        ctx.lineTo(centerX + 170 + Math.cos(a) * 28, centerY - 2 + Math.sin(a) * 28);
        ctx.stroke();
      }

      ctx.restore();
    };

    drawLogo(1024, 760);
    drawLogo(0, 760);
    drawLogo(2048, 760);

    // 4. Heavy Condensation Droplets baked into alpha overlay
    for (let d = 0; d < 1200; d++) {
      const dx = Math.random() * 2048;
      const dy = Math.random() * 1024;
      const dr = Math.random() * 5 + 1;

      // Shadow side
      ctx.beginPath();
      ctx.arc(dx + 1, dy + 1, dr, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(0, 0, 0, 0.15)';
      ctx.fill();

      // Droplet body
      ctx.beginPath();
      ctx.arc(dx, dy, dr, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(255, 255, 255, 0.35)';
      ctx.fill();

      // Highlight spot
      if (dr > 2.5) {
        ctx.beginPath();
        ctx.arc(dx - dr * 0.3, dy - dr * 0.3, dr * 0.3, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
        ctx.fill();
      }
    }

    const tex = new THREE.CanvasTexture(c);
    tex.needsUpdate = true;
    return tex;
  }, [color, labelText, variant]);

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
