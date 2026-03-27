import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { join } from 'path';

export default defineConfig({
  plugins: [react()],
  root: process.cwd(), 
  base: './',
  resolve: {
    alias: {
      'src': join(__dirname, 'src')
    }
  },
  build: {
    outDir: '.vite/renderer/main_window',
  },
  server: {
    fs: {
      allow: ['..']
    }
  }
});