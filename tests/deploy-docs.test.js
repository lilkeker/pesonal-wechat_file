const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');

test('cloud deployment docs include database rules file reference', () => {
  const content = fs.readFileSync('docs/deploy-wechat-cloud.md', 'utf8');
  assert.match(content, /database\.rules\.json/);
});

test('database rules example file exists', () => {
  assert.equal(fs.existsSync('docs/database.rules.json'), true);
});
