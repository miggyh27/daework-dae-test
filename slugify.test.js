'use strict';

const { test } = require('node:test');
const assert = require('node:assert/strict');
const { slugify } = require('./slugify');

test('converts a title to a slug', () => {
  assert.equal(slugify('Hello, World!'), 'hello-world');
});

test('normalizes case, whitespace and repeated hyphens', () => {
  assert.equal(slugify(' -- A  Long -- TITLE\tHere -- '), 'a-long-title-here');
});

test('removes punctuation and handles empty input', () => {
  assert.equal(slugify('!!!'), '');
  assert.equal(slugify(''), '');
});

test('normalizes accents and preserves other letters and numbers', () => {
  assert.equal(slugify('Crème brûlée 2026'), 'creme-brulee-2026');
  assert.equal(slugify('你好 世界'), '你好-世界');
});
