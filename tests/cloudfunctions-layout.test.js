const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');

test('each cloud function has a package manifest for wx-server-sdk', () => {
  const functionDirs = [
    'cloudfunctions/login/package.json',
    'cloudfunctions/material-upsert/package.json',
    'cloudfunctions/material-delete/package.json',
    'cloudfunctions/material-query/package.json',
    'cloudfunctions/material-detail/package.json',
    'cloudfunctions/category-upsert/package.json',
    'cloudfunctions/category-delete/package.json',
    'cloudfunctions/tag-upsert/package.json',
    'cloudfunctions/tag-delete/package.json',
    'cloudfunctions/bootstrap-taxonomies/package.json',
  ];

  functionDirs.forEach((file) => {
    assert.equal(fs.existsSync(file), true, `${file} should exist`);
    const content = JSON.parse(fs.readFileSync(file, 'utf8'));
    assert.equal(content.dependencies['wx-server-sdk'], '^3.0.1');
  });
});
