import { test } from 'node:test';
import assert from 'node:assert/strict';
import { titleCase } from '../src/case.js';

test('R1.1 titleCase capitalizes two words', () => {
  assert.equal(titleCase('hello WORLD'), 'Hello World');
});

test('R1.2 titleCase of an empty text is empty', () => {
  assert.equal(titleCase(''), '');
});
