const materialService = require('../../services/material-service');
const { canViewMaterial, getShareTitle, buildDetailMaterial } = require('../../utils/materials');
const { formatDateTime } = require('../../utils/time');

Page({
  data: {
    material: null,
    notFound: false,
    isOwner: false,
    loading: true,
  },

  async onLoad(query) {
    try {
      const app = getApp();
      await app.whenReady();
      const result = await materialService.getMaterialDetail(query.id);
      const material = result.material;
      const openId = app.globalData.user ? app.globalData.user.openId : '';

      if (!material || !canViewMaterial(material, openId)) {
        this.setData({ notFound: true, loading: false });
        return;
      }

      const detailMaterial = buildDetailMaterial(material, {
        categories: result.category ? [result.category] : [],
        tags: result.tags || [],
      });

      this.setData({
        material: {
          ...detailMaterial,
          updatedAtText: formatDateTime(material.updatedAt),
        },
        isOwner: material.ownerOpenId === openId,
        loading: false,
      });
    } catch (error) {
      this.setData({ notFound: true, loading: false });
      wx.showToast({ title: getApp().globalData.bootError || '网络异常，请稍后重试', icon: 'none' });
    }
  },

  handleEdit() {
    if (!this.data.material) {
      return;
    }

    wx.navigateTo({
      url: `/miniprogram/pages/editor/editor?id=${this.data.material._id}`,
    });
  },

  handleCopyLink() {
    if (!this.data.material || !this.data.material.linkUrl) {
      return;
    }

    wx.setClipboardData({
      data: this.data.material.linkUrl,
    });
  },

  onShareAppMessage() {
    if (!this.data.material || !this.data.material.isPublished) {
      return {
        title: '资料暂不可分享',
      };
    }

    return {
      title: getShareTitle(this.data.material),
      path: `/miniprogram/pages/detail/detail?id=${this.data.material._id}`,
    };
  },
});
