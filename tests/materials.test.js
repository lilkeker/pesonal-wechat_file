const test = require('node:test');
const assert = require('node:assert/strict');
const {
  filterMaterials,
  getMaterialStatusText,
  getShareTitle,
  getMaterialTypeLabel,
  buildDetailMaterial,
} = require('../miniprogram/utils/materials');

const records = [
  {
    _id: 'm1',
    title: '求职登记表',
    summary: '模板资料',
    content: '适合校招场景',
    categoryId: 'job',
    tagIds: ['template', 'must-read'],
    isPublished: true,
    updatedAt: '2026-04-30T09:00:00.000Z',
  },
  {
    _id: 'm2',
    title: '旅行清单',
    summary: '出发前检查',
    content: '证件和行李',
    categoryId: 'travel',
    tagIds: ['checklist'],
    isPublished: false,
    updatedAt: '2026-04-29T09:00:00.000Z',
  },
];

test('filterMaterials matches keyword across title summary and content', () => {
  const result = filterMaterials(records, { keyword: '校招' });
  assert.deepEqual(result.map((item) => item._id), ['m1']);
});

test('filterMaterials applies AND semantics for tags', () => {
  const result = filterMaterials(records, {
    selectedTagIds: ['template', 'must-read'],
  });
  assert.deepEqual(result.map((item) => item._id), ['m1']);
});

test('filterMaterials sorts by updatedAt descending', () => {
  const result = filterMaterials(records, {});
  assert.deepEqual(result.map((item) => item._id), ['m1', 'm2']);
});

test('getMaterialStatusText reflects publish state', () => {
  assert.equal(getMaterialStatusText(records[0]), '已发布');
  assert.equal(getMaterialStatusText(records[1]), '未发布');
});

test('getShareTitle prefers material title and app suffix', () => {
  assert.equal(getShareTitle(records[0]), '求职登记表 | 资料中转站');
});

test('getMaterialTypeLabel returns Chinese label for known material types', () => {
  assert.equal(getMaterialTypeLabel('link'), '链接资料');
  assert.equal(getMaterialTypeLabel('image'), '图片说明');
  assert.equal(getMaterialTypeLabel('file_ref'), '文件说明');
});

test('buildDetailMaterial resolves category tags and link preview metadata', () => {
  const result = buildDetailMaterial(
    {
      _id: 'm3',
      title: '报名入口',
      summary: '点击查看',
      categoryId: 'job',
      tagIds: ['template', 'must-read'],
      type: 'link',
      content: 'https://example.com/apply',
      coverImage: 'https://example.com/cover.png',
      updatedAt: '2026-04-30T09:00:00.000Z',
    },
    {
      categories: [{ _id: 'job', name: '求职' }],
      tags: [
        { _id: 'template', name: '模板' },
        { _id: 'must-read', name: '必看' },
      ],
    }
  );

  assert.equal(result.categoryName, '求职');
  assert.deepEqual(result.tagNames, ['模板', '必看']);
  assert.equal(result.typeLabel, '链接资料');
  assert.equal(result.linkUrl, 'https://example.com/apply');
  assert.equal(result.coverImage, 'https://example.com/cover.png');
});
