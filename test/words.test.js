import { test } from 'node:test';
import assert from 'node:assert/strict';
import { countWords } from '../src/words.js';

test('R1.1 words', () => {
  assert.equal(countWords('egon runs on Bun'), 4);
});

test('R1.2 only whitespace', () => {
  assert.equal(countWords('  '), 0);
  assert.equal(countWords(''), 0);
});
