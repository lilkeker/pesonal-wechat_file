function getHomeEmptyState(options) {
  const hasMaterials = Boolean(options && options.hasMaterials);
  const hasFilters = Boolean(options && options.hasFilters);

  if (!hasMaterials && !hasFilters) {
    return {
      title: '还没有资料',
      description: '先新建第一条资料，之后就可以在这里快速搜索、筛选和转发。',
      showClearAction: false,
    };
  }

  return {
    title: '没有找到匹配资料',
    description: '调整关键词或筛选条件，或者先新增一条资料。',
    showClearAction: true,
  };
}

function getEditorSubmitState(options) {
  const submitting = Boolean(options && options.submitting);
  const formId = String((options && options.formId) || '');

  if (submitting) {
    return {
      text: formId ? '正在保存...' : '正在创建...',
      disabled: true,
    };
  }

  return {
    text: formId ? '保存修改' : '创建资料',
    disabled: false,
  };
}

module.exports = {
  getHomeEmptyState,
  getEditorSubmitState,
};

