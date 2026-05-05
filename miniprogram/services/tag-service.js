const { callCloud } = require('./cloud');

async function listTags() {
  const result = await callCloud('material-query', {});
  return result.tags || [];
}

function upsertTag(payload) {
  return callCloud('tag-upsert', payload);
}

function deleteTag(id) {
  return callCloud('tag-delete', { id });
}

module.exports = {
  listTags,
  upsertTag,
  deleteTag,
};

