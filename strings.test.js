'use strict';

const { test } = require('node:test');
const assert = require('node:assert/strict');
const { capitalize } = require('./strings');

test('capitalize uppercases the first character and preserves the rest', () => {
  assert.equal(capitalize('hello there'), 'Hello there');
  assert.equal(capitalize('hELLO'), 'HELLO');
  assert.equal(capitalize('Hello'), 'Hello');
  assert.equal(capitalize(''), '');
});
