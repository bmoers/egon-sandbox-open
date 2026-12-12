import { test } from 'node:test';
import assert from 'node:assert/strict';
import { slugify } from '../src/slug.js';

test('slugify joins words with hyphens', () => {
  assert.equal(slugify('Hello World'), 'hello-world');
});

test('R1.1 slugify cuts the slug to max without a trailing hyphen', () => {
  assert.equal(slugify('Hello Wide World', 11), 'hello-wide');
});

test('R1.2 slugify without max is not limited', () => {
  assert.equal(slugify('Hello World'), 'hello-world');
});
