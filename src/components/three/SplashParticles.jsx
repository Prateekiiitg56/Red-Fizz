import React, { useRef, useMemo, useEffect } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

/**
 * Photorealistic 3D Water Splash & Floating Grapefruit Slices System
 * Simulates high-speed camera beverage photography splash impact:
 * 1. 3D Instanced Glassy Water Droplets (Refraction, IOR 1.333, Physical Material)
 * 2. Erupting Crown Splash Tendrils
 * 3. 3D Floating & Tumbling Grapefruit Wedges
 * 4. Fine Airborne Water Mist
 */

const tempObj = new THREE.Object3D();
const tempMat = new THREE.Matrix4();
const tempPos = new THREE.Vector3();
const tempVelScaled = new THREE.Vector3();

// --- Grapefruit Wedge 3D Component ---
function GrapefruitWedge({ position, rotation, scale = 1, tumbleSpeed = 0.5 }) {
  const meshRef = useRef();

  const sliceTexture = useMemo(() => {
    const c = document.createElement('canvas');
    c.width = 512;
    c.height = 512;
    const ctx = c.getContext('2d');

    ctx.fillStyle = '#FFAA33';
    ctx.fillRect(0, 0, 512, 512);

    ctx.beginPath();
    ctx.arc(256, 256, 230, 0, Math.PI * 2);
    ctx.fillStyle = '#FFFFF0';
    ctx.fill();

    ctx.beginPath();
    ctx.arc(256, 256, 210, 0, Math.PI * 2);
    const g = ctx.createRadialGradient(256, 256, 10, 256, 256, 210);
    g.addColorStop(0, '#E63946');
    g.addColorStop(1, '#FF6B7A');
    ctx.fillStyle = g;
    ctx.fill();

    return new THREE.CanvasTexture(c);
  }, []);

  useFrame((state, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.x += delta * tumbleSpeed;
      meshRef.current.rotation.y += delta * tumbleSpeed * 0.7;
      meshRef.current.position.y += Math.sin(state.clock.elapsedTime * 2 + position[0]) * 0.002;
    }
  });

  return (
    <group ref={meshRef} position={position} rotation={rotation} scale={scale}>
      {/* Semi-circle slice geometry */}
      <mesh castShadow receiveShadow>
        <cylinderGeometry args={[0.4, 0.4, 0.08, 32, 1, false, 0, Math.PI]} />
        <meshPhysicalMaterial
          map={sliceTexture}
          roughness={0.2}
          transmission={0.4}
          thickness={0.1}
          clearcoat={0.5}
        />
      </mesh>
    </group>
  );
}

// --- High-Speed Water Droplets (Instanced Spheres) ---
function WaterDroplets({ active, origin, count = 350 }) {
  const meshRef = useRef();
  const dataRef = useRef({
    velocities: [],
    lifetimes: [],
    maxLifetimes: [],
    sizes: [],
    started: false,
  });

  const sphereGeo = useMemo(() => new THREE.SphereGeometry(1, 14, 10), []);

  useEffect(() => {
    if (active && !dataRef.current.started) {
      dataRef.current.started = true;
      const d = dataRef.current;
      d.velocities = [];
      d.lifetimes = [];
      d.maxLifetimes = [];
      d.sizes = [];

      for (let i = 0; i < count; i++) {
        const angle = Math.random() * Math.PI * 2;
        // Explosive outward/upward splash vectors
        const elevation = Math.random() * 0.85 + 0.25;
        const speed = Math.random() * 5.0 + 2.0;

        d.velocities.push(
          new THREE.Vector3(
            Math.cos(angle) * Math.sin(elevation) * speed * 0.75,
            Math.cos(elevation) * speed + 2.2,
            Math.sin(angle) * Math.sin(elevation) * speed * 0.75
          )
        );

        const life = 1.2 + Math.random() * 2.2;
        d.maxLifetimes.push(life);
        d.lifetimes.push(life);

        const r = Math.random();
        let size;
        if (r < 0.65) size = 0.012 + Math.random() * 0.018;
        else if (r < 0.9) size = 0.025 + Math.random() * 0.025;
        else size = 0.045 + Math.random() * 0.035; // Large droplets
        d.sizes.push(size);
      }

      if (meshRef.current) {
        for (let i = 0; i < count; i++) {
          tempObj.position.set(
            origin[0] + (Math.random() - 0.5) * 0.4,
            origin[1] + Math.random() * 0.2,
            origin[2] + (Math.random() - 0.5) * 0.4
          );
          tempObj.scale.setScalar(d.sizes[i]);
          tempObj.updateMatrix();
          meshRef.current.setMatrixAt(i, tempObj.matrix);
        }
        meshRef.current.instanceMatrix.needsUpdate = true;
      }
    }

    if (!active) {
      dataRef.current.started = false;
    }
  }, [active, count, origin]);

  useFrame((_, delta) => {
    if (!dataRef.current.started || !meshRef.current) return;
    const d = dataRef.current;
    const gravity = -11.0;
    const drag = 0.992;

    for (let i = 0; i < count; i++) {
      if (d.lifetimes[i] <= 0) {
        tempObj.position.set(0, -100, 0);
        tempObj.scale.setScalar(0);
        tempObj.updateMatrix();
        meshRef.current.setMatrixAt(i, tempObj.matrix);
        continue;
      }

      d.lifetimes[i] -= delta;

      // Reuse pre-allocated matrix/vector instead of new THREE.Matrix4()/Vector3() per particle per frame
      meshRef.current.getMatrixAt(i, tempMat);
      tempPos.setFromMatrixPosition(tempMat);

      d.velocities[i].y += gravity * delta;
      d.velocities[i].x *= drag;
      d.velocities[i].z *= drag;

      tempVelScaled.copy(d.velocities[i]).multiplyScalar(delta);
      tempPos.add(tempVelScaled);

      if (tempPos.y < -1.45) {
        tempPos.y = -1.45;
        d.velocities[i].y *= -0.22;
        d.velocities[i].x *= 0.55;
        d.velocities[i].z *= 0.55;
        d.lifetimes[i] -= 0.35;
      }

      const lifeRatio = Math.max(d.lifetimes[i] / d.maxLifetimes[i], 0);
      const curSize = d.sizes[i] * (0.2 + lifeRatio * 0.8);

      tempObj.position.copy(tempPos);
      tempObj.scale.setScalar(curSize);
      tempObj.updateMatrix();
      meshRef.current.setMatrixAt(i, tempObj.matrix);
    }

    meshRef.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={meshRef} args={[sphereGeo, undefined, count]} frustumCulled={false}>
      <meshPhysicalMaterial
        color="#EAF4FF"
        transparent
        opacity={0.8}
        roughness={0.02}
        metalness={0.0}
        transmission={0.92}
        thickness={0.4}
        ior={1.333}
        envMapIntensity={2.5}
        depthWrite={false}
      />
    </instancedMesh>
  );
}

// --- Erupting Water Crown Splash Base ---
function SplashCrown({ active, origin }) {
  const crownRef = useRef();
  const progressRef = useRef(0);

  useFrame((_, delta) => {
    if (!crownRef.current) return;
    if (active) {
      progressRef.current += delta * 2.8;
      const p = progressRef.current;
      const scaleX = p * 1.1;
      const scaleY = Math.max(0.01, 1.2 - p * 0.35);

      crownRef.current.scale.set(scaleX, scaleY, scaleX);
      crownRef.current.material.opacity = Math.max(0, 0.7 - p * 0.2);
      crownRef.current.visible = crownRef.current.material.opacity > 0.01;
    } else {
      progressRef.current = 0;
      crownRef.current.visible = false;
      crownRef.current.scale.set(0, 0, 0);
    }
  });

  return (
    <mesh ref={crownRef} position={[origin[0], -1.45, origin[2]]} visible={false}>
      <cylinderGeometry args={[0.7, 0.3, 0.6, 32, 1, true]} />
      <meshPhysicalMaterial
        color="#D6ECFF"
        transparent
        opacity={0.65}
        roughness={0.05}
        transmission={0.88}
        thickness={0.25}
        ior={1.333}
        side={THREE.DoubleSide}
        depthWrite={false}
      />
    </mesh>
  );
}

/**
 * Main Splash & Citrus Composite Component
 */
export default function SplashParticles({ active = false, origin = [0, -1.0, 0], count = 350 }) {
  // Reduce particle count on mobile
  const isMobile = useMemo(() => typeof window !== 'undefined' && 
    (window.innerWidth <= 768 || window.matchMedia('(pointer: coarse)').matches), []);
  const effectiveCount = isMobile ? Math.min(count, 80) : count;

  return (
    <group>
      {/* 3D Glassy Water Droplets */}
      <WaterDroplets active={active} origin={origin} count={effectiveCount} />

      {/* Dynamic Water Crown */}
      <SplashCrown active={active} origin={origin} />

      {/* Floating / Tumbling Grapefruit Wedges around impact zone */}
      <GrapefruitWedge position={[-1.6, -0.8, 0.6]} rotation={[0.4, 0.2, -0.5]} scale={0.7} tumbleSpeed={0.3} />
      <GrapefruitWedge position={[1.7, -0.4, -0.4]} rotation={[-0.3, 0.8, 0.6]} scale={0.85} tumbleSpeed={0.4} />
      <GrapefruitWedge position={[-1.2, 0.9, -1.0]} rotation={[0.8, -0.4, 0.3]} scale={0.65} tumbleSpeed={0.6} />
      <GrapefruitWedge position={[1.4, 0.8, 0.8]} rotation={[-0.6, -0.2, 0.8]} scale={0.75} tumbleSpeed={0.5} />
    </group>
  );
}
