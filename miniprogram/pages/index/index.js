const materialService = require('../../services/material-service');
const bootstrapService = require('../../services/bootstrap-service');
const { filterMaterials, getMaterialStatusText } = require('../../utils/materials');
const { getHomeEmptyState } = require('../../utils/page-copy');
const { formatDateTime } = require('../../utils/time');

function enrichMaterials(records, categories) {
  const categoryMap = categories.reduce((result, item) => {
    result[item._id] = item.name;
    return result;
  }, {});

  return records.map((item) => ({
    ...item,
    categoryName: categoryMap[item.categoryId] || '未分类',
    statusText: getMaterialStatusText(item),
    updatedAtText: formatDateTime(item.updatedAt),
  }));
}

function markActiveTags(tags, selectedTagIds) {
  return (tags || []).map((item) => ({
    ...item,
    active: selectedTagIds.includes(item._id),
  }));
}

Page({
  data: {
    keyword: '',
    selectedCategoryId: '',
    selectedTagIds: [],
    materials: [],
    rawMaterials: [],
    categories: [],
    tags: [],
    loading: false,
    emptyState: getHomeEmptyState({ hasMaterials: false, hasFilters: false }),
  },

  async onShow() {
    const app = getApp();

    try {
      await app.whenReady();
      await this.loadPageData();
    } catch (error) {
      this.setData({ loading: false });
      wx.showToast({ title: app.globalData.bootError || '网络异常，请稍后重试', icon: 'none' });
    }
  },

  async loadPageData() {
    this.setData({ loading: true });
    let result = await materialService.queryMaterials({});

    if ((result.categories || []).length === 0 && (result.tags || []).length === 0) {
      await bootstrapService.bootstrapDefaults();
      result = await materialService.queryMaterials({});
    }

    const categories = result.categories || [];
    const materials = enrichMaterials(result.materials || [], categories);

    this.setData({
      rawMaterials: materials,
      categories,
      tags: markActiveTags(result.tags || [], this.data.selectedTagIds),
      loading: false,
    });

    this.applyFilters();
  },

  applyFilters() {
    const materials = filterMaterials(this.data.rawMaterials, {
      keyword: this.data.keyword,
      categoryId: this.data.selectedCategoryId,
      selectedTagIds: this.data.selectedTagIds,
    });

    const hasFilters = Boolean(
      this.data.keyword.trim() ||
      this.data.selectedCategoryId ||
      this.data.selectedTagIds.length > 0
    );

    this.setData({
      materials,
      emptyState: getHomeEmptyState({
        hasMaterials: this.data.rawMaterials.length > 0,
        hasFilters,
      }),
    });
  },

  handleKeywordInput(event) {
    this.setData({ keyword: event.detail.value });
  },

  handleSearchConfirm() {
    this.applyFilters();
  },

  clearFilters() {
    this.setData({
      keyword: '',
      selectedCategoryId: '',
      selectedTagIds: [],
      tags: markActiveTags(this.data.tags, []),
    });
    this.applyFilters();
  },

  handleCategoryChange(event) {
    this.setData({
      selectedCategoryId: event.detail.id,
    });
    this.applyFilters();
  },

  handleTagChange(event) {
    const tagId = event.detail.id;
    const current = this.data.selectedTagIds.slice();
    const exists = current.includes(tagId);
    const next = exists ? current.filter((item) => item !== tagId) : current.concat(tagId);

    this.setData({
      selectedTagIds: next,
      tags: markActiveTags(this.data.tags, next),
    });
    this.applyFilters();
  },

  handleCardTap(event) {
    wx.navigateTo({
      url: `/miniprogram/pages/detail/detail?id=${event.detail.id}`,
    });
  },

  goToEditor() {
    wx.navigateTo({
      url: '/miniprogram/pages/editor/editor',
    });
  },

  goToManage() {
    wx.navigateTo({
      url: '/miniprogram/pages/manage/manage',
    });
  },
});
