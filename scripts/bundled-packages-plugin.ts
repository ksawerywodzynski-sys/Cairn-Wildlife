import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import type { Plugin } from 'vite';

export interface BundledPackage {
  name: string;
  version: string;
  /** Folder of the package on the computer that built the app. */
  dir: string;
}

/**
 * Finds the package folder a bundled file belongs to, from its path. Handles pnpm's layout
 * (node_modules/.pnpm/react@19.3.1/node_modules/react/index.js), scoped packages and Windows
 * paths. Returns null for the app's own code and the workspace packages.
 */
export function packageDirOf(moduleId: string): string | null {
  const path = moduleId.replace(/^\0/, '').replace(/\?.*$/, '').replaceAll('\\', '/');
  const marker = '/node_modules/';
  const at = path.lastIndexOf(marker);
  if (at === -1) return null;
  const rest = path.slice(at + marker.length).split('/');
  const nameParts = rest[0]?.startsWith('@') ? rest.slice(0, 2) : rest.slice(0, 1);
  if (nameParts.length === 0 || nameParts.some((part) => !part)) return null;
  return path.slice(0, at + marker.length) + nameParts.join('/');
}

/**
 * Writes bundled-packages.json next to each build's output: the packages whose code ended up
 * inside the app. scripts/write-third-party-licences.mjs turns it into the licences file.
 */
export function bundledPackages(): Plugin {
  return {
    name: 'cairn-bundled-packages',
    apply: 'build',
    generateBundle(_options, bundle) {
      const dirs = new Set<string>();
      for (const output of Object.values(bundle)) {
        if (output.type !== 'chunk') continue;
        for (const id of output.moduleIds) {
          const dir = packageDirOf(id);
          if (dir) dirs.add(dir);
        }
      }
      const packages: BundledPackage[] = [...dirs]
        .map((dir) => {
          const manifest = JSON.parse(readFileSync(join(dir, 'package.json'), 'utf8')) as {
            name: string;
            version: string;
          };
          return { name: manifest.name, version: manifest.version, dir };
        })
        .sort((a, b) => a.name.localeCompare(b.name));
      this.emitFile({
        type: 'asset',
        fileName: 'bundled-packages.json',
        source: `${JSON.stringify(packages, null, 2)}\n`,
      });
    },
  };
}
