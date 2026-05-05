const cloud = require('wx-server-sdk');
const { assertOwnedRecord } = require('./taxonomy-guards');

cloud.init({ env: cloud.DYNAMIC_CURRENT_ENV });

const db = cloud.database();

exports.main = async (event) => {
  const { OPENID } = cloud.getWXContext();
  const category = await db.collection('categories').doc(event.id).get();
  assertOwnedRecord(category.data, OPENID, '无权删除该分类');

  const inUse = await db.collection('materials').where({
    ownerOpenId: OPENID,
    categoryId: event.id,
  }).count();

  if (inUse.total > 0) {
    throw new Error('请先清空该分类下的资料');
  }

  await db.collection('categories').doc(event.id).remove();
  return { success: true };
};
