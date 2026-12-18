import { test } from 'node:test';
import assert from 'node:assert/strict';
import { whisper } from '../src/whisper.js';

test('R1.1 a text', () => {
  assert.equal(whisper('EGON Takes'), 'egon takes...');
});

test('R1.2 nothing', () => {
  assert.equal(whisper('  '), '');
});
