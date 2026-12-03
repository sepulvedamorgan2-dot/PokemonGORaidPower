<script>
export default {
  name: "PageTabsSkeleton",
  props: {
    tabCount: {type: Number, required: true},
  },
  data() {
    return{
      tabArray: []
    }
  },
  methods: {
    getTabCount() {
      this.tabArray = []
      for (let i = 0; i < this.tabCount; i++) {
        this.tabArray.push('secrets' + i)
      }
    },

  },
  computed: {
    getTabCount() {
      this.tabArray = []
      for (let i = 0; i < this.tabCount; i++) {
        this.tabArray.push('secrets' + i)
      }
      return this.tabArray
    }
  }
}
</script>

<template>
  <div class="placeholder-glow">
    <div class="container-fluid px-0">
      <div class="row pt-2 g-1">
        <div class="col-6 col-sm-4" v-for="tab in getTabCount" :key="tab" :class="tabArray.indexOf(tab) + 1 > 1 && ((tabArray.indexOf(tab) + 1) % 2 !== 0  )? 'col-12 col-sm-4':''">
          <button class="btn btn-outline-primary placeholder w-100 rounded-1"></button>
        </div>


      </div>

    </div>

  </div>
</template>

<style scoped>

</style>