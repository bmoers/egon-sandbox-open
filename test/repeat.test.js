import { test } from 'node:test';
import assert from 'node:assert/strict';
import { repeat } from '../src/repeat.js';

test('R1.1 twice', () => {
  assert.equal(repeat('ab', 2), 'abab');
});

test('R1.2 never', () => {
  assert.equal(repeat('ab', 0), '');
});
