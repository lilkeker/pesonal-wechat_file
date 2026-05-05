function normalizeText(value) {
  return String(value || '').trim().toLowerCase();
}

const MATERIAL_TYPE_LABELS = {
  link: '链接资料',
  text: '文本说明',
  image: '图片说明',
  file_ref: '文件说明',
};

function includesKeyword(record, keyword) {
  const target = [record.title, record.summary, record.content].join(' ');
  return normalizeText(target).includes(normalizeText(keyword));
}

function filterMaterials(records, filters = {}) {
  const keyword = filters.keyword || '';
  const categoryId = filters.categoryId || '';
  const selectedTagIds = filters.selectedTagIds || [];

  return [...records]
    .filter((record) => {
      if (keyword && !includesKeyword(record, keyword)) {
        return false;
      }

      if (categoryId && record.categoryId !== categoryId) {
        return false;
      }

      if (selectedTagIds.length > 0) {
        return selectedTagIds.every((tagId) => (record.tagIds || []).includes(tagId));
      }

      return true;
    })
    .sort((left, right) => new Date(right.updatedAt) - new Date(left.updatedAt));
}

function getMaterialStatusText(record) {
  return record.isPublished ? '已发布' : '未发布';
}

function getShareTitle(record) {
  const title = String((record && record.title) || '').trim();
  return `${title || '资料详情'} | 资料中转站`;
}

function canViewMaterial(record, currentOpenId) {
  return Boolean(record.isPublished || record.ownerOpenId === currentOpenId);
}

function getMaterialTypeLabel(type) {
  return MATERIAL_TYPE_LABELS[type] || '资料内容';
}

function extractFirstUrl(value) {
  const match = String(value || '').match(/https?:\/\/\S+/);
  return match ? match[0] : '';
}

function buildDetailMaterial(material, taxonomies = {}) {
  if (!material) {
    return null;
  }

  const categories = taxonomies.categories || [];
  const tags = taxonomies.tags || [];
  const category = categories.find((item) => item && item._id === material.categoryId);
  const tagNames = (material.tagIds || []).map((tagId) => {
    const tag = tags.find((item) => item && item._id === tagId);
    return tag ? tag.name : '';
  }).filter(Boolean);
  const content = String(material.content || '').trim();
  const coverImage = String(material.coverImage || '').trim();
  const linkUrl = material.type === 'link' ? extractFirstUrl(content) : '';

  return {
    ...material,
    content,
    coverImage,
    categoryName: category ? category.name : '未分类',
    tagNames,
    typeLabel: getMaterialTypeLabel(material.type),
    linkUrl,
  };
}

module.exports = {
  filterMaterials,
  getMaterialStatusText,
  getShareTitle,
  canViewMaterial,
  getMaterialTypeLabel,
  buildDetailMaterial,
};
