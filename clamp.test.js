'use strict';

const { test } = require('node:test');
const assert = require('node:assert/strict');
const { clamp } = require('./clamp');

test('clamps values outside the bounds', () => {
  assert.equal(clamp(-1, 0, 10), 0);
  assert.equal(clamp(11, 0, 10), 10);
});

test('preserves values within and at the bounds', () => {
  assert.equal(clamp(5, 0, 10), 5);
  assert.equal(clamp(0, 0, 10), 0);
  assert.equal(clamp(10, 0, 10), 10);
});

test('rejects reversed bounds', () => {
  assert.throws(() => clamp(5, 10, 0), RangeError);
});
