import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'

const src = (path: string): string => fileURLToPath(new URL(`../packages/${path}`, import.meta.url))

// Test the sources, so no build is needed first.
export default defineConfig({
  resolve: {
    alias: {
      '@anil-labs/file-picker-core/styles.css': src('core/src/styles.css'),
      '@anil-labs/file-picker-core': src('core/src/index.ts'),
      '@anil-labs/file-picker-react': src('react/src/index.ts'),
    },
    dedupe: ['react', 'react-dom'],
  },
})
