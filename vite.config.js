import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Configuration Vite : plugin React + port du serveur de développement
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
  },
});
