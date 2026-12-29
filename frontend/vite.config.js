import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// /api ki saari requests backend (8080) par forward hoti hain
export default defineConfig({
  plugins: [react()],
  server: { port: 5173, proxy: { '/api': 'http://localhost:8080' } },
});
