const test = require('node:test');
const assert = require('node:assert/strict');
const {
  normalizeTaxonomyName,
  sortTaxonomies,
  hasTaxonomyName,
} = require('../miniprogram/utils/taxonomy');

test('normalizeTaxonomyName trims valid names', () => {
  assert.equal(normalizeTaxonomyName('  求职资料  '), '求职资料');
});

test('normalizeTaxonomyName rejects empty names', () => {
  assert.throws(
    () => normalizeTaxonomyName('   '),
    /名称不能为空/
  );
});

test('sortTaxonomies sorts by explicit sort value then name', () => {
  const result = sortTaxonomies([
    { _id: 'b', name: '旅行', sort: 2 },
    { _id: 'a', name: '求职', sort: 1 },
    { _id: 'c', name: '办公', sort: 2 },
  ]);

  assert.deepEqual(result.map((item) => item._id), ['a', 'c', 'b']);
});

test('hasTaxonomyName matches trimmed names and can ignore current id', () => {
  const items = [
    { _id: 'a', name: '求职' },
    { _id: 'b', name: '旅行' },
  ];

  assert.equal(hasTaxonomyName(items, ' 求职 '), true);
  assert.equal(hasTaxonomyName(items, '求职', 'a'), false);
  assert.equal(hasTaxonomyName(items, '办公'), false);
});
