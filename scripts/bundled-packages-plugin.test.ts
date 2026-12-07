import { describe, expect, it } from 'vitest';
import { packageDirOf } from './bundled-packages-plugin';

describe('packageDirOf', () => {
  it('finds a package in pnpm’s layout', () => {
    expect(
      packageDirOf('/repo/node_modules/.pnpm/react@19.3.1/node_modules/react/cjs/react.js'),
    ).toBe('/repo/node_modules/.pnpm/react@19.3.1/node_modules/react');
  });

  it('keeps the scope of a scoped package', () => {
    expect(packageDirOf('/repo/node_modules/@scope/name/dist/index.js')).toBe(
      '/repo/node_modules/@scope/name',
    );
  });

  it('works with Windows paths, folder names with spaces and query strings', () => {
    expect(packageDirOf('C:\\My Code\\cairn\\node_modules\\scheduler\\index.js?commonjs')).toBe(
      'C:/My Code/cairn/node_modules/scheduler',
    );
  });

  it('ignores the app’s own code and the workspace packages', () => {
    expect(packageDirOf('/repo/apps/fieldfare/src/main/index.ts')).toBeNull();
    expect(packageDirOf('/repo/packages/ui/src/themes.ts')).toBeNull();
  });

  it('ignores the marker for Vite’s own helper modules', () => {
    expect(packageDirOf('\0vite/preload-helper')).toBeNull();
  });
});
