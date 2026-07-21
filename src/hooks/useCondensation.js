import { useMemo } from 'react';
import * as THREE from 'three';

/**
 * useCondensation — Procedurally generates a water droplet normal map
 * to simulate realistic condensation without loading large external textures.
 */
export default function useCondensation() {
  const texture = useMemo(() => {
    const isMobile = typeof window !== 'undefined' &&
      (window.innerWidth <= 768 || window.matchMedia('(pointer: coarse)').matches);
    
    // Mobile: much smaller texture, fewer droplets (detail invisible at screen size)
    const size = isMobile ? 256 : 512;
    const canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d');

    // Fill with flat normal map color (neutral Z-up: RGB 128, 128, 255)
    ctx.fillStyle = 'rgb(128, 128, 255)';
    ctx.fillRect(0, 0, size, size);

    const imgData = ctx.getImageData(0, 0, size, size);
    const data = imgData.data;

    // Generate random droplets (reduced count on mobile)
    const numDroplets = isMobile ? 150 : 1200;
    const droplets = [];

    for (let i = 0; i < numDroplets; i++) {
      droplets.push({
        x: Math.random() * size,
        y: Math.random() * size,
        r: 1.5 + Math.random() * 3.5, // Tiny droplets
        intensity: 0.6 + Math.random() * 0.4
      });
    }

    // Add a few larger droplets
    const numLargeDroplets = isMobile ? 10 : 40;
    for (let i = 0; i < numLargeDroplets; i++) {
      droplets.push({
        x: Math.random() * size,
        y: Math.random() * size,
        r: 5.0 + Math.random() * 4.0,
        intensity: 0.9
      });
    }

    // Render droplets as hemispherical normal bumps
    droplets.forEach(drop => {
      const xStart = Math.max(0, Math.floor(drop.x - drop.r));
      const xEnd = Math.min(size - 1, Math.ceil(drop.x + drop.r));
      const yStart = Math.max(0, Math.floor(drop.y - drop.r));
      const yEnd = Math.min(size - 1, Math.ceil(drop.y + drop.r));

      for (let y = yStart; y <= yEnd; y++) {
        for (let x = xStart; x <= xEnd; x++) {
          const dx = x - drop.x;
          const dy = y - drop.y;
          const distSq = dx * dx + dy * dy;
          const rSq = drop.r * drop.r;

          if (distSq < rSq) {
            const dist = Math.sqrt(distSq);
            // Hemispherical height
            const nx = (dx / drop.r) * drop.intensity;
            const ny = (dy / drop.r) * drop.intensity;
            const nz = Math.sqrt(Math.max(0, 1 - nx * nx - ny * ny));

            // Map normal to RGB
            const r = Math.floor((nx * 0.5 + 0.5) * 255);
            const g = Math.floor((ny * 0.5 + 0.5) * 255);
            const b = Math.floor((nz * 0.5 + 0.5) * 255);

            // Write to image data (blend with existing pixels, keeping the strongest bump)
            const idx = (y * size + x) * 4;
            // Simple overlay blend: if it deviates from flat 128, 128, 255, we overwrite
            if (dist < drop.r * 0.9) {
              data[idx] = r;
              data[idx + 1] = g;
              data[idx + 2] = b;
            }
          }
        }
      }
    });

    ctx.putImageData(imgData, 0, 0);

    // Create CanvasTexture
    const canvasTexture = new THREE.CanvasTexture(canvas);
    canvasTexture.wrapS = THREE.RepeatWrapping;
    canvasTexture.wrapT = THREE.RepeatWrapping;
    canvasTexture.repeat.set(2, 4); // Repeat texture for higher density
    canvasTexture.needsUpdate = true;

    return canvasTexture;
  }, []);

  return texture;
}
