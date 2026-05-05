const test = require('node:test');
const assert = require('node:assert/strict');
const {
  getHomeEmptyState,
  getEditorSubmitState,
} = require('../miniprogram/utils/page-copy');

test('getHomeEmptyState returns onboarding copy when no materials exist', () => {
  const result = getHomeEmptyState({
    hasMaterials: false,
    hasFilters: false,
  });

  assert.equal(result.title, '还没有资料');
  assert.match(result.description, /先新建第一条资料/);
  assert.equal(result.showClearAction, false);
});

test('getHomeEmptyState returns filter-empty copy when filters remove all results', () => {
  const result = getHomeEmptyState({
    hasMaterials: true,
    hasFilters: true,
  });

  assert.equal(result.title, '没有找到匹配资料');
  assert.equal(result.showClearAction, true);
});

test('getEditorSubmitState returns saving and saved labels', () => {
  assert.deepEqual(getEditorSubmitState({ submitting: true, formId: '' }), {
    text: '正在创建...',
    disabled: true,
  });

  assert.deepEqual(getEditorSubmitState({ submitting: false, formId: 'm1' }), {
    text: '保存修改',
    disabled: false,
  });
});
