import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mirror } from '../src/mirror.js';

test('R1.1 a text', () => {
  assert.equal(mirror('ab'), 'baab');
});

test('R1.2 nothing', () => {
  assert.equal(mirror(''), '');
});
