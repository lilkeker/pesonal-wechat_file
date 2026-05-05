const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');

test('mini program shell files exist', () => {
  const requiredFiles = [
    'app.js',
    'app.json',
    'app.wxss',
    'project.config.json',
    'miniprogram/pages/index/index.js',
    'miniprogram/pages/editor/editor.js',
    'miniprogram/pages/detail/detail.js',
    'miniprogram/pages/manage/manage.js',
  ];

  requiredFiles.forEach((file) => {
    assert.equal(fs.existsSync(file), true, `${file} should exist`);
  });
});

test('README documents how to open the mini program project', () => {
  const content = fs.readFileSync('README.md', 'utf8');
  assert.match(content, /微信开发者工具/);
  assert.match(content, /云函数/);
});
