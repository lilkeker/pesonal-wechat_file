const { callCloud } = require('./cloud');

function queryMaterials(filters) {
  return callCloud('material-query', filters || {});
}

function getMaterialDetail(id) {
  return callCloud('material-detail', { id });
}

function upsertMaterial(payload) {
  return callCloud('material-upsert', payload);
}

function deleteMaterial(id) {
  return callCloud('material-delete', { id });
}

module.exports = {
  queryMaterials,
  getMaterialDetail,
  upsertMaterial,
  deleteMaterial,
};

