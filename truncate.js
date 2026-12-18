'use strict';

/** Truncate to at most max Unicode code points, including the ellipsis. */
function truncate(text, max) {
  if (typeof text !== 'string') throw new TypeError('text must be a string');
  if (!Number.isInteger(max) || max < 0) throw new RangeError('max must be a non-negative integer');
  const characters = Array.from(text);
  if (characters.length <= max) return text;
  if (max === 0) return '';
  return characters.slice(0, max - 1).join('') + '…';
}

module.exports = { truncate };
