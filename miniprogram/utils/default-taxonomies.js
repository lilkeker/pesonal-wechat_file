const DEFAULT_CATEGORIES = [
  { name: '求职', sort: 1 },
  { name: '学习', sort: 2 },
  { name: '旅行', sort: 3 },
  { name: '办公', sort: 4 },
];

const DEFAULT_TAGS = [
  { name: '模板', sort: 1 },
  { name: '必看', sort: 2 },
  { name: '入门', sort: 3 },
  { name: '清单', sort: 4 },
];

function getMissingTaxonomies(categories, tags) {
  const categoryNames = new Set((categories || []).map((item) => item.name));
  const tagNames = new Set((tags || []).map((item) => item.name));

  return {
    categories: DEFAULT_CATEGORIES.filter((item) => !categoryNames.has(item.name)),
    tags: DEFAULT_TAGS.filter((item) => !tagNames.has(item.name)),
  };
}

module.exports = {
  DEFAULT_CATEGORIES,
  DEFAULT_TAGS,
  getMissingTaxonomies,
};

