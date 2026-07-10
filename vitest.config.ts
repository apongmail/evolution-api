import { resolve } from 'path';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  resolve: {
    alias: {
      '@api': resolve(__dirname, 'src/api'),
      '@cache': resolve(__dirname, 'src/cache'),
      '@config': resolve(__dirname, 'src/config'),
      '@exceptions': resolve(__dirname, 'src/exceptions'),
      '@libs': resolve(__dirname, 'src/libs'),
      '@utils': resolve(__dirname, 'src/utils'),
      '@validate': resolve(__dirname, 'src/validate'),
    },
  },
  test: {
    include: ['test/**/*.test.ts'],
  },
});
