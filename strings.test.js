'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const { capitalize } = require('./strings');

test('capitalizes the first character without changing the rest', () => {
  assert.equal(capitalize('hello WORLD'), 'Hello WORLD');
  assert.equal(capitalize('Hello'), 'Hello');
});

test('handles an empty string', () => {
  assert.equal(capitalize(''), '');
});
