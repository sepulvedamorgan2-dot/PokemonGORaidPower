<script>
import {Toast} from 'bootstrap'
export default {
  name: "ToastContainer",
  data: function () {
    return {
      bsToast: null,
      message: null,
      icon: null,
      bootstrapDelay: 3000,
      backgroundColor: null,


    }

  },
  methods: {
    async fire(message, icon, backgroundColor) {
      this.message = message ? message : "Put an alert";
      this.icon = icon ? icon : "bi-check-circle";
      this.backgroundColor = backgroundColor ? backgroundColor : "bg-success";
      await(this.$nextTick())
      this.bsToast.show();
      this.$refs.loader.animate([
        { width: '100%' },
        { width: '0%' }
      ], {
        duration: this.bootstrapDelay + 300,
        easing: 'linear'
      });

    },
    hide() {
      this.bsToast.hide();
    },

  },
  mounted() {
    this.bsToast = new Toast(this.$refs.Toast, {
      delay: this.bootstrapDelay,

    })

  }
}
</script>

<template>

  <div class="toast   border-0 width-control  mt-0 mt-sm-2 rounded-0" :class="backgroundColor ? backgroundColor : 'bg-toast'"  role="alert" aria-live="assertive"
       aria-atomic="true" ref="Toast">

    <div class="toast-body">
      <div class="container-fluid container-sm">
        <div class="row align-items-center flex-nowrap">
          <div class="col-auto d-flex align-items-center justify-content-center">
            <i class="bi text-white fs-3" :class="icon ? icon : 'bi-check-circle'"></i>
          </div>

          <div class="col min-w-0 d-flex align-items-center ">
            <p class="fs-6 text-white mb-0 text-break">{{ message ? message : "Alerts" }}</p>
          </div>

          <div class="col-auto d-flex align-items-center justify-content-center">
            <i class="bi text-white fs-3 bi-x force-hover" aria-label="Close Alert" @click="hide"></i>
          </div>
        </div>
      </div>

    </div>
    <div class=" rounded-0 " style="height: 2px;">
      <div class="h-100 bg-primary-subtle w-0" ref="loader">

      </div>
    </div>
  </div>



</template>

<style scoped lang="scss">
@use "sass:color";
@import "@/scss/_variable.scss";

.col-auto {
  padding-left: .5rem;
  padding-right: .5rem;
}
.bg-toast {
  background-color:  color.scale($success, $lightness: 10%);

}

.width-control {
  position: fixed;
  top: 0;
  left: 50%;
  transform: translateX(-50%);
  width: 50%;
  z-index: 1080;
}

@media screen and (max-width: 576px) {
  .width-control {
    width: 100%;
  }
}


</style>