import { test } from 'node:test';
import assert from 'node:assert/strict';
import { shout } from '../src/shout.js';

test('R1.1 a text', () => {
  assert.equal(shout('egon reserves'), 'EGON RESERVES!');
});

test('R1.2 already shouted', () => {
  assert.equal(shout('  done!  '), 'DONE!');
});

test('R1.3 nothing to shout', () => {
  assert.equal(shout(''), '');
  assert.equal(shout('   '), '');
});

// FR 0007: the shout as a script of the package.
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

test('FR 0007 R1.1 run through the package', () => {
  const root = fileURLToPath(new URL('..', import.meta.url));
  const run = spawnSync('bun', ['run', 'shout', 'egon', 'stops'], { cwd: root, encoding: 'utf8' });
  assert.equal(run.status, 0, run.stderr);
  assert.equal(run.stdout, 'EGON STOPS!\n');
});
