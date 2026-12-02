<script>
export default {
  name: "CardContainer",

  props: {
    cardTitle: {
      type: String,

    },
    customTitle: {type: Boolean, default: false},

  },
}
</script>

<template>
  <div class="card box-shadow-card ">
    <div class="card-body p-2 ps-md-1 ps-1  p-sm-2 p-md-2">
      <div v-if="cardTitle || customTitle" class="row p-2 py-0  mb-1">
        <div class="col-10 ps-2 ps-sm-1">
          <div class="ms-0 ms-sm-1">
            <div v-if="!customTitle">
              <h4 class="fs-3 fw-bold  mb-0 text-capitalize text-start pb-0">
                {{ cardTitle }}</h4>
            </div>
            <div class="d-flex" v-if="customTitle">
              <slot name="card-header-manuel">
              </slot>
            </div>
          </div>
        </div>
        <div class="col-2 d-flex justify-content-end">

          <div class="me-sm-1 mt-sm-1 pb-0 pb-sm-0">
            <slot name="card-actions">
            </slot>
          </div>
        </div>
      </div>
      <slot name="card-body">
      </slot>
    </div>
    <div v-if="$slots['card-footer']" class="card-footer bg-lighter p-2 p-sm-2">
      <slot name="card-footer">
      </slot>
    </div>
  </div>
</template>

<style scoped>
.box-shadow-card {
  box-shadow: 0 4px 12px rgba(54, 43, 72, 0.06);

}
</style>