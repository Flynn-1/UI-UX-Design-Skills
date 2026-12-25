import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFile } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { promisify } from 'node:util';
import { contrastRatio } from './contrast.mjs';

const run = promisify(execFile);
const script = path.join(path.dirname(fileURLToPath(import.meta.url)), 'contrast.mjs');

test('contrastRatio handles black/white, shorthand hex, and identical colors', () => {
  assert.equal(Number(contrastRatio('#000', '#fff').toFixed(2)), 21);
  assert.equal(contrastRatio('#111827', '#111827'), 1);
  assert.throws(() => contrastRatio('not-a-color', '#fff'), /Invalid hex/);
});

test('CLI passes >= 4.5:1 and exits 1 below threshold', async () => {
  const ok = await run('node', [script, '--fg', '#111827', '--bg', '#ffffff']);
  assert.match(ok.stdout, /OK\s+17\.74:1/);
  await assert.rejects(run('node', [script, '--fg', '#aaaaaa', '--bg', '#ffffff']), (err) => {
    assert.match(err.stdout, /FAIL/);
    return true;
  });
});
