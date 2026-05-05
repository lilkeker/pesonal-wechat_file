Component({
  properties: {
    material: {
      type: Object,
      value: {},
    },
  },
  methods: {
    handleTap() {
      this.triggerEvent('cardtap', { id: this.properties.material._id });
    },
  },
});
