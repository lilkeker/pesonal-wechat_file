const test = require('node:test');
const assert = require('node:assert/strict');
const materialService = require('../miniprogram/services/material-service');

test('material service exposes expected methods', () => {
  assert.equal(typeof materialService.queryMaterials, 'function');
  assert.equal(typeof materialService.getMaterialDetail, 'function');
  assert.equal(typeof materialService.upsertMaterial, 'function');
  assert.equal(typeof materialService.deleteMaterial, 'function');
});
