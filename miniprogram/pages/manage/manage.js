const categoryService = require('../../services/category-service');
const tagService = require('../../services/tag-service');
const bootstrapService = require('../../services/bootstrap-service');
const materialService = require('../../services/material-service');
const { normalizeTaxonomyName, sortTaxonomies, hasTaxonomyName } = require('../../utils/taxonomy');
const { getMaterialStatusText } = require('../../utils/materials');
const { formatDateTime } = require('../../utils/time');

function buildManageMaterials(materials, categories) {
  const categoryMap = (categories || []).reduce((result, item) => {
    result[item._id] = item.name;
    return result;
  }, {});

  return (materials || []).map((item) => ({
    ...item,
    categoryName: categoryMap[item.categoryId] || '未分类',
    statusText: getMaterialStatusText(item),
    updatedAtText: formatDateTime(item.updatedAt),
  }));
}

function requestName(title, placeholderText) {
  return new Promise((resolve, reject) => {
    wx.showModal({
      title,
      editable: true,
      placeholderText,
      success: resolve,
      fail: reject,
    });
  });
}

Page({
  data: {
    materials: [],
    categories: [],
    tags: [],
    loading: false,
  },

  async onShow() {
    try {
      this.setData({ loading: true });
      await getApp().whenReady();

      let result = await materialService.queryMaterials({});
      let categories = result.categories || [];
      let tags = result.tags || [];

      if (categories.length === 0 && tags.length === 0) {
        await bootstrapService.bootstrapDefaults();
        result = await materialService.queryMaterials({});
        categories = result.categories || [];
        tags = result.tags || [];
      }

      this.setData({
        materials: buildManageMaterials(result.materials || [], categories),
        categories: sortTaxonomies(categories),
        tags: sortTaxonomies(tags),
        loading: false,
      });
    } catch (error) {
      this.setData({ loading: false });
      wx.showToast({ title: getApp().globalData.bootError || '网络异常，请稍后重试', icon: 'none' });
    }
  },

  handleCreateMaterial() {
    wx.navigateTo({
      url: '/miniprogram/pages/editor/editor',
    });
  },

  handleEditMaterial(event) {
    wx.navigateTo({
      url: `/miniprogram/pages/editor/editor?id=${event.currentTarget.dataset.id}`,
    });
  },

  async handleAddCategory() {
    try {
      const result = await requestName('新增分类', '输入分类名称');
      if (!result.confirm || !result.content) {
        return;
      }

      const nextName = normalizeTaxonomyName(result.content);
      if (hasTaxonomyName(this.data.categories, nextName)) {
        throw new Error('分类名称已存在');
      }

      await categoryService.upsertCategory({ name: nextName });
      await this.onShow();
    } catch (error) {
      wx.showToast({ title: error.message || '网络异常，请稍后重试', icon: 'none' });
    }
  },

  async handleBootstrapDefaults() {
    try {
      this.setData({ loading: true });
      await bootstrapService.bootstrapDefaults();
      await this.onShow();
      wx.showToast({ title: '默认分类标签已初始化', icon: 'success' });
    } catch (error) {
      this.setData({ loading: false });
      wx.showToast({ title: error.message || '初始化失败，请稍后重试', icon: 'none' });
    }
  },

  async handleRenameCategory(event) {
    const currentItem = this.data.categories.find((item) => item._id === event.currentTarget.dataset.id);
    if (!currentItem) {
      return;
    }

    try {
      const result = await requestName('重命名分类', currentItem.name);
      if (!result.confirm || !result.content) {
        return;
      }

      const nextName = normalizeTaxonomyName(result.content);
      if (hasTaxonomyName(this.data.categories, nextName, currentItem._id)) {
        throw new Error('分类名称已存在');
      }

      await categoryService.upsertCategory({
        id: currentItem._id,
        name: nextName,
        sort: currentItem.sort || 0,
      });
      await this.onShow();
    } catch (error) {
      wx.showToast({ title: error.message || '网络异常，请稍后重试', icon: 'none' });
    }
  },

  async handleDeleteCategory(event) {
    try {
      const result = await new Promise((resolve, reject) => {
        wx.showModal({
          title: '删除分类',
          content: '删除前请确认该分类下没有资料。',
          success: resolve,
          fail: reject,
        });
      });

      if (!result.confirm) {
        return;
      }

      await categoryService.deleteCategory(event.currentTarget.dataset.id);
      await this.onShow();
    } catch (error) {
      wx.showToast({ title: error.message || '网络异常，请稍后重试', icon: 'none' });
    }
  },

  async handleAddTag() {
    try {
      const result = await requestName('新增标签', '输入标签名称');
      if (!result.confirm || !result.content) {
        return;
      }

      const nextName = normalizeTaxonomyName(result.content);
      if (hasTaxonomyName(this.data.tags, nextName)) {
        throw new Error('标签名称已存在');
      }

      await tagService.upsertTag({ name: nextName });
      await this.onShow();
    } catch (error) {
      wx.showToast({ title: error.message || '网络异常，请稍后重试', icon: 'none' });
    }
  },

  async handleRenameTag(event) {
    const currentItem = this.data.tags.find((item) => item._id === event.currentTarget.dataset.id);
    if (!currentItem) {
      return;
    }

    try {
      const result = await requestName('重命名标签', currentItem.name);
      if (!result.confirm || !result.content) {
        return;
      }

      const nextName = normalizeTaxonomyName(result.content);
      if (hasTaxonomyName(this.data.tags, nextName, currentItem._id)) {
        throw new Error('标签名称已存在');
      }

      await tagService.upsertTag({
        id: currentItem._id,
        name: nextName,
        sort: currentItem.sort || 0,
      });
      await this.onShow();
    } catch (error) {
      wx.showToast({ title: error.message || '网络异常，请稍后重试', icon: 'none' });
    }
  },

  async handleDeleteTag(event) {
    try {
      const result = await new Promise((resolve, reject) => {
        wx.showModal({
          title: '删除标签',
          content: '删除后会从已有资料中移除该标签。',
          success: resolve,
          fail: reject,
        });
      });

      if (!result.confirm) {
        return;
      }

      await tagService.deleteTag(event.currentTarget.dataset.id);
      await this.onShow();
    } catch (error) {
      wx.showToast({ title: error.message || '网络异常，请稍后重试', icon: 'none' });
    }
  },
});
