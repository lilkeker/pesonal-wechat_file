const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');

test('editor page includes optional cover image input', () => {
  const content = fs.readFileSync('miniprogram/pages/editor/editor.wxml', 'utf8');
  assert.match(content, /封面图/);
  assert.match(content, /data-field="coverImage"/);
});

test('detail page includes taxonomy and type-specific display blocks', () => {
  const content = fs.readFileSync('miniprogram/pages/detail/detail.wxml', 'utf8');
  assert.match(content, /material\.categoryName/);
  assert.match(content, /material\.tagNames/);
  assert.match(content, /material\.typeLabel/);
});

test('manage page includes owner material management section', () => {
  const content = fs.readFileSync('miniprogram/pages/manage/manage.wxml', 'utf8');
  assert.match(content, /我的资料/);
  assert.match(content, /materials/);
  assert.match(content, /编辑/);
});
