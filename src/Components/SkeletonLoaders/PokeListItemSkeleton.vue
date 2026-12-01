<script>
export default {
  name: "PokeListItemSkeleton"
}
</script>

<template>
  <div class="row placeholder-glow  g-0 ">
    <div class="col-auto col-sm-auto d-sm-block">
      <div style="aspect-ratio: 1/1" class="placeholder horz-card-img"></div>
    </div>

    <div class="col-4 col-sm-3 col-lg-2  d-flex align-items-center">
      <p class="fs-6 mb-1 ms-3 placeholder">Pokemon</p>
    </div>
    <div class="col-auto col-sm-auto d-none d-sm-none d-block">
      <div class="horz-card-img"></div>
    </div>

    <div class=" col ms-auto d-flex d-sm-none align-items-center ">
      <i class="fs-6 mb-1 ms-1 placeholder rounded-top-pill rounded-bottom-pill ">ee</i>
      <i class="fs-6 mb-1 ms-1 placeholder rounded-top-pill rounded-bottom-pill ">ee</i>
    </div>
    <div class="col-auto d-none d-sm-block">
      <div class="spacer"></div>
    </div>
    <div class=" col-auto d-flex align-items-center d-none d-sm-flex">
      <p class="fs-6 mb-1 ms-1 power-width placeholder">12</p>

    </div>
    <div class="col-auto d-none d-sm-block">
      <div class="spacer"></div>
    </div>
    <div class=" col-auto d-flex align-items-center d-none d-sm-flex">
      <p class="fs-6 mb-1 ms-1 power-width placeholder ">11</p>

    </div>
    <div class="col-auto d-none d-md-block">
      <div class="spacer"></div>
    </div>
    <div class=" col-auto d-none d-lg-flex align-items-center ">
      <p class="fs-6 mb-1 ms-1 movewidth placeholder py-1 rounded-pill">Fast Attack</p>

    </div>
    <div class="col-auto d-none d-md-block">
      <div class="spacer"></div>
    </div>
    <div class=" col-auto d-none d-lg-flex align-items-center ">
      <p class="fs-6 mb-1 ms-1 movewidth placeholder py-1 rounded-pill">Charged Attack</p>

    </div>

    <div class="ms-auto col-2 d-flex me-0 pe-2 text-center text-sm-end align-items-center">
      <div style="height: 2rem; width: 2rem;" class="fs-6 mb-1  ms-sm-auto me-2 placeholder"></div>

    </div>


  </div>
</template>


<style lang="scss" scoped>
@import "../../scss/_variable";

.horz-card-img {
  width: 80px;

  @media (max-width: 767px) {
    width: 70px;
  }
}

.poke-list {
  > div:nth-child(even) {
    background-color: $lighter;
  }
}

.power-width {
  width: 80px;
}

.movewidth {
  width: 120px;
}

.spacer {
  width: 25px;
}

</style>