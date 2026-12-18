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
