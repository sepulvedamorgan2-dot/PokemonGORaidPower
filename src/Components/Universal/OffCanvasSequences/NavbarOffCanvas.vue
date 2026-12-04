<script>
import OffCanvasContainer from "@/Components/Universal/OffCanvasContainer.vue";

export default {
  name: "NavbarOffCanvas",
  components: {
    OffCanvasContainer,

  },

  data: function () {
  },

  props: {
    listToFilter: {Array, Required: true},
    searchQuery: {String, Required: false}
  },

  methods: {
    openOffCanvas() {
      this.$refs.NavbarOffCanvas.openOffCanvas();
    },
    closeOffCanvas() {
      this.$refs.NavbarOffCanvas.hideOffCanvas();
    },
  },

  mounted() {

  },

  watch: {

  },
}
</script>

<template>
  <div>
    <teleport to="#app">
      <off-canvas-container style="width: 275px" :logo="true" :title-array="['Trade Hub']" ref="NavbarOffCanvas" >
        <template #pageOne>
          <!-- Requires Bootstrap Icons CDN -->
          <div class="offcanvas-body  px-4 py-3">
            <p class="fs-2 fw-semibold px-2 mb-3">Menu</p>


            <!-- Trading Section -->
            <h6 class="text-uppercase text-body-secondary fw-semibold small px-2 mb-2" style="letter-spacing: 0.05em;">
              Trading
            </h6>
            <ul class="nav flex-column gap-1">
              <li class="nav-item">
                <a href="#" class="nav-link link-body-emphasis px-2 py-2 rounded-2 d-flex align-items-center gap-3">
                  <i class="bi bi-search text-secondary"></i>
                   <span><router-link to="search-trades" @click="closeOffCanvas" class="text-decoration-none">Search the Trade Hub</router-link></span>
                </a>
              </li>
              <li class="nav-item">
                <a href="#" class="nav-link link-body-emphasis px-2 py-2 rounded-2 d-flex align-items-center gap-3">
                  <i class="bi bi-collection text-secondary"></i>
                  <span><router-link to="/trade-cards" @click="closeOffCanvas" class="text-decoration-none">Your Trade Cards</router-link></span>
                </a>
              </li>
              <li class="nav-item">
                <a href="#" class="nav-link link-body-emphasis px-2 py-2 rounded-2 d-flex align-items-center gap-3">
                  <i class="bi bi-box-seam text-secondary"></i>
                  <span><router-link to="/" @click="closeOffCanvas" class="text-decoration-none">Your PokeList</router-link></span>
                </a>
              </li>
              <li class="nav-item">
                <a href="#" class="nav-link link-body-emphasis px-2 py-2 rounded-2 d-flex align-items-center gap-3">
                  <i class="bi bi-arrow-left-right text-secondary"></i>
                  <span><router-link to="/offers" @click="closeOffCanvas" class="text-decoration-none">View Your Offers</router-link></span>

                </a>
              </li>
            </ul>
            <h6 class="mt-2 text-uppercase text-body-secondary fw-semibold small px-2 mb-2" style="letter-spacing: 0.05em;">
              Raiding
            </h6>
            <ul class="nav flex-column gap-1">
              <li class="nav-item">
                <a href="#" class="nav-link link-body-emphasis px-2 py-2 rounded-2 d-flex align-items-center gap-3">
                  <i class="bi bi-patch-exclamation text-secondary"></i>
                  <span><router-link to="#" @click="closeOffCanvas" class="text-decoration-none">Raid Teams</router-link></span>
                </a>
              </li>
            </ul>
            <h6 class="mt-2 text-uppercase text-body-secondary fw-semibold small px-2 mb-2" style="letter-spacing: 0.05em;">
              Tools
            </h6>
            <ul class="nav flex-column gap-1">
              <li class="nav-item">
                <a href="#" class="nav-link link-body-emphasis px-2 py-2 rounded-2 d-flex align-items-center gap-3">
                  <i class="bi bi-sliders2 text-secondary"></i>
                  <span><router-link to="#" @click="closeOffCanvas" class="text-decoration-none">Search String Generator</router-link></span>
                </a>
              </li>
              <li class="nav-item">
                <a href="#" class="nav-link link-body-emphasis px-2 py-2 rounded-2 d-flex align-items-center gap-3">
                  <i class="bi bi-egg text-secondary"></i>
                  <span><router-link to="#" @click="closeOffCanvas" class="text-decoration-none">Sync Egg Distance</router-link></span>
                </a>
              </li>
            </ul>
          </div>

        </template>
      </off-canvas-container>
    </teleport>
  </div>
</template>

<style scoped>

</style>