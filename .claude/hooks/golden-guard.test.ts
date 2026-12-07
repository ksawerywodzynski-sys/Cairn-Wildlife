import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
// @ts-expect-error: a plain JavaScript hook without type declarations
import { goldenBlockReason, isGoldenFile } from './golden-guard.mjs';

const project = join('/', 'home', 'owner', 'My Code', 'cairn');
const golden = join(project, 'test-data', 'golden');

const edit = (tool: string, file_path: string) => ({ tool_name: tool, tool_input: { file_path } });
const shell = (tool: string, command: string) => ({ tool_name: tool, tool_input: { command } });

describe('isGoldenFile', () => {
  it('finds files inside test-data/golden, by full or relative path', () => {
    expect(isGoldenFile(join(golden, 'README.md'), project)).toBe(true);
    expect(isGoldenFile('test-data/golden/camera-grid/answers.csv', project)).toBe(true);
    expect(isGoldenFile(golden, project)).toBe(true);
  });

  it('leaves other files alone, including look-alike names', () => {
    expect(isGoldenFile(join(project, 'docs', 'plan.md'), project)).toBe(false);
    expect(isGoldenFile(join(project, 'test-data', 'golden-notes.md'), project)).toBe(false);
    expect(isGoldenFile(join(project, 'test-data', 'golden', '..', 'other.csv'), project)).toBe(
      false,
    );
    expect(isGoldenFile(undefined, project)).toBe(false);
  });
});

describe('goldenBlockReason', () => {
  it.each(['Edit', 'Write', 'MultiEdit'])('blocks %s on golden data', (tool) => {
    expect(goldenBlockReason(edit(tool, join(golden, 'README.md')), project)).toMatch(
      /Only the owner changes golden data/,
    );
  });

  it('allows edits elsewhere', () => {
    expect(goldenBlockReason(edit('Edit', join(project, 'README.md')), project)).toBeNull();
  });

  it.each([
    ['Bash', 'rm -rf test-data/golden/camera-grid'],
    ['Bash', 'mv test-data/golden/a.csv /tmp/'],
    ['Bash', "sed -i 's/24/25/' test-data/golden/camera-grid/answers.csv"],
    ['Bash', 'echo 25 > test-data/golden/camera-grid/answers.csv'],
    ['Bash', 'echo 25 >>"test-data/golden/a.csv"'],
    ['Bash', 'cd x && git checkout -- test-data/golden'],
    ['PowerShell', 'Remove-Item -Recurse test-data\\golden\\camera-grid'],
    ['PowerShell', 'Set-Content test-data\\golden\\README.md "new"'],
  ])('blocks a %s command that changes golden data: %s', (tool, command) => {
    expect(goldenBlockReason(shell(tool, command), project)).toMatch(/golden/);
  });

  it.each([
    ['Bash', 'cat test-data/golden/camera-grid/answers.csv'],
    ['Bash', 'ls -la test-data/golden 2>/dev/null'],
    ['Bash', 'git status test-data/golden'],
    ['Bash', 'rm -rf apps/fieldfare/out'],
    ['Bash', 'pnpm check >/dev/null && git commit -m "Never edit test-data/golden"'],
    ['PowerShell', 'Get-Content test-data\\golden\\README.md'],
  ])('allows a %s command that only reads, or works elsewhere: %s', (tool, command) => {
    expect(goldenBlockReason(shell(tool, command), project)).toBeNull();
  });

  it('allows other tools', () => {
    expect(
      goldenBlockReason({ tool_name: 'Read', tool_input: { file_path: golden } }, project),
    ).toBeNull();
  });
});
