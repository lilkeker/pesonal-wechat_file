const { MATERIAL_TYPES } = require('./constants');

function validateMaterialPayload(input) {
  const payload = {
    title: String(input.title || '').trim(),
    summary: String(input.summary || '').trim(),
    categoryId: String(input.categoryId || '').trim(),
    tagIds: Array.isArray(input.tagIds) ? input.tagIds : [],
    type: String(input.type || '').trim(),
    content: String(input.content || '').trim(),
    coverImage: String(input.coverImage || '').trim(),
    isPublished: Boolean(input.isPublished),
  };

  if (!payload.title || !payload.categoryId || !payload.type || !payload.content) {
    throw new Error('标题、分类、资料类型和正文为必填项');
  }

  if (!MATERIAL_TYPES.includes(payload.type)) {
    throw new Error('资料类型不合法');
  }

  return payload;
}

module.exports = {
  validateMaterialPayload,
};

