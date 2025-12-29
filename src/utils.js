function parseQueryString(queryString) {

  const params = new URLSearchParams(queryString);
  const result = {};

  for (const [key, value] of params.entries()) {
    result[key] = value;
  }

  return result;
}

module.exports = { parseQueryString };
