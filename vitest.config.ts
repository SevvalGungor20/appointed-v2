import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vitest/config'

/** Birim ve API testleri. Firebase testleri emülatör ister, ayrı komutla çalışır: npm run test:firebase */
export default defineConfig({
  resolve: {
    alias: {
      '#shared': fileURLToPath(new URL('./shared', import.meta.url)),
      '~': fileURLToPath(new URL('./app', import.meta.url)),
    },
  },
  test: { include: ['api/**/*.test.ts', 'tests/**/*.test.ts'] },
})
