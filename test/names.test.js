import { test } from 'node:test';
import assert from 'node:assert/strict';
import { initials } from '../src/names.js';

test('R1.1: two words', () => {
  assert.equal(initials('ada lovelace'), 'AL');
});

test('R1.2: a blank name', () => {
  assert.equal(initials('   '), '');
});
