const cloud = require('wx-server-sdk');
const { assertOwnedRecord } = require('./taxonomy-guards');

cloud.init({ env: cloud.DYNAMIC_CURRENT_ENV });

const db = cloud.database();

exports.main = async (event) => {
  const { OPENID } = cloud.getWXContext();
  const tag = await db.collection('tags').doc(event.id).get();
  assertOwnedRecord(tag.data, OPENID, '无权删除该标签');

  const materials = await db.collection('materials').where({
    ownerOpenId: OPENID,
  }).get();

  await Promise.all((materials.data || []).map((item) => {
    const nextTagIds = (item.tagIds || []).filter((tagId) => tagId !== event.id);
    return db.collection('materials').doc(item._id).update({
      data: {
        tagIds: nextTagIds,
        updatedAt: new Date().toISOString(),
      },
    });
  }));

  await db.collection('tags').doc(event.id).remove();
  return { success: true };
};
