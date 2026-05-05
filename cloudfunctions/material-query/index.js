const cloud = require('wx-server-sdk');

cloud.init({ env: cloud.DYNAMIC_CURRENT_ENV });

const db = cloud.database();

exports.main = async () => {
  const { OPENID } = cloud.getWXContext();
  const [materials, categories, tags] = await Promise.all([
    db.collection('materials').where({ ownerOpenId: OPENID }).get(),
    db.collection('categories').where({ ownerOpenId: OPENID }).get(),
    db.collection('tags').where({ ownerOpenId: OPENID }).get(),
  ]);

  return {
    materials: materials.data || [],
    categories: categories.data || [],
    tags: tags.data || [],
  };
};

