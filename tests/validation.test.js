const test = require('node:test');
const assert = require('node:assert/strict');
const {
  validateMaterialPayload,
} = require('../miniprogram/utils/validation');

test('validateMaterialPayload rejects missing required fields', () => {
  assert.throws(
    () => validateMaterialPayload({ title: '', categoryId: '', type: '', content: '' }),
    /标题、分类、资料类型和正文为必填项/
  );
});

test('validateMaterialPayload accepts valid text material', () => {
  const payload = validateMaterialPayload({
    title: '入职资料',
    summary: '给新人',
    categoryId: 'onboarding',
    tagIds: ['must-read'],
    type: 'text',
    content: '准备身份证复印件',
    isPublished: true,
  });

  assert.equal(payload.title, '入职资料');
  assert.equal(payload.isPublished, true);
});
