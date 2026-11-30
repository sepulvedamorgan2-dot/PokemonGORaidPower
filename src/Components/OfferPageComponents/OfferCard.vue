<script>
import PokemonTradeImage from "@/Components/TradePageComponents/PokemonTradeImage.vue";
import {OfferCollection} from "@/firebase/OfferCollection.js";

export default {
  name: "OfferCard",
  computed: {
    OfferCollection() {
      return OfferCollection
    },

  },
  components: {PokemonTradeImage},
  props: {
    offer: {type: Object, required: true},

  },
  inject: {
    authUser: {
      default: null
    }
  },
  methods: {
    async copyText(text) {
      try {
        await navigator.clipboard.writeText(text);
        console.log("Text copied to clipboard");
      } catch (err) {
        console.error("Failed to copy: ", err);
      }
    },
    getOffererSocials(offer) {
      const array = Object.entries(offer.offerCreator.socialMedia).map(([platform, handle]) => {
        return {platform, handle};
      });
      array.push({platform: 'Friendship Code', handle: offer.offerCreator.friendshipCode});
      return array;
    },
    getCardCreatorSocials(offer) {
      const array = Object.entries(offer.cardCreator.socialMedia).map(([platform, handle]) => {
        return {platform, handle};
      });
      array.push({platform: 'Friendship Code', handle: offer.cardCreator.friendshipCode});
      return array;
    },
    getBadgeClass(status) {
      let baseClass = 'badge rounded-pill border px-2 py-1 ';
      switch (status) {
        case 'Pending':
          baseClass += 'bg-typewater text-white';
          return baseClass;
        case 'Accepted':
          baseClass += 'bg-success text-white';
          return baseClass;
        case 'Declined':
          baseClass += 'bg-danger text-white';
          return baseClass;
        case 'Completed':
          baseClass += 'bg-success text-white';
          return baseClass;
      }
    }
  },

}
</script>

<template>
  <div class="row g-1">
    <div>
      <div
          class="card">
        <div class="card-body">
          <div>
            <h2>{{ offer.title }}</h2>
            <p class="card-text mb-1">Status: <span :class="getBadgeClass(offer.status)">{{ offer.status }}</span></p>
            <div v-if="authUser.uid === offer.cardCreator.uid">
              <h5>You Receive {{ offer.offerCreator.displayName }}'s:</h5>
              <div class="mb-1">
                <h4 v-for="option in offer.wantOptions" :class="{
                ['bg-'+option.tagClass]: option.tagClass !== 'd-none',
                'd-none': option.tagClass === 'd-none',}" class="col-auto badge me-1 mb-1 ">
                  {{ option.selected }}
                </h4>
              </div>
              <div class="row pb-1">
                <pokemon-trade-image :no-preset-size="true" :pokemon-instance="pokemon"
                                     v-for="pokemon in offer.cardCreatorReceives"
                                     class="col-4"></pokemon-trade-image>
              </div>
              <h5 class="mb-0">You Give: </h5>
              <div class="mb-1">
                <h4 v-for="option in offer.haveOptions" :class="{
                ['bg-'+option.tagClass]: option.tagClass !== 'd-none',
                'd-none': option.tagClass === 'd-none',}" class="col-auto badge me-1 mb-1 ">
                  {{ option.selected }}
                </h4>
              </div>
              <div class="row">
                <pokemon-trade-image :no-preset-size="true" :pokemon-instance="pokemon"
                                     v-for="pokemon in offer.offerCreatorReceives"
                                     class="col-4"></pokemon-trade-image>
              </div>
            </div>
            <div v-if="authUser.uid === offer.offerCreator.uid">
              <h5 class="mb-0">You Receive {{ offer.cardCreator.displayName }}'s:</h5>
              <div class="mb-1">
                <h4 v-for="option in offer.haveOptions" :class="{
                ['bg-'+option.tagClass]: option.tagClass !== 'd-none',
                'd-none': option.tagClass === 'd-none',}" class="col-auto badge me-1 mb-1 ">
                  {{ option.selected }}
                </h4>
              </div>
              <div class="row pb-1">
                <pokemon-trade-image :no-preset-size="true" :pokemon-instance="pokemon"
                                     v-for="pokemon in offer.offerCreatorReceives"
                                     class="col-4"></pokemon-trade-image>
              </div>
              <h5 class="mb-0">You Give: </h5>
              <div class="mb-1">
                <h4 v-for="option in offer.wantOptions" :class="{
                ['bg-'+option.tagClass]: option.tagClass !== 'd-none',
                'd-none': option.tagClass === 'd-none',}" class="col-auto badge me-1 mb-1 ">
                  {{ option.selected }}
                </h4>
              </div>
              <div class="row">
                <pokemon-trade-image :no-preset-size="true" :pokemon-instance="pokemon"
                                     v-for="pokemon in offer.cardCreatorReceives"
                                     class="col-4"></pokemon-trade-image>
              </div>
            </div>

            <div v-if="offer.status === 'Accepted'">
              <h5>Contact Methods:</h5>
              <div v-if="authUser.uid === offer.offerCreator.uid">
                <div v-for="social in getCardCreatorSocials(offer)" :key="social.platform" class="mb-1">
                  <!-- Label above the box -->
                  <label class="form-label t mb-1 text-capitalize">
                    {{ offer.cardCreator.displayName }}'s {{ social.platform }}
                  </label>

                  <div
                      class="border rounded-4 force-hover py-2 px-3 d-flex align-items-center justify-content-between"
                      @click="copyText(social.handle)"
                  >
                    <i class="bi bi-copy opacity-0" aria-hidden="true"></i>
                    <span class="fw-semibold">{{ social.handle }}</span>
                    <i class="bi bi-copy"></i>
                  </div>
                </div>
              </div>
              <div v-if="authUser.uid === offer.cardCreator.uid">
                <div v-for="social in getOffererSocials(offer)" :key="social.platform" class="mb-1">
                  <!-- Label above the box -->
                  <label class="form-label t mb-1 text-capitalize">
                    {{ offer.offerCreator.displayName }}'s {{ social.platform }}
                  </label>

                  <div
                      class="border rounded-4 force-hover py-2 px-3 d-flex align-items-center justify-content-between"
                      @click="copyText(social.handle)"
                  >
                    <i class="bi bi-copy opacity-0" aria-hidden="true"></i>
                    <span class="fw-semibold">{{ social.handle }}</span>
                    <i class="bi bi-copy"></i>
                  </div>
                </div>
              </div>
            </div>
            <div>
              <slot>

              </slot>
            </div>
          </div>
        </div>

      </div>
    </div>
  </div>
</template>

<style scoped>

</style>