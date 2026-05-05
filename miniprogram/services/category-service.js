const { callCloud } = require('./cloud');

async function listCategories() {
  const result = await callCloud('material-query', {});
  return result.categories || [];
}

function upsertCategory(payload) {
  return callCloud('category-upsert', payload);
}

function deleteCategory(id) {
  return callCloud('category-delete', { id });
}

module.exports = {
  listCategories,
  upsertCategory,
  deleteCategory,
};

