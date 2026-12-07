// Claude Code hook, run after each edit (PostToolUse).
// Formats the edited file with Biome: code, CSS and JSON only, never Markdown (Biome's
// Markdown formatter breaks the header of agent and command files). It never blocks:
// whatever happens, it exits quietly so Claude can carry on.

import { spawnSync } from 'node:child_process';
import { createRequire } from 'node:module';
import { extname, join } from 'node:path';

const formatted = new Set([
  '.js',
  '.jsx',
  '.mjs',
  '.cjs',
  '.ts',
  '.tsx',
  '.mts',
  '.cts',
  '.json',
  '.jsonc',
  '.css',
]);

let raw = '';
process.stdin.setEncoding('utf8');
process.stdin.on('data', (chunk) => {
  raw += chunk;
});
process.stdin.on('end', () => {
  try {
    const input = JSON.parse(raw);
    const file = input?.tool_input?.file_path;
    if (!file || !formatted.has(extname(file).toLowerCase())) return;
    const projectDir = process.env.CLAUDE_PROJECT_DIR || input.cwd || process.cwd();
    const require = createRequire(join(projectDir, 'package.json'));
    const biome = require.resolve('@biomejs/biome/bin/biome');
    spawnSync(process.execPath, [biome, 'format', '--write', '--no-errors-on-unmatched', file], {
      cwd: projectDir,
      stdio: 'ignore',
      timeout: 20_000,
    });
  } catch {
    // Never block an edit because formatting failed; pnpm check will catch it later.
  }
});
