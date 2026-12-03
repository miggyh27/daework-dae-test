'use strict';
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { chunk } = require('./chunk');

test('keeps a shorter final chunk without mutating the input', () => {
  const input = [1, 2, 3, 4, 5];
  assert.deepEqual(chunk(input, 2), [[1, 2], [3, 4], [5]]);
  assert.deepEqual(input, [1, 2, 3, 4, 5]);
});
test('handles empty, exact, unit, and oversized chunks', () => {
  assert.deepEqual(chunk([], 2), []);
  assert.deepEqual(chunk([1, 2, 3, 4], 2), [[1, 2], [3, 4]]);
  assert.deepEqual(chunk([1, 2], 5), [[1, 2]]);
  assert.deepEqual(chunk([1, 2], 1), [[1], [2]]);
});
test('rejects invalid sizes and non-array input', () => {
  for (const size of [0, -1, 1.5, NaN, Infinity, '2', undefined]) {
    assert.throws(() => chunk([1], size), RangeError);
  }
  assert.throws(() => chunk(null, 2), TypeError);
});
