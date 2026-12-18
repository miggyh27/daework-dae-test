'use strict';
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { truncate } = require('./truncate');

test('leaves short and exact-length strings unchanged', () => {
  assert.equal(truncate('hi', 3), 'hi');
  assert.equal(truncate('hey', 3), 'hey');
  assert.equal(truncate('', 0), '');
});
test('includes the ellipsis in the limit', () => {
  assert.equal(truncate('hello', 4), 'hel…');
  assert.equal(truncate('hello', 1), '…');
  assert.equal(truncate('hello', 0), '');
});
test('counts Unicode code points without splitting surrogate pairs', () => {
  assert.equal(truncate('😀ab', 2), '😀…');
  assert.equal(truncate('😀a', 2), '😀a');
});
test('rejects invalid arguments', () => {
  assert.throws(() => truncate(null, 2), TypeError);
  for (const max of [-1, 1.5, NaN, Infinity, '2']) {
    assert.throws(() => truncate('hello', max), RangeError);
  }
});
