import { defineConfig } from 'vitest/config';

// Logic tests sit next to the code: packages/*/src/**/*.test.ts, apps/*/src/**/*.test.ts
// and scripts/**/*.test.ts.
// Tests that click through the app (*.e2e.ts) run with Playwright instead: pnpm test:app.
export default defineConfig({
  test: {
    include: ['packages/*/src/**/*.test.ts', 'apps/*/src/**/*.test.ts', 'scripts/**/*.test.ts'],
  },
});
