import { defineConfig } from 'vite';

export default defineConfig({
  build: {
    rollupOptions: {
      external: [
        'electron',
        '@nestjs/core',
        '@nestjs/common',
        '@nestjs/platform-express',
        'rxjs',
        'sqlite3', 
        'typeorm'
      ],
    },
  },
});