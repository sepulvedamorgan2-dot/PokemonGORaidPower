
<script>
import {Collapse} from "bootstrap";
let counter = 1;
export default {
  name: "BootstrapCollapse",
  data: function () {
    return {
      bsCollapse: null,
      id: "collapse-" + counter++,
    }
  },
  methods: {
    toggleCollapse() {
      this.bsCollapse.toggle();
    },
    showCollapse() {
      this.bsCollapse.show();
    },
    hideCollapse() {
      this.bsCollapse.hide();
    }
  },
  mounted() {
    this.bsCollapse = new Collapse(this.$refs.collapse, {toggle: false});
  }

}
</script>

<template>
<div ref="collapse" class="collapse" :aria-label="'collapse' + id" >
  <slot>

  </slot>
</div>
</template>

<style scoped>

</style>