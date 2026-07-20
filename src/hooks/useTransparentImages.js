import { useState, useEffect } from 'react';

export default function useTransparentImages(srcs) {
  const [loadedSrcs, setLoadedSrcs] = useState({});

  useEffect(() => {
    let active = true;

    const processImages = async () => {
      const results = {};
      for (const src of srcs) {
        if (!active) return;
        try {
          const transparentDataUrl = await transparentize(src);
          results[src] = transparentDataUrl;
        } catch (err) {
          console.error(`Failed to transparentize ${src}:`, err);
          results[src] = src; // Fallback to original
        }
      }
      if (active) {
        setLoadedSrcs(results);
      }
    };

    processImages();

    return () => {
      active = false;
    };
  }, [JSON.stringify(srcs)]);

  return loadedSrcs;
}

function transparentize(src) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.src = src;
    img.onload = () => {
      try {
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');
        canvas.width = img.naturalWidth;
        canvas.height = img.naturalHeight;
        ctx.drawImage(img, 0, 0);

        const imgData = ctx.getImageData(0, 0, canvas.width, canvas.height);
        const data = imgData.data;
        const width = canvas.width;
        const height = canvas.height;

        const visited = new Uint8Array(width * height);
        const queue = [];
        const getIdx = (x, y) => y * width + x;

        // Check if pixel belongs to checkerboard pattern
        const isBgColor = (x, y) => {
          const idx = getIdx(x, y) * 4;
          const r = data[idx];
          const g = data[idx + 1];
          const b = data[idx + 2];
          const a = data[idx + 3];

          if (a === 0) return true; // Already transparent

          // White square check
          if (r >= 235 && g >= 235 && b >= 235) return true;

          // Gray square check (low saturation, medium-light intensity)
          const maxVal = Math.max(r, g, b);
          const minVal = Math.min(r, g, b);
          const saturation = maxVal - minVal;

          if (saturation < 15 && maxVal >= 175 && maxVal <= 235) {
            return true;
          }

          return false;
        };

        // Seed with all border pixels
        for (let x = 0; x < width; x++) {
          if (isBgColor(x, 0)) {
            const idx = getIdx(x, 0);
            queue.push(idx);
            visited[idx] = 1;
          }
          if (isBgColor(x, height - 1)) {
            const idx = getIdx(x, height - 1);
            if (!visited[idx]) {
              queue.push(idx);
              visited[idx] = 1;
            }
          }
        }

        for (let y = 0; y < height; y++) {
          if (isBgColor(0, y)) {
            const idx = getIdx(0, y);
            if (!visited[idx]) {
              queue.push(idx);
              visited[idx] = 1;
            }
          }
          if (isBgColor(width - 1, y)) {
            const idx = getIdx(width - 1, y);
            if (!visited[idx]) {
              queue.push(idx);
              visited[idx] = 1;
            }
          }
        }

        // BFS flood fill
        let head = 0;
        const dirs = [
          [0, 1], [0, -1], [1, 0], [-1, 0]
        ];

        while (head < queue.length) {
          const idx = queue[head++];
          const cx = idx % width;
          const cy = Math.floor(idx / width);

          const pIdx = idx * 4;
          data[pIdx + 3] = 0; // Transparent

          for (const [dx, dy] of dirs) {
            const nx = cx + dx;
            const ny = cy + dy;

            if (nx >= 0 && nx < width && ny >= 0 && ny < height) {
              const nIdx = getIdx(nx, ny);
              if (!visited[nIdx] && isBgColor(nx, ny)) {
                visited[nIdx] = 1;
                queue.push(nIdx);
              }
            }
          }
        }

        ctx.putImageData(imgData, 0, 0);
        resolve(canvas.toDataURL());
      } catch (err) {
        reject(err);
      }
    };
    img.onerror = (err) => reject(err);
  });
}
