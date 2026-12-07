// Licence check: fails when an installed package's licence would stop Cairn from being sold
// as closed-source software (GPL, AGPL, SSPL, non-commercial or unknown licences).
//
// Run it with: pnpm licence-check
//
// It asks pnpm for the licence of every installed package (pnpm licenses list --json),
// so it needs no extra package. A licence written as "A OR B" passes when either is
// allowed; "A AND B" passes only when both are.

import { execFileSync } from 'node:child_process';
import { pathToFileURL } from 'node:url';

/** Licences that let Cairn ship as a paid, closed-source product. */
const allowed = new Set([
  '0BSD',
  'Apache-2.0',
  'BlueOak-1.0.0',
  'BSD-2-Clause',
  'BSD-3-Clause',
  'CC0-1.0',
  'CC-BY-3.0', // attribution only, used for data files
  'CC-BY-4.0', // attribution only, used for data files (such as caniuse-lite)
  'ISC',
  'MIT',
  'MIT-0',
  'OFL-1.1', // fonts such as IBM Plex
  'Python-2.0',
  'Unlicense',
  'WTFPL',
  'Zlib',
]);

/**
 * Packages accepted despite their licence, each with the reason. Add one only when its code
 * never ships inside the apps, and say why.
 */
const exceptions = new Map([
  [
    'lightningcss',
    'MPL-2.0. A CSS tool Vite uses while building; its code never ships in the apps.',
  ],
  [
    'lightningcss-linux-x64-gnu',
    'MPL-2.0. The Linux part of lightningcss, a build tool; never ships in the apps.',
  ],
  [
    'lightningcss-linux-x64-musl',
    'MPL-2.0. The Linux part of lightningcss, a build tool; never ships in the apps.',
  ],
  [
    'lightningcss-win32-x64-msvc',
    'MPL-2.0. The Windows part of lightningcss, a build tool; never ships in the apps.',
  ],
  [
    'lightningcss-darwin-arm64',
    'MPL-2.0. The Mac part of lightningcss, a build tool; never ships in the apps.',
  ],
]);

/** True when a licence expression such as "(MIT OR Apache-2.0)" is allowed. */
export function isAllowedLicence(expression) {
  const text = String(expression ?? '')
    .trim()
    .replace(/^\((.*)\)$/, '$1')
    .trim();
  if (text === '' || /^(unknown|unlicensed|see license in)/i.test(text)) return false;
  if (/\s+OR\s+/i.test(text)) {
    return text.split(/\s+OR\s+/i).some((part) => isAllowedLicence(part));
  }
  if (/\s+AND\s+/i.test(text)) {
    return text.split(/\s+AND\s+/i).every((part) => isAllowedLicence(part));
  }
  return allowed.has(text);
}

function installedPackages() {
  // shell is needed on Windows, where pnpm is a .cmd file.
  const json = execFileSync('pnpm', ['licenses', 'list', '--json'], {
    encoding: 'utf8',
    maxBuffer: 64 * 1024 * 1024,
    shell: process.platform === 'win32',
  });
  const byLicence = JSON.parse(json);
  return Object.entries(byLicence).flatMap(([licence, packages]) =>
    packages.map((p) => ({ name: p.name, versions: p.versions, licence: p.license ?? licence })),
  );
}

function main() {
  const packages = installedPackages();
  const problems = [];
  const accepted = [];
  for (const p of packages) {
    if (isAllowedLicence(p.licence)) continue;
    const reason = exceptions.get(p.name);
    if (reason) accepted.push(`  ${p.name} ${p.versions.join(', ')}: ${reason}`);
    else problems.push(`  ${p.name} ${p.versions.join(', ')}: ${p.licence || 'no licence given'}`);
  }

  console.log(`Licence check: ${packages.length} installed packages checked.`);
  if (accepted.length > 0) {
    console.log(`Accepted exceptions (${accepted.length}):\n${accepted.join('\n')}`);
  }
  if (problems.length > 0) {
    console.error(
      `\nThese packages have a licence Cairn can't use, or none it can read (${problems.length}):\n` +
        `${problems.join('\n')}\n\n` +
        'Remove the package, find another with a permissive licence, or, only if its code never ' +
        'ships in the apps, add it to the exceptions in scripts/check-licences.mjs with the reason.',
    );
    process.exitCode = 1;
    return;
  }
  console.log('All licences are fine.');
}

// Run only when started as a script, not when a test imports it.
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main();
}
