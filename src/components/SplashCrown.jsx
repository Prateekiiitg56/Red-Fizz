import React, { useRef, useMemo, useEffect } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

/**
 * SplashCrown — 12-spike liquid impact crown ring.
 *
 * Fixed: The previous version iterated crownGroupRef.current.children and
 * tried child.material.opacity, but each child is a <group> (not a mesh),
 * so child.material was undefined. Now we collect refs to the actual mesh
 * materials via a flat array and update them directly.
 */
export default function SplashCrown({ active = false, origin = [0, -1.28, 0] }) {
  const crownGroupRef = useRef();
  const materialsRef = useRef([]); // Flat array of all meshPhysicalMaterial refs

  const numSpikes = 12;
  const radius = 0.95;

  const animRef = useRef({ time: 0, isRunning: false });

  const spikes = useMemo(() => {
    const arr = [];
    for (let i = 0; i < numSpikes; i++) {
      const angle = (i / numSpikes) * Math.PI * 2;
      arr.push({
        x: Math.cos(angle) * radius,
        z: Math.sin(angle) * radius,
        rotY: -angle,
        rotZ: -0.25,
        scaleVariance: 0.8 + Math.random() * 0.5,
      });
    }
    return arr;
  }, []);

  useEffect(() => {
    if (active) {
      animRef.current = { time: 0, isRunning: true };
      if (crownGroupRef.current) {
        crownGroupRef.current.visible = true;
      }
    }
  }, [active]);

  useFrame((_, delta) => {
    if (!animRef.current.isRunning || !crownGroupRef.current) return;
    const safeDelta = Math.min(delta, 0.05);

    animRef.current.time += safeDelta;
    const t = animRef.current.time;

    const expandTime = 0.12;
    const fadeTime = 0.35;
    const totalTime = expandTime + fadeTime;

    // Get the spike group children (each is a <group> with position/rotation)
    const spikeGroups = crownGroupRef.current.children;

    if (t <= expandTime) {
      const progress = t / expandTime;
      const scaleY = THREE.MathUtils.lerp(0, 1.2, Math.sin(progress * Math.PI * 0.5));
      const scaleXZ = THREE.MathUtils.lerp(0.2, 1.0, progress);

      spikeGroups.forEach((grp, i) => {
        if (i >= spikes.length) return;
        const v = spikes[i].scaleVariance;
        grp.scale.set(scaleXZ * v, scaleY * v, scaleXZ * v);
      });

      // Set opacity on all collected material refs
      materialsRef.current.forEach(mat => {
        if (mat) mat.opacity = 0.9;
      });
    } else if (t <= totalTime) {
      const progress = (t - expandTime) / fadeTime;
      const scaleY = THREE.MathUtils.lerp(1.2, 0.05, progress * progress);
      const opacity = THREE.MathUtils.lerp(0.9, 0, progress);

      spikeGroups.forEach((grp, i) => {
        if (i >= spikes.length) return;
        const v = spikes[i].scaleVariance;
        grp.scale.set(1.0 * v, scaleY * v, 1.0 * v);
      });

      materialsRef.current.forEach(mat => {
        if (mat) mat.opacity = opacity;
      });
    } else {
      animRef.current.isRunning = false;
      crownGroupRef.current.visible = false;
    }
  });

  // Collect material refs from all cone and sphere meshes
  const addMaterialRef = (el) => {
    if (el && el.material && !materialsRef.current.includes(el.material)) {
      materialsRef.current.push(el.material);
    }
  };

  return (
    <group ref={crownGroupRef} position={origin} visible={false}>
      {spikes.map((spike, i) => (
        <group key={i} position={[spike.x, 0, spike.z]} rotation={[0, spike.rotY, spike.rotZ]}>
          {/* Tapered liquid cone spike */}
          <mesh ref={addMaterialRef} position={[0, 0.35, 0]}>
            <coneGeometry args={[0.07, 0.7, 16]} />
            <meshPhysicalMaterial
              color="#ec4899"
              transmission={0.88}
              thickness={0.3}
              roughness={0.08}
              ior={1.33}
              envMapIntensity={1.5}
              transparent
              opacity={0.9}
            />
          </mesh>

          {/* Droplet tip on spike top */}
          <mesh ref={addMaterialRef} position={[0, 0.72, 0]}>
            <sphereGeometry args={[0.045, 12, 12]} />
            <meshPhysicalMaterial
              color="#f472b6"
              transmission={0.9}
              thickness={0.2}
              roughness={0.05}
              ior={1.33}
              transparent
              opacity={0.9}
            />
          </mesh>
        </group>
      ))}
    </group>
  );
}
