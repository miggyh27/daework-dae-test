'use strict';

function clamp(x, lo, hi) {
  if (lo > hi) {
    throw new RangeError('Lower bound must not exceed upper bound');
  }
  return Math.min(Math.max(x, lo), hi);
}

module.exports = { clamp };
