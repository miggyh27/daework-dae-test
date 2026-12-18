'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const { capitalize } = require('./strings');

test('capitalizes only the first character', () => {
  assert.equal(capitalize('hello world'), 'Hello world');
  assert.equal(capitalize('hELLO'), 'HELLO');
  assert.equal(capitalize('Hello'), 'Hello');
});

test('handles an empty string', () => {
  assert.equal(capitalize(''), '');
});
