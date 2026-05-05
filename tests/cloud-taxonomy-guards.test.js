const test = require('node:test');
const assert = require('node:assert/strict');
const {
  normalizeCloudTaxonomyName,
  assertUniqueCloudTaxonomyName,
  assertOwnedRecord,
} = require('../cloudfunctions/shared/taxonomy-guards');

test('normalizeCloudTaxonomyName trims valid values', () => {
  assert.equal(normalizeCloudTaxonomyName('  求职  '), '求职');
});

test('normalizeCloudTaxonomyName rejects empty values', () => {
  assert.throws(
    () => normalizeCloudTaxonomyName('   '),
    /名称不能为空/
  );
});

test('assertUniqueCloudTaxonomyName rejects duplicates except current id', () => {
  const records = [
    { _id: 'a', name: '求职' },
    { _id: 'b', name: '旅行' },
  ];

  assert.throws(
    () => assertUniqueCloudTaxonomyName(records, '求职'),
    /名称已存在/
  );
  assert.doesNotThrow(() => assertUniqueCloudTaxonomyName(records, '求职', 'a'));
});

test('assertOwnedRecord rejects records not owned by current user', () => {
  assert.throws(
    () => assertOwnedRecord({ ownerOpenId: 'owner-1' }, 'guest-1', '无权操作'),
    /无权操作/
  );
  assert.doesNotThrow(() => assertOwnedRecord({ ownerOpenId: 'owner-1' }, 'owner-1', '无权操作'));
});
