import React, { useRef, useMemo, useEffect } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

const dummy = new THREE.Object3D();
const dummyMist = new THREE.Object3D();
const _up = new THREE.Vector3(0, 1, 0);
const _dir = new THREE.Vector3();

/**
 * SplashParticles — Instanced splash droplets + lingering mist layer.
 *
 * Fixed: Race condition between useEffect (sets isRunning=true) and useFrame
 * (was hiding mesh when isRunning=false). Now particles initialize matrices
 * offscreen and only become visible once the first active frame runs.
 *
 * Fixed: SphereGeometry radius was 1 (unit sphere), meaning instance scale
 * values ARE the actual world-space radius. This was correct but the initial
 * matrices weren't set, so all 55 unit spheres rendered at origin on mount.
 * Now we initialize all instances offscreen (y=-100) at mount time.
 */
export default function SplashParticles({ active = false, origin = [0, -1.2, 0] }) {
  const meshRef = useRef();
  const mistMeshRef = useRef();

  const isMobile = useMemo(() => typeof window !== 'undefined' && window.innerWidth < 768, []);
  const count = isMobile ? 25 : 55;
  const mistCount = isMobile ? 10 : 20;

  const particleDataRef = useRef({
    positions: [],
    velocities: [],
    baseSizes: [],
    activeTime: 0,
    isRunning: false,
    needsInit: false,
  });

  const mistDataRef = useRef({
    positions: [],
    velocities: [],
    sizes: [],
    activeTime: 0,
    isRunning: false,
    needsInit: false,
  });

  const sphereGeo = useMemo(() => new THREE.SphereGeometry(1, 16, 16), []);
  const mistGeo = useMemo(() => new THREE.SphereGeometry(1, 10, 10), []);

  // On mount: initialize all instance matrices to offscreen so nothing
  // renders as a giant pink sphere at origin
  useEffect(() => {
    if (meshRef.current) {
      for (let i = 0; i < count; i++) {
        dummy.position.set(0, -100, 0);
        dummy.scale.setScalar(0.001);
        dummy.updateMatrix();
        meshRef.current.setMatrixAt(i, dummy.matrix);
      }
      meshRef.current.instanceMatrix.needsUpdate = true;
      meshRef.current.visible = false;
    }
    if (mistMeshRef.current) {
      for (let j = 0; j < mistCount; j++) {
        dummyMist.position.set(0, -100, 0);
        dummyMist.scale.setScalar(0.001);
        dummyMist.updateMatrix();
        mistMeshRef.current.setMatrixAt(j, dummyMist.matrix);
      }
      mistMeshRef.current.instanceMatrix.needsUpdate = true;
      mistMeshRef.current.visible = false;
    }
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  // When active changes to true, prepare particle data. The actual
  // matrix initialization happens in useFrame on the NEXT frame to
  // avoid the race condition where useFrame runs before useEffect.
  useEffect(() => {
    if (active) {
      // --- Main droplets ---
      const p = particleDataRef.current;
      p.activeTime = 0;
      p.positions = [];
      p.velocities = [];
      p.baseSizes = [];

      for (let i = 0; i < count; i++) {
        p.positions.push(new THREE.Vector3(
          origin[0] + (Math.random() - 0.5) * 0.4,
          origin[1] + 0.1,
          origin[2] + (Math.random() - 0.5) * 0.4
        ));

        const angle = Math.random() * Math.PI * 2;
        const speed = 2.5 + Math.random() * 3.5;
        p.velocities.push(new THREE.Vector3(
          Math.cos(angle) * speed * 0.75,
          3.2 + Math.random() * 2.8,
          Math.sin(angle) * speed * 0.75
        ));

        // Size distribution: 70% tiny, 20% medium, 10% large blobs
        const r = Math.random();
        let size;
        if (r < 0.7) size = 0.02 + Math.random() * 0.03;
        else if (r < 0.9) size = 0.05 + Math.random() * 0.05;
        else size = 0.10 + Math.random() * 0.08;
        p.baseSizes.push(size);
      }
      p.isRunning = true;
      p.needsInit = true;

      // --- Mist layer ---
      const m = mistDataRef.current;
      m.activeTime = 0;
      m.positions = [];
      m.velocities = [];
      m.sizes = [];

      for (let j = 0; j < mistCount; j++) {
        m.positions.push(new THREE.Vector3(
          origin[0] + (Math.random() - 0.5) * 0.5,
          origin[1] + 0.2,
          origin[2] + (Math.random() - 0.5) * 0.5
        ));

        const angle = Math.random() * Math.PI * 2;
        const speed = 0.8 + Math.random() * 1.2;
        m.velocities.push(new THREE.Vector3(
          Math.cos(angle) * speed * 0.5,
          1.0 + Math.random() * 1.5,
          Math.sin(angle) * speed * 0.5
        ));
        m.sizes.push(0.015 + Math.random() * 0.02);
      }
      m.isRunning = true;
      m.needsInit = true;
    } else {
      particleDataRef.current.isRunning = false;
      mistDataRef.current.isRunning = false;
    }
  }, [active, count, mistCount, origin]);

  useFrame((_, delta) => {
    const safeDelta = Math.min(delta, 0.05);

    // --- Main Droplets ---
    if (meshRef.current) {
      const p = particleDataRef.current;

      if (p.isRunning && p.positions.length === count) {
        // First active frame: place instances at initial positions
        if (p.needsInit) {
          for (let i = 0; i < count; i++) {
            dummy.position.copy(p.positions[i]);
            dummy.scale.setScalar(p.baseSizes[i]);
            dummy.updateMatrix();
            meshRef.current.setMatrixAt(i, dummy.matrix);
          }
          meshRef.current.instanceMatrix.needsUpdate = true;
          meshRef.current.visible = true;
          if (meshRef.current.material) {
            meshRef.current.material.opacity = 0.9;
          }
          p.needsInit = false;
        }

        p.activeTime += safeDelta;
        const duration = 1.4;

        if (p.activeTime <= duration) {
          const lifeFrac = p.activeTime / duration;
          if (meshRef.current.material) {
            meshRef.current.material.opacity = THREE.MathUtils.lerp(0.9, 0, lifeFrac);
          }

          const gravity = -10.5;

          for (let i = 0; i < count; i++) {
            p.velocities[i].y += gravity * safeDelta;
            p.positions[i].addScaledVector(p.velocities[i], safeDelta);

            dummy.position.copy(p.positions[i]);

            // Motion stretching along velocity direction
            const spd = p.velocities[i].length();
            const stretchY = p.baseSizes[i] * (1.0 + spd * 0.15);
            const stretchXZ = p.baseSizes[i] * (1.0 / (1.0 + spd * 0.06));
            dummy.scale.set(stretchXZ, stretchY, stretchXZ);

            // Orient along velocity
            if (spd > 0.5) {
              _dir.copy(p.velocities[i]).normalize();
              dummy.quaternion.setFromUnitVectors(_up, _dir);
            }

            dummy.updateMatrix();
            meshRef.current.setMatrixAt(i, dummy.matrix);
          }

          meshRef.current.instanceMatrix.needsUpdate = true;
        } else {
          // Animation finished — hide and park offscreen
          p.isRunning = false;
          for (let i = 0; i < count; i++) {
            dummy.position.set(0, -100, 0);
            dummy.scale.setScalar(0.001);
            dummy.updateMatrix();
            meshRef.current.setMatrixAt(i, dummy.matrix);
          }
          meshRef.current.instanceMatrix.needsUpdate = true;
          meshRef.current.visible = false;
        }
      }
    }

    // --- Mist Layer ---
    if (mistMeshRef.current) {
      const m = mistDataRef.current;

      if (m.isRunning && m.positions.length === mistCount) {
        if (m.needsInit) {
          for (let j = 0; j < mistCount; j++) {
            dummyMist.position.copy(m.positions[j]);
            dummyMist.scale.setScalar(m.sizes[j]);
            dummyMist.updateMatrix();
            mistMeshRef.current.setMatrixAt(j, dummyMist.matrix);
          }
          mistMeshRef.current.instanceMatrix.needsUpdate = true;
          mistMeshRef.current.visible = true;
          if (mistMeshRef.current.material) {
            mistMeshRef.current.material.opacity = 0.35;
          }
          m.needsInit = false;
        }

        m.activeTime += safeDelta;
        const duration = 2.2;

        if (m.activeTime <= duration) {
          const lifeFrac = m.activeTime / duration;
          if (mistMeshRef.current.material) {
            mistMeshRef.current.material.opacity = THREE.MathUtils.lerp(0.35, 0, lifeFrac);
          }

          const mistGrav = -2.5;
          for (let j = 0; j < mistCount; j++) {
            m.velocities[j].y += mistGrav * safeDelta;
            m.positions[j].addScaledVector(m.velocities[j], safeDelta);

            dummyMist.position.copy(m.positions[j]);
            dummyMist.scale.setScalar(m.sizes[j]);
            dummyMist.updateMatrix();
            mistMeshRef.current.setMatrixAt(j, dummyMist.matrix);
          }
          mistMeshRef.current.instanceMatrix.needsUpdate = true;
        } else {
          m.isRunning = false;
          for (let j = 0; j < mistCount; j++) {
            dummyMist.position.set(0, -100, 0);
            dummyMist.scale.setScalar(0.001);
            dummyMist.updateMatrix();
            mistMeshRef.current.setMatrixAt(j, dummyMist.matrix);
          }
          mistMeshRef.current.instanceMatrix.needsUpdate = true;
          mistMeshRef.current.visible = false;
        }
      }
    }
  });

  return (
    <group>
      {/* Main Splash Droplets — meshPhysicalMaterial with transmission for liquid look */}
      <instancedMesh ref={meshRef} args={[sphereGeo, undefined, count]} frustumCulled={false}>
        <meshPhysicalMaterial
          color="#ec4899"
          transmission={0.85}
          roughness={0.1}
          thickness={0.25}
          ior={1.33}
          envMapIntensity={1.5}
          transparent
          opacity={0}
          depthWrite={false}
        />
      </instancedMesh>

      {/* Lingering Fine Mist Spray Layer */}
      <instancedMesh ref={mistMeshRef} args={[mistGeo, undefined, mistCount]} frustumCulled={false}>
        <meshStandardMaterial
          color="#f9a8d4"
          transparent
          opacity={0}
          roughness={0.5}
          depthWrite={false}
        />
      </instancedMesh>
    </group>
  );
}
