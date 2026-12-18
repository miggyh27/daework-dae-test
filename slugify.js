'use strict';

/** Convert a title to a lowercase, hyphen-separated URL slug. */
function slugify(title) {
  return title
    .normalize('NFKD')
    .replace(/\p{M}/gu, '')
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s-]/gu, '')
    .replace(/[\s-]+/gu, '-')
    .replace(/^-+|-+$/g, '');
}

module.exports = { slugify };
