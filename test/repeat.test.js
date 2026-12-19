import { test } from 'node:test';
import assert from 'node:assert/strict';
import { repeat, repeatWith } from '../src/repeat.js';

test('R1.1 twice', () => {
  assert.equal(repeat('ab', 2), 'abab');
});

test('R1.2 never', () => {
  assert.equal(repeat('ab', 0), '');
});

test('repeatWith R1.1 twice', () => {
  assert.equal(repeatWith('ab', 2, '-'), 'ab-ab');
});

test('repeatWith R1.2 once', () => {
  assert.equal(repeatWith('ab', 1, '-'), 'ab');
});
