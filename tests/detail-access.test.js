const test = require('node:test');
const assert = require('node:assert/strict');
const { canViewMaterial } = require('../miniprogram/utils/materials');

test('owner can view unpublished material', () => {
  assert.equal(
    canViewMaterial({ isPublished: false, ownerOpenId: 'owner-1' }, 'owner-1'),
    true
  );
});

test('visitor cannot view unpublished material', () => {
  assert.equal(
    canViewMaterial({ isPublished: false, ownerOpenId: 'owner-1' }, 'guest-1'),
    false
  );
});
