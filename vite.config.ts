import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

// The site is served from the root of https://sofisokolova.github.io/ (a GitHub Pages user site).
export default defineConfig({
  base: '/',
  plugins: [react()],
});
