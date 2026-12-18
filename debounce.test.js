'use strict';

const { test } = require('node:test');
const assert = require('node:assert/strict');
const debounce = require('./debounce');

test('waits for the quiet period and uses the latest arguments and receiver', async () => {
  const calls = [];
  const fn = debounce(function (...args) { calls.push({ receiver: this, args }); }, 40);
  const first = { fn }, last = { fn };
  first.fn('old');
  await new Promise(resolve => setTimeout(resolve, 15));
  last.fn('new', 2);
  assert.equal(calls.length, 0);
  await new Promise(resolve => setTimeout(resolve, 80));
  assert.deepEqual(calls, [{ receiver: last, args: ['new', 2] }]);
});

test('calls again after a completed quiet period', async () => {
  let calls = 0;
  const fn = debounce(() => calls++, 5);
  fn();
  await new Promise(resolve => setTimeout(resolve, 30));
  fn();
  await new Promise(resolve => setTimeout(resolve, 30));
  assert.equal(calls, 2);
});

test('zero delay still defers and coalesces calls', async () => {
  const calls = [];
  const fn = debounce(value => calls.push(value), 0);
  fn(1);
  fn(2);
  assert.deepEqual(calls, []);
  await new Promise(resolve => setTimeout(resolve, 30));
  assert.deepEqual(calls, [2]);
});
