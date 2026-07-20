import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  assetsInclude: ['**/*.glb', '**/*.gltf', '**/*.hdr', '**/*.png'],
  server: {
    fs: {
      // Allow serving files from the project root (for 11.png–14.png imports)
      allow: ['..'],
    },
  },
});
