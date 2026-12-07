// Writes out/THIRD-PARTY-LICENSES.txt for an app: every package whose code is bundled inside
// it, with its licence text, for the About screen and the installer. Electron itself is
// included too.
//
// It runs after each app build (see the app's "build" script), from the app's folder:
//   node ../../scripts/write-third-party-licences.mjs
//
// It reads the bundled-packages.json files the build writes into out/main, out/preload and
// out/renderer (scripts/bundled-packages-plugin.ts). It fails when a bundled package has no
// licence text, or a licence Cairn can't ship, so nothing is left out silently.

import { existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, join } from 'node:path';
import { isAllowedLicence } from './check-licences.mjs';

const appDir = process.cwd();
const outDir = join(appDir, 'out');

function readJson(path) {
  return JSON.parse(readFileSync(path, 'utf8'));
}

function bundledPackages() {
  if (!existsSync(outDir)) {
    throw new Error(`No build found in ${outDir}. Build the app first.`);
  }
  const lists = readdirSync(outDir, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => join(outDir, entry.name, 'bundled-packages.json'))
    .filter((path) => existsSync(path));
  if (lists.length === 0) {
    throw new Error(
      `No bundled-packages.json in ${outDir}. Is bundledPackages() in electron.vite.config.ts?`,
    );
  }
  const byKey = new Map();
  for (const list of lists) {
    for (const p of readJson(list)) byKey.set(`${p.name}@${p.version}`, p);
  }
  return [...byKey.values()];
}

function electronPackage() {
  const require = createRequire(join(appDir, 'package.json'));
  const dir = dirname(require.resolve('electron/package.json'));
  const { name, version } = readJson(join(dir, 'package.json'));
  return { name, version, dir };
}

function licenceText(dir) {
  const file = readdirSync(dir).find((name) => /^(licen[cs]e|copying)(\.(md|txt))?$/i.test(name));
  return file ? readFileSync(join(dir, file), 'utf8').trim() : null;
}

function main() {
  const app = readJson(join(appDir, 'package.json'));
  const packages = [...bundledPackages(), electronPackage()].sort((a, b) =>
    a.name.localeCompare(b.name),
  );

  const problems = [];
  const sections = [];
  for (const p of packages) {
    const licence = readJson(join(p.dir, 'package.json')).license ?? '';
    const text = licenceText(p.dir);
    if (!isAllowedLicence(licence)) {
      problems.push(`${p.name} ${p.version}: licence "${licence || 'none given'}"`);
    }
    if (!text) problems.push(`${p.name} ${p.version}: no licence file in ${p.dir}`);
    sections.push(`${p.name} ${p.version}\nLicence: ${licence}\n\n${text ?? ''}`);
  }

  if (problems.length > 0) {
    console.error(
      `Can't write the third-party licences file:\n  ${problems.join('\n  ')}\n` +
        'Every package bundled in the app needs a permissive licence and its licence text.',
    );
    process.exitCode = 1;
    return;
  }

  const rule = '='.repeat(78);
  const header =
    `${app.productName ?? app.name} ${app.version}: third-party software\n\n` +
    `${app.productName ?? app.name} includes the software listed below, under its own licence.\n` +
    'Electron also includes Chromium and other components; their licences are in\n' +
    'LICENSES.chromium.html next to the app.\n';
  const body = sections.map((s) => `${rule}\n${s}\n`).join('\n');
  const target = join(outDir, 'THIRD-PARTY-LICENSES.txt');
  writeFileSync(target, `${header}\n${body}`);
  console.log(`Wrote ${packages.length} third-party licences to ${target}`);
}

try {
  main();
} catch (error) {
  console.error(error instanceof Error ? error.message : error);
  process.exitCode = 1;
}
