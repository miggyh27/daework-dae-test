const test = require('node:test');
const assert = require('node:assert/strict');
const { add } = require('./math');

test('adds positive numbers', () => {
  assert.equal(add(2, 3), 5);
});

test('adds negative numbers and zero', () => {
  assert.equal(add(-2, 3), 1);
  assert.equal(add(0, -4), -4);
});
