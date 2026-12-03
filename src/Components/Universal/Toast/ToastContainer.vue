<script>
import {Toast} from 'bootstrap'

let idCounter = 0
export default {
  name: "ToastContainer",
  data: function () {
    return {
      id: idCounter++,
      bsToast: null,
      message: null,
      icon: null,
      bootstrapDelay: 3000,
      backgroundColor: null,


    }

  },
  methods: {
    fire(message, icon, backgroundColor) {
      this.message = message ? message : "Put an alert";
      this.icon = icon ? icon : "bi-check-circle";
      this.backgroundColor = backgroundColor ? backgroundColor : "bg-success";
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

  <div class="toast  top-0 fixed-top border-0 w-100 rounded-0" :class="backgroundColor ? backgroundColor : 'bg-toast'"  role="alert" aria-live="assertive"
       aria-atomic="true" ref="Toast">

    <div class="toast-body">
      <div class="container-fluid container-sm">
        <div class="row">
          <div  class="col-auto d-flex align-items-center justify-content-center text-center">
            <i class="bi text-white fs-3 " :class="icon ? icon : 'bi-check-circle'"></i>
          </div>
          <div class="col-auto d-flex align-items-center justify-content-center text-center">
            <p class="fs-6 text-white mb-0">{{message ? message : "Alerts"}}</p>
          </div>
          <div  class="col-auto d-flex align-items-center justify-content-center text-center ms-auto">
            <i class="bi text-white fs-3 bi-x force-hover " aria-label="Close Alert" @click="hide"></i>
          </div>

        </div>
      </div>

    </div>
    <div class=" rounded-0 bg-success" style="height: 2px;">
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


</style>