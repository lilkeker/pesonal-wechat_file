const categoryService = require('../../services/category-service');
const tagService = require('../../services/tag-service');
const materialService = require('../../services/material-service');
const bootstrapService = require('../../services/bootstrap-service');
const { getEditorSubmitState } = require('../../utils/page-copy');
const { validateMaterialPayload } = require('../../utils/validation');

const TYPE_OPTIONS = [
  { label: '链接', value: 'link' },
  { label: '文本', value: 'text' },
  { label: '图片说明', value: 'image' },
  { label: '文件说明', value: 'file_ref' },
];

function buildTagState(tags, selectedIds) {
  return (tags || []).map((item) => ({
    ...item,
    active: selectedIds.includes(item._id),
  }));
}

Page({
  data: {
    categories: [],
    tags: [],
    typeOptions: TYPE_OPTIONS,
    selectedCategoryName: '',
    selectedTypeLabel: '文本',
    submitting: false,
    submitButton: getEditorSubmitState({ submitting: false, formId: '' }),
    form: {
      id: '',
      title: '',
      summary: '',
      categoryId: '',
      tagIds: [],
      type: 'text',
      content: '',
      coverImage: '',
      isPublished: false,
    },
  },

  async onLoad(query) {
    try {
      await getApp().whenReady();

      let [categories, tags] = await Promise.all([
        categoryService.listCategories(),
        tagService.listTags(),
      ]);

      if (categories.length === 0 && tags.length === 0) {
        await bootstrapService.bootstrapDefaults();
        [categories, tags] = await Promise.all([
          categoryService.listCategories(),
          tagService.listTags(),
        ]);
      }

      this.setData({
        categories,
        tags: buildTagState(tags, this.data.form.tagIds),
        selectedCategoryName: categories[0] ? categories[0].name : '',
        'form.categoryId': this.data.form.categoryId || (categories[0] ? categories[0]._id : ''),
      });

      if (query.id) {
        const result = await materialService.getMaterialDetail(query.id);
        if (!result.material) {
          return;
        }

        const material = result.material;
        this.setData({
          form: {
            id: material._id,
            title: material.title,
            summary: material.summary,
            categoryId: material.categoryId,
            tagIds: material.tagIds || [],
            type: material.type,
            content: material.content,
            coverImage: material.coverImage || '',
            isPublished: Boolean(material.isPublished),
          },
          selectedCategoryName: (categories.find((item) => item._id === material.categoryId) || {}).name || '',
          selectedTypeLabel: (TYPE_OPTIONS.find((item) => item.value === material.type) || {}).label || '文本',
          tags: buildTagState(tags, material.tagIds || []),
          submitButton: getEditorSubmitState({ submitting: false, formId: material._id }),
        });
      }
    } catch (error) {
      wx.showToast({ title: getApp().globalData.bootError || '网络异常，请稍后重试', icon: 'none' });
    }
  },

  handleInput(event) {
    const field = event.currentTarget.dataset.field;
    this.setData({
      [`form.${field}`]: event.detail.value,
    });
  },

  handleCategoryChange(event) {
    const index = Number(event.detail.value);
    const category = this.data.categories[index];
    this.setData({
      'form.categoryId': category ? category._id : '',
      selectedCategoryName: category ? category.name : '',
    });
  },

  handleTypeChange(event) {
    const index = Number(event.detail.value);
    const typeOption = this.data.typeOptions[index];
    this.setData({
      'form.type': typeOption ? typeOption.value : 'text',
      selectedTypeLabel: typeOption ? typeOption.label : '文本',
    });
  },

  handleTagTap(event) {
    const tagId = event.currentTarget.dataset.id;
    const current = this.data.form.tagIds.slice();
    const next = current.includes(tagId)
      ? current.filter((item) => item !== tagId)
      : current.concat(tagId);

    this.setData({
      'form.tagIds': next,
      tags: buildTagState(this.data.tags, next),
    });
  },

  handlePublishChange(event) {
    this.setData({
      'form.isPublished': event.detail.value,
    });
  },

  async handleSubmit() {
    try {
      this.setData({
        submitting: true,
        submitButton: getEditorSubmitState({
          submitting: true,
          formId: this.data.form.id,
        }),
      });

      const payload = validateMaterialPayload(this.data.form);
      if (this.data.form.id) {
        payload.id = this.data.form.id;
      }
      await materialService.upsertMaterial(payload);
      wx.showToast({ title: '保存成功', icon: 'success' });
      wx.navigateBack();
    } catch (error) {
      wx.showToast({ title: error.message || '保存失败，请稍后重试', icon: 'none' });
      this.setData({
        submitting: false,
        submitButton: getEditorSubmitState({
          submitting: false,
          formId: this.data.form.id,
        }),
      });
    }
  },

  async handleDelete() {
    if (!this.data.form.id) {
      return;
    }

    try {
      const result = await new Promise((resolve, reject) => {
        wx.showModal({
          title: '确认删除',
          content: '删除后不可恢复，确定继续吗？',
          success: resolve,
          fail: reject,
        });
      });

      if (!result.confirm) {
        return;
      }

      await materialService.deleteMaterial(this.data.form.id);
      wx.showToast({ title: '删除成功', icon: 'success' });
      wx.navigateBack();
    } catch (error) {
      wx.showToast({ title: error.message || '删除失败，请稍后重试', icon: 'none' });
    }
  },
});
