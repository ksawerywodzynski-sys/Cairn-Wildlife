// The logic behind protect-golden.mjs, kept separate so it can be tested
// (golden-guard.test.ts). Golden data is the owner's answer key: only the owner changes it.

import { isAbsolute, relative, resolve } from 'node:path';

const editTools = new Set(['Edit', 'Write', 'MultiEdit', 'NotebookEdit']);
const shellTools = new Set(['Bash', 'PowerShell']);

/** Matches test-data/golden written with / or \ separators, in any letter case. */
const goldenPath = /test-data[\\/]+golden(?:[\\/]|\b|$)/i;

/**
 * Commands that create, change, move or delete files. Reading golden data (cat, ls, Get-Content,
 * the tests) stays allowed. This is a safety net, not a full shell parser: anything that looks
 * like it could write is blocked, and the owner can always do it by hand.
 */
const writeCommand = new RegExp(
  [
    String.raw`(^|[\s;&|(])(rm|rmdir|del|erase|rd|mv|move|ren|rename|cp|copy|xcopy|robocopy|touch|mkdir|md|truncate|tee|chmod|chown|ln|install|unzip|tar|dd|patch)(\s|$)`,
    String.raw`\bsed\s+(-[a-zA-Z]*i|--in-place)`,
    String.raw`\bperl\s+-[a-zA-Z]*i`,
    String.raw`\bgit\s+(rm|mv|checkout|restore|reset|clean|stash|apply|am|switch)\b`,
    String.raw`\b(Remove-Item|Move-Item|Copy-Item|Rename-Item|New-Item|Set-Content|Add-Content|Clear-Content|Out-File|Set-ItemProperty|Expand-Archive)\b`,
    String.raw`\b(writeFile|appendFile|unlink|rmSync|renameSync|copyFile|mkdirSync)`,
  ].join('|'),
  'i',
);

/**
 * Output sent into golden data, such as `echo 1 > test-data/golden/a.csv`. A `>` sending
 * output anywhere else (`pnpm check > log.txt`) is fine, even if golden data is mentioned.
 */
const redirectIntoGolden = /\d?>{1,2}\s*["']?[^\s"'|;&<>]*test-data[\\/]+golden/i;

/** True when the file path lies inside <projectDir>/test-data/golden. */
export function isGoldenFile(filePath, projectDir) {
  if (!filePath) return false;
  const full = isAbsolute(filePath) ? filePath : resolve(projectDir, filePath);
  const rel = relative(resolve(projectDir, 'test-data', 'golden'), full);
  return rel === '' || (!rel.startsWith('..') && !isAbsolute(rel));
}

/**
 * Decides whether a tool call would change golden data. Returns the reason to show, or null
 * when the call may go ahead.
 */
export function goldenBlockReason(input, projectDir) {
  const tool = input?.tool_name;
  const args = input?.tool_input ?? {};
  if (editTools.has(tool)) {
    const path = args.file_path ?? args.notebook_path;
    if (isGoldenFile(path, projectDir)) {
      return `Blocked: ${path} is golden data in test-data/golden/. Only the owner changes golden data. If a golden test fails, stop and tell the owner which answer differs.`;
    }
    return null;
  }
  if (shellTools.has(tool)) {
    const command = String(args.command ?? '');
    if (
      redirectIntoGolden.test(command) ||
      (goldenPath.test(command) && writeCommand.test(command))
    ) {
      return 'Blocked: this command looks like it would create, change, move or delete files in test-data/golden/. Only the owner changes golden data. Reading it is fine; ask the owner to make any change by hand.';
    }
  }
  return null;
}
