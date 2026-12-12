import { test } from 'node:test';
import assert from 'node:assert/strict';
import { reverse } from '../src/reverse.js';

test('R1.1 reverse a word', () => {
  assert.equal(reverse('egon'), 'noge');
});

test('R1.2 reverse an empty text', () => {
  assert.equal(reverse(''), '');
});
