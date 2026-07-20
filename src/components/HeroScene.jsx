import React, { useRef, useMemo, useState, useEffect, useCallback } from 'react';
import { Canvas } from '@react-three/fiber';
import { Environment, ContactShadows, Float, Sparkles } from '@react-three/drei';
import * as THREE from 'three';
import SodaCan from './three/SodaCan';
import SplashParticles from './three/SplashParticles';
import FloatingParticles from './three/FloatingParticles';

function HeroCan({ onPourComplete }) {
  const [splashActive, setSplashActive] = useState(true);

  // Auto trigger splash loop for high impact product photography demo
  useEffect(() => {
    const interval = setInterval(() => {
      setSplashActive(false);
      setTimeout(() => setSplashActive(true), 100);
    }, 4500);

    return () => clearInterval(interval);
  }, []);

  return (
    <>
      {/* Floating Pink Grapefruit Can */}
      <Float speed={1.2} rotationIntensity={0.08} floatIntensity={0.25}>
        <group>
          <SodaCan
            position={[0, 0.1, 0]}
            scale={1.25}
            color="#F29CA3"
            labelText="Red Fizz"
            variant="pink"
            rotationSpeed={0.25}
          />
        </group>
      </Float>

      {/* Ultra-realistic Water Splash & Tumbling Grapefruit Wedges */}
      <SplashParticles active={splashActive} origin={[0, -1.2, 0]} count={400} />

      {/* Cold Blue Accent Lighting */}
      <pointLight position={[0, -1.2, 1.5]} intensity={1.8} color="#70B5FF" distance={6} />

      {/* Floating Airborne Water Sparkles */}
      <FloatingParticles count={60} color="#E0F2FF" spread={7} />
      <Sparkles count={35} scale={4} size={1.8} speed={0.4} color="#BBE2FF" opacity={0.5} />
    </>
  );
}

export default function HeroScene() {
  return (
    <div className="w-full h-full" id="hero-scene">
      <Canvas
        camera={{ position: [0, 0.15, 4.2], fov: 40 }}
        dpr={[1, 2]}
        gl={{
          antialias: true,
          alpha: true,
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.25,
        }}
        style={{ background: 'transparent' }}
      >
        {/* Cool Blue-Toned Studio Lighting Setup */}
        <ambientLight intensity={0.35} color="#D8EAFB" />

        {/* Key Light (Upper Left, Cold White/Blue) */}
        <directionalLight
          position={[-4, 6, 4]}
          intensity={1.8}
          castShadow
          shadow-mapSize={[2048, 2048]}
          color="#F0F7FF"
        />

        {/* Fill Light (Right Side) */}
        <directionalLight position={[4, 2, 2]} intensity={0.6} color="#BDE0FE" />

        {/* Rim Light (Dramatic Edge Highlights on Water Droplets) */}
        <directionalLight position={[0, 3, -5]} intensity={1.4} color="#80C4FF" />

        <HeroCan onPourComplete={() => {}} />

        {/* Ground Water Reflection Shadows */}
        <ContactShadows
          position={[0, -1.5, 0]}
          opacity={0.65}
          scale={9}
          blur={1.8}
          far={4}
          color="#0B1D33"
        />

        <Environment preset="city" />
      </Canvas>
    </div>
  );
}
