const test = require('node:test');
const assert = require('node:assert/strict');
const {
  DEFAULT_CATEGORIES,
  DEFAULT_TAGS,
  getMissingTaxonomies,
} = require('../miniprogram/utils/default-taxonomies');

test('default taxonomies expose starter categories and tags', () => {
  assert.ok(DEFAULT_CATEGORIES.length > 0);
  assert.ok(DEFAULT_TAGS.length > 0);
});

test('getMissingTaxonomies returns only names that are not present', () => {
  const result = getMissingTaxonomies(
    [{ name: '求职' }, { name: '学习' }],
    [{ name: '模板' }]
  );

  assert.equal(result.categories.some((item) => item.name === '求职'), false);
  assert.equal(result.categories.some((item) => item.name === '旅行'), true);
  assert.equal(result.tags.some((item) => item.name === '模板'), false);
  assert.equal(result.tags.some((item) => item.name === '必看'), true);
});
