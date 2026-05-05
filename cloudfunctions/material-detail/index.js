const cloud = require('wx-server-sdk');

cloud.init({ env: cloud.DYNAMIC_CURRENT_ENV });

const db = cloud.database();
const _ = db.command;

exports.main = async (event) => {
  const { OPENID } = cloud.getWXContext();
  const result = await db.collection('materials').doc(event.id).get();
  const material = result.data;

  if (!material) {
    return { material: null };
  }

  if (!material.isPublished && material.ownerOpenId !== OPENID) {
    return { material: null };
  }

  const tagIds = material.tagIds || [];
  const [categoryResult, tagsResult] = await Promise.all([
    material.categoryId
      ? db.collection('categories').doc(material.categoryId).get().catch(() => ({ data: null }))
      : Promise.resolve({ data: null }),
    tagIds.length > 0
      ? db.collection('tags').where({ _id: _.in(tagIds) }).get()
      : Promise.resolve({ data: [] }),
  ]);

  return {
    material,
    category: categoryResult.data || null,
    tags: tagsResult.data || [],
  };
};
