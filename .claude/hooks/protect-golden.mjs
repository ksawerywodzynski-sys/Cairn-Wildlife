// Claude Code hook, run before every edit and command (PreToolUse).
// Blocks anything that would change test-data/golden/, with a clear message.
// Exit code 2 tells Claude Code to stop the action and show the message to Claude.

import { goldenBlockReason } from './golden-guard.mjs';

let raw = '';
process.stdin.setEncoding('utf8');
process.stdin.on('data', (chunk) => {
  raw += chunk;
});
process.stdin.on('end', () => {
  let input;
  try {
    input = JSON.parse(raw);
  } catch {
    process.exit(0); // Nothing readable to check.
  }
  const projectDir = process.env.CLAUDE_PROJECT_DIR || input.cwd || process.cwd();
  const reason = goldenBlockReason(input, projectDir);
  if (reason) {
    process.stderr.write(`${reason}\n`);
    process.exit(2);
  }
  process.exit(0);
});
