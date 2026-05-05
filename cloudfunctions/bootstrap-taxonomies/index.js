const cloud = require('wx-server-sdk');

cloud.init({ env: cloud.DYNAMIC_CURRENT_ENV });

const db = cloud.database();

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

async function ensureCollectionDefaults(collectionName, defaults, openId) {
  const collection = db.collection(collectionName);
  const current = await collection.where({ ownerOpenId: openId }).get();
  const existingNames = new Set((current.data || []).map((item) => item.name));
  const now = new Date().toISOString();
  const missing = defaults.filter((item) => !existingNames.has(item.name));

  if (missing.length === 0) {
    return 0;
  }

  await Promise.all(missing.map((item) => collection.add({
    data: {
      ...item,
      ownerOpenId: openId,
      createdAt: now,
      updatedAt: now,
    },
  })));

  return missing.length;
}

exports.main = async () => {
  const { OPENID } = cloud.getWXContext();
  const [categoryCount, tagCount] = await Promise.all([
    ensureCollectionDefaults('categories', DEFAULT_CATEGORIES, OPENID),
    ensureCollectionDefaults('tags', DEFAULT_TAGS, OPENID),
  ]);

  return {
    categoriesCreated: categoryCount,
    tagsCreated: tagCount,
  };
};

