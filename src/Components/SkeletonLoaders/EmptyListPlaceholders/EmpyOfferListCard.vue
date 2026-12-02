<script>
export default {
  name: "EmpyOfferListCard",
  props: {
    message: {type: String, required: false, default: 'You have no outgoing offers'},
    callToAction: {type: String, required: false, default: 'Search player trade cards to create an offer'},
    callToActionLink: {type: String, required: false, default: '/search-trades'}
  }
}
</script>

<template>

  <div>
    <div class="py-5" >
      <div class="d-flex align-items-center justify-content-center h-100 text-center">
        <router-link :to="callToActionLink" class="text-decoration-none">
        <div class="pb-2 force-hover ">
        <p class="mb-1">{{message}}</p>
        <a class="text-typewater">{{callToAction}}</a>
        </div>
        </router-link>
      </div>

    </div>
  </div>


</template>

<style scoped>

</style>