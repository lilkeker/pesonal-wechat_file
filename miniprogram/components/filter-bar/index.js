Component({
  properties: {
    categories: {
      type: Array,
      value: [],
    },
    tags: {
      type: Array,
      value: [],
    },
    selectedCategoryId: {
      type: String,
      value: '',
    },
    selectedTagIds: {
      type: Array,
      value: [],
    },
  },
  methods: {
    onCategoryTap(event) {
      this.triggerEvent('categorychange', {
        id: event.currentTarget.dataset.id || '',
      });
    },
    onTagTap(event) {
      this.triggerEvent('tagchange', {
        id: event.currentTarget.dataset.id,
      });
    },
  },
});

