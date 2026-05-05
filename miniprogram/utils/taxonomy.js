function normalizeTaxonomyName(input) {
  const name = String(input || '').trim();

  if (!name) {
    throw new Error('名称不能为空');
  }

  return name;
}

function sortTaxonomies(items) {
  return [...(items || [])].sort((left, right) => {
    const leftSort = Number(left.sort || 0);
    const rightSort = Number(right.sort || 0);

    if (leftSort !== rightSort) {
      return leftSort - rightSort;
    }

    return String(left.name || '').localeCompare(String(right.name || ''), 'zh-CN');
  });
}

function hasTaxonomyName(items, inputName, excludeId) {
  const normalizedName = normalizeTaxonomyName(inputName);

  return (items || []).some((item) => {
    if (excludeId && item._id === excludeId) {
      return false;
    }

    return normalizeTaxonomyName(item.name) === normalizedName;
  });
}

module.exports = {
  normalizeTaxonomyName,
  sortTaxonomies,
  hasTaxonomyName,
};
