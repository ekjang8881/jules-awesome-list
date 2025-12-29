const { parseQueryString } = require('../src/utils');

describe('parseQueryString', () => {
  it('should return an empty object for an empty query string', () => {
    expect(parseQueryString('')).toEqual({});
  });

  it('should parse a query string with a single key-value pair', () => {
    expect(parseQueryString('?foo=bar')).toEqual({ foo: 'bar' });
  });

  it('should parse a query string with multiple key-value pairs', () => {
    const queryString = '?foo=bar&baz=qux';
    const expected = { foo: 'bar', baz: 'qux' };
    expect(parseQueryString(queryString)).toEqual(expected);
  });

  it('should handle a query string without a leading question mark', () => {
    const queryString = 'foo=bar&baz=qux';
    const expected = { foo: 'bar', baz: 'qux' };
    expect(parseQueryString(queryString)).toEqual(expected);
  });

  it('should handle a query string with special characters', () => {
    const queryString = '?name=John%20Doe&city=New%20York';
    const expected = { name: 'John Doe', city: 'New York' };
    expect(parseQueryString(queryString)).toEqual(expected);
  });

  it('should handle duplicate keys by taking the last value', () => {
    const queryString = '?foo=bar&foo=baz';
    const expected = { foo: 'baz' };
    expect(parseQueryString(queryString)).toEqual(expected);
  });
});
