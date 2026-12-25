import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFile } from 'node:child_process';
import { mkdtemp, mkdir, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { promisify } from 'node:util';

const run = promisify(execFile);
const script = path.join(path.dirname(fileURLToPath(import.meta.url)), 'check-refs.mjs');

test('passes on valid skill and subskill frontmatter', async () => {
  const dir = await mkdtemp(path.join(tmpdir(), 'ux-refs-'));
  try {
    await mkdir(path.join(dir, 'skills', 'hero-section'), { recursive: true });
    await mkdir(path.join(dir, 'references'));
    await writeFile(path.join(dir, 'references', 'tokens.md'), '# Tokens\n');
    await writeFile(path.join(dir, 'SKILL.md'), '---\nname: suite\ndescription: Demo.\n---\n`skills/hero-section/SKILL.md`\n');
    await writeFile(path.join(dir, 'skills', 'hero-section', 'SKILL.md'), '---\nname: hero-section\ndescription: Hero.\n---\n`../../references/tokens.md`\n');
    const { stdout } = await run('node', [script, dir]);
    assert.match(stdout, /No failures/);
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
});

test('fails on non-standard key and bare subskill path', async () => {
  const dir = await mkdtemp(path.join(tmpdir(), 'ux-refs-bad-'));
  try {
    await mkdir(path.join(dir, 'skills', 'hero-section'), { recursive: true });
    await writeFile(path.join(dir, 'SKILL.md'), '---\nname: suite\ndescription: Demo.\nversion: 1.0.0\n---\n');
    await writeFile(path.join(dir, 'skills', 'hero-section', 'SKILL.md'), '---\nname: wrong\ndescription: Hero.\n---\n`references/tokens.md`\n');
    await assert.rejects(run('node', [script, dir]), (err) => {
      assert.match(err.stdout, /non-standard frontmatter key "version"/);
      assert.match(err.stdout, /frontmatter name must match folder/);
      assert.match(err.stdout, /use \.\.\/\.\.\/ relative path/);
      return true;
    });
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
});
