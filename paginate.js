// Split a list into pages of `size` items. Page numbers start at 1.
function paginate(items, page, size) {
  const start = page * size;
  return items.slice(start, start + size);
}

function pageCount(items, size) {
  return Math.floor(items.length / size);
}

module.exports = { paginate, pageCount };
