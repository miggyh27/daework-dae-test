'use strict';

/** Split an array into consecutive groups of at most size elements. */
function chunk(array, size) {
  if (!Array.isArray(array)) throw new TypeError('Expected an array');
  if (!Number.isInteger(size) || size <= 0) {
    throw new RangeError('Chunk size must be a positive integer');
  }
  const chunks = [];
  for (let i = 0; i < array.length; i += size) {
    chunks.push(array.slice(i, i + size));
  }
  return chunks;
}

module.exports = { chunk };
