<script>
export default {
  name: "SimpleTradeCardSkeleton",
  props: {
    haveToggle: {type: Boolean, default: true},
  }
}
</script>

<template>
  <div class="card placeholder-glow">
    <div class="card-body p-2 pt-1">
      <div class="d-flex pt-2 px-2">
        <div v-if="haveToggle" style="width: 60px; height: 60px" class="placeholder rounded-4 me-2">
        </div>
        <div>
          <h4  class="fs-1 fw-bold  mb-0 text-capitalize placeholder mt-1 pb- text-start pb-0 pt-0">Dummy
            Title</h4>
        </div>
      </div>
      <div style="padding-left: 5px" class="pt-2">
        <h4 class="col-auto rounded-pill me-1 mb-1 py-2  placeholder"
            style="width: 100px; height: 1rem"></h4>
        <h4 class="col-auto rounded-pill me-1 mb-1 py-2  placeholder"
            style="width: 140px; height: 1rem"></h4>
      </div>
      <div class="container-fluid px-0">
        <div class="row g-2 pt-2 px-1">
          <div class="col-4">
            <div style="aspect-ratio: 1/1" class="w-100 rounded-4 placeholder"></div>
          </div>
          <div class="col-4">
            <div style="aspect-ratio: 1/1" class="w-100 rounded-4 placeholder"></div>
          </div>
          <div class="col-4">
            <div style="aspect-ratio: 1/1" class="w-100 rounded-4 placeholder"></div>
          </div>
        </div>
      </div>
      <div class="container-fluid px-1">
        <div class="row pt-2">
          <div class="col-12">
            <div class=" w-100 rounded-4 rounded-t placeholder"
                 style="height: 2.5rem"></div>
          </div>

        </div>
      </div>

    </div>
  </div>
</template>

<style scoped>

</style>