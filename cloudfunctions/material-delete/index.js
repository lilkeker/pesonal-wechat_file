const cloud = require('wx-server-sdk');

cloud.init({ env: cloud.DYNAMIC_CURRENT_ENV });

const db = cloud.database();

exports.main = async (event) => {
  const { OPENID } = cloud.getWXContext();
  const record = await db.collection('materials').doc(event.id).get();

  if (!record.data || record.data.ownerOpenId !== OPENID) {
    throw new Error('无权删除该资料');
  }

  await db.collection('materials').doc(event.id).remove();
  return { success: true };
};

