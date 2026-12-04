<script>
export default {
  name: "ToggleButton",
  props: {
    /**
     * images array contains an array of {src: string, value: string} objects that represent the images to be displayed in the toggle.
     * The value property is used to identify the selected image when the toggle is clicked.
     */
    imageArray: {type: Array, required: true},
    property: {type: Object, required: true},
    isEnabled: {type: Boolean, default: true},
  },
  data: function () {
    return {
      toggleIndex: 0,
      toggleQuantity: this.imageArray?.length

    }
  },
  methods: {
    handleClick() {
      if (this.isEnabled) {
        this.toggleIndex = (this.toggleIndex + 1) % this.toggleQuantity
      } else {
        null
      }

      if (this.isEnabled) {
        if (this.property?.value) {
          this.$emit('emit-value', this.imageArray[this.toggleIndex])
        } else {
          this.$emit('emit-value', this.imageArray[this.toggleIndex].value)
        }
      }
    }
  },
  mounted() {
    if (this.property.value) {
      this.toggleIndex = this.imageArray.findIndex(image => image.value === this.property.value);
    } else {
      this.toggleIndex = this.imageArray.findIndex(image => image.value === this.property);
    }
  },
  watch: {
    property(newValue) {
      if (newValue?.value) {
        this.toggleIndex = this.imageArray.findIndex(image => image.value === newValue.value);
      } else {
        this.toggleIndex = this.imageArray.findIndex(image => image.value === newValue);
      }
    }
  }

}
</script>

<template>
  <div @click="handleClick()" class="me-2">
    <div class="text-center" v-for="image in imageArray" :key="image.src">
      <img


          v-show="toggleIndex === imageArray.indexOf(image)"
          class="img-fluid rounded-4 force-hover  border-width-togglee border "
          :class="image !== imageArray[0] && isEnabled ? 'bg-lighter border-primary-subtle' : ''"
          :src="image.src"
          :style="isEnabled ? 'box-shadow: 0 3px 6px rgba(0, 0, 0, 0.05)' : ''"
          alt="">
      <p class="pb-0 mb-0" style="font-size: 11px" v-show="toggleIndex === imageArray.indexOf(image)">{{
          image.value
        }}</p>
    </div>

  </div>
</template>

<style lang="css" scoped>
.border-width-togglee {

  border-width: .1rem;
}

</style>