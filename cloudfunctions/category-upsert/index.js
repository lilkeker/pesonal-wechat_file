const cloud = require('wx-server-sdk');
const {
  assertOwnedRecord,
  assertUniqueCloudTaxonomyName,
} = require('./taxonomy-guards');

cloud.init({ env: cloud.DYNAMIC_CURRENT_ENV });

const db = cloud.database();

exports.main = async (event) => {
  const { OPENID } = cloud.getWXContext();
  const now = new Date().toISOString();
  const existingRows = await db.collection('categories').where({ ownerOpenId: OPENID }).get();
  const normalizedName = assertUniqueCloudTaxonomyName(existingRows.data || [], event.name, event.id);
  const payload = {
    name: normalizedName,
    sort: Number(event.sort || 0),
    ownerOpenId: OPENID,
    updatedAt: now,
  };

  if (event.id) {
    const current = await db.collection('categories').doc(event.id).get();
    assertOwnedRecord(current.data, OPENID, '无权编辑该分类');
    await db.collection('categories').doc(event.id).update({ data: payload });
    return { id: event.id };
  }

  const result = await db.collection('categories').add({
    data: {
      ...payload,
      createdAt: now,
    },
  });

  return { id: result._id };
};
