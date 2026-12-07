import { join } from 'node:path';
import { _electron as electron, expect, test } from '@playwright/test';

const appDir = join(__dirname, '..');

// Chromium refuses to start its own sandbox when run as the root user on Linux, which only
// happens in some cloud test machines. Windows and normal Linux users keep the sandbox.
const extraArgs = process.platform === 'linux' && process.getuid?.() === 0 ? ['--no-sandbox'] : [];

test('Fieldfare Lab opens a window with its name and the security settings on', async () => {
  const app = await electron.launch({ args: [...extraArgs, appDir] });
  try {
    const page = await app.firstWindow();
    await expect(page).toHaveTitle('Fieldfare Lab');
    await expect(page.getByRole('heading', { name: 'Fieldfare Lab' })).toBeVisible();
    await expect(page.getByText(/^Version \d+\.\d+\.\d+/)).toBeVisible();

    // The window can't reach Node.js; it only has the small preload API.
    const reach = await page.evaluate(() => ({
      require: typeof (globalThis as { require?: unknown }).require,
      process: typeof (globalThis as { process?: unknown }).process,
      cairn: typeof window.cairn?.app?.info,
    }));
    expect(reach).toEqual({ require: 'undefined', process: 'undefined', cairn: 'function' });

    // getLastWebPreferences is not in Electron's published types. If a future Electron
    // removes it, this test fails loudly rather than passing without checking.
    const prefs = await app.evaluate(({ BrowserWindow }) => {
      const contents = BrowserWindow.getAllWindows()[0]?.webContents as unknown as {
        getLastWebPreferences(): Record<string, unknown>;
      };
      const p = contents.getLastWebPreferences();
      return {
        contextIsolation: p.contextIsolation,
        sandbox: p.sandbox,
        nodeIntegration: p.nodeIntegration,
      };
    });
    expect(prefs).toEqual({ contextIsolation: true, sandbox: true, nodeIntegration: false });
  } finally {
    await app.close();
  }
});

test('the theme picker switches between the four themes', async () => {
  const app = await electron.launch({ args: [...extraArgs, appDir] });
  try {
    const page = await app.firstWindow();
    const html = page.locator('html');
    await expect(html).toHaveAttribute('data-theme', 'graphite');
    const choices = [
      ['Bone', 'bone'],
      ['Moss', 'moss'],
      ['Peat', 'peat'],
      ['Graphite', 'graphite'],
    ] as const;
    for (const [label, name] of choices) {
      await page.getByLabel('Theme').selectOption({ label });
      await expect(html).toHaveAttribute('data-theme', name);
    }
  } finally {
    await app.close();
  }
});
