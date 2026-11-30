import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ command }) => ({
  plugins: [react()],
  // Project-site base path is required on GitHub Pages; local dev stays at /.
  base: command === 'build' ? '/my-frontend-project/' : '/',
}));
