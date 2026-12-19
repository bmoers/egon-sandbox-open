import { test } from 'node:test';
import assert from 'node:assert/strict';
import { squeeze } from '../src/squeeze.js';

test('R1.1 a run', () => {
  assert.equal(squeeze('a   b'), 'a b');
});

test('R1.2 nothing to do', () => {
  assert.equal(squeeze('a b'), 'a b');
});
