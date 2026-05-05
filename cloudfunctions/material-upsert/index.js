const cloud = require('wx-server-sdk');

cloud.init({ env: cloud.DYNAMIC_CURRENT_ENV });

const db = cloud.database();

exports.main = async (event) => {
  const { OPENID } = cloud.getWXContext();
  const now = new Date().toISOString();
  const payload = {
    title: event.title,
    summary: event.summary,
    categoryId: event.categoryId,
    tagIds: event.tagIds || [],
    type: event.type,
    content: event.content,
    coverImage: event.coverImage || '',
    isPublished: Boolean(event.isPublished),
    ownerOpenId: OPENID,
    updatedAt: now,
  };

  if (event.id) {
    const current = await db.collection('materials').doc(event.id).get();
    if (!current.data || current.data.ownerOpenId !== OPENID) {
      throw new Error('无权编辑该资料');
    }

    await db.collection('materials').doc(event.id).update({ data: payload });
    return { id: event.id };
  }

  const result = await db.collection('materials').add({
    data: {
      ...payload,
      createdAt: now,
    },
  });

  return { id: result._id };
};

