'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const { capitalize } = require('./strings.js');

test('capitalizes the first character without changing the rest', () => {
  assert.equal(capitalize('hello world'), 'Hello world');
  assert.equal(capitalize('aBC'), 'ABC');
  assert.equal(capitalize('Hello'), 'Hello');
});

test('handles empty and single-character strings', () => {
  assert.equal(capitalize(''), '');
  assert.equal(capitalize('a'), 'A');
});
