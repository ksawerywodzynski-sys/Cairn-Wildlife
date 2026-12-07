import { defineConfig } from '@playwright/test';

// Tests that open the real Fieldfare Lab window. Build first: pnpm test:app does both.
export default defineConfig({
  testDir: './tests',
  testMatch: '*.e2e.ts',
  timeout: 60_000,
  workers: 1,
  reporter: process.env.CI ? 'github' : 'list',
});
