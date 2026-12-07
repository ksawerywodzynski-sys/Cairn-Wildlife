// Claude Code hook, run when Claude is about to stop (Stop).
// Runs pnpm check. If it fails, Claude is told to fix the failures before stopping.
// When the hook input says a stop hook is already active, it lets Claude stop, so it can
// never loop forever.

import { spawnSync } from 'node:child_process';

let raw = '';
process.stdin.setEncoding('utf8');
process.stdin.on('data', (chunk) => {
  raw += chunk;
});
process.stdin.on('end', () => {
  let input = {};
  try {
    input = JSON.parse(raw);
  } catch {
    // No readable input: still run the check.
  }
  if (input.stop_hook_active) process.exit(0);

  const projectDir = process.env.CLAUDE_PROJECT_DIR || input.cwd || process.cwd();
  const result = spawnSync('pnpm', ['check'], {
    cwd: projectDir,
    encoding: 'utf8',
    shell: process.platform === 'win32', // pnpm is a .cmd file on Windows
    timeout: 10 * 60_000,
    maxBuffer: 32 * 1024 * 1024,
  });
  if (result.status === 0) process.exit(0);

  const output = `${result.stdout ?? ''}\n${result.stderr ?? ''}`.trim();
  const tail = output.length > 6000 ? `…\n${output.slice(-6000)}` : output;
  process.stdout.write(
    JSON.stringify({
      decision: 'block',
      reason: `pnpm check failed. Fix the cause before stopping (don't turn off a test or rule), then run pnpm check again.\n\n${tail || result.error?.message || 'No output.'}`,
    }),
  );
  process.exit(0);
});
