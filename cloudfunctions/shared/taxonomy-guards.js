function normalizeCloudTaxonomyName(input) {
  const name = String(input || '').trim();

  if (!name) {
    throw new Error('名称不能为空');
  }

  return name;
}

function assertUniqueCloudTaxonomyName(records, inputName, excludeId) {
  const normalizedName = normalizeCloudTaxonomyName(inputName);
  const exists = (records || []).some((item) => {
    if (excludeId && item._id === excludeId) {
      return false;
    }

    return normalizeCloudTaxonomyName(item.name) === normalizedName;
  });

  if (exists) {
    throw new Error('名称已存在');
  }

  return normalizedName;
}

function assertOwnedRecord(record, openId, message) {
  if (!record || record.ownerOpenId !== openId) {
    throw new Error(message);
  }
}

module.exports = {
  normalizeCloudTaxonomyName,
  assertUniqueCloudTaxonomyName,
  assertOwnedRecord,
};

