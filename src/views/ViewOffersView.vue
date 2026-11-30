<script>

import ToggleCard from "@/Components/TradePageComponents/ToggleCard.vue";
import TradeCard from "@/Components/TradePageComponents/TradeCard.vue";
import TradePage from "@/Components/TradePageComponents/TradePage.vue";
import PageTabs from "@/Components/TradePageComponents/PageTabs.vue";
import {OfferCollection} from "@/firebase/OfferCollection.js";
import PokemonTradeImage from "@/Components/TradePageComponents/PokemonTradeImage.vue";
import OfferCard from "@/Components/OfferPageComponents/OfferCard.vue";
import confirmDeleteModal from "@/Components/Universal/Modal/ConfirmDeleteModal.vue";


export default {
  name: 'ViewOffersView',
  computed: {
    confirmDeleteModal() {
      return confirmDeleteModal
    },
    OfferCollection() {
      return OfferCollection
    }
  },
  components: {
    OfferCard,
    PokemonTradeImage,
    PageTabs,

    TradeCard,
    ToggleCard,
    TradePage
  },

  data: function () {

    return {}
  },
  props: {
    pokemonList: {type: Array, required: true},
    pokemonListApi: {type: Array, required: true},
    tradeCardList: {type: Array, required: true},
    offers: {type: Array, required: true}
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
    getSocials(offer) {
      const array = Object.entries(offer.offerCreator.socialMedia).map(([platform, handle]) => {
        return {platform, handle};
      });
      array.push({platform: 'Friendship Code', handle: offer.offerCreator.friendshipCode});
      return array;
    },

  },
  inject: {
    authUser: {
      default: null,
    },
    test: {
      default: null
    }


  },


}
</script>

<template>
  <div @click="test()" class="container">
    <div  class="row justify-content-center">
      <div class="col-12 col-lg-8 mt-3">
        <page-tabs :tab-array="['Received Offers', 'Outgoing Offers', 'Offer History']" ref="pageTab">
          <template #pageOne>
            <offer-card v-for="offer in offers" class="col-12 col-md-6 pt-2"  v-show="offer.cardCreator.uid === authUser.uid && (offer.status === 'Pending' || offer.status === 'Accepted')"  :offer="offer">
              <div v-if="offer.status === 'Pending'" class="d-flex pt-2">
                <button v-on:click="OfferCollection.setOfferDeclined(offer)" class="col-6 btn btn-outline-danger">
                  Decline
                </button>
                <button v-on:click="OfferCollection.setOfferAccepted(offer)" class="col-6  btn btn-success ms-1">Accept
                  Offer
                </button>
              </div>
              <div v-if="offer.status === 'Accepted'" class="d-flex pt-2">
                <button v-on:click="OfferCollection.setOfferPending(offer)" class="btn btn-outline-danger">
                  Unaccept Offer
                </button>
                <button v-on:click="OfferCollection.setOfferCompleted(offer)" class="btn btn-success ms-1">
                  Mark Completed
                </button>
              </div>
              <div v-if="offer.status === 'Declined'" class="d-flex pt-2">
                <button v-on:click="OfferCollection.setOfferPending(offer)" class="btn btn-outline-danger">
                  Revoke Decline
                </button>
              </div>
            </offer-card>
          </template>
          <template #pageTwo>

            <div class="row g-1">
              <offer-card v-for="offer in offers" class="col-12 col-md-6 pt-2"  v-show="offer.offerCreator.uid === authUser.uid && (offer.status === 'Pending' || offer.status === 'Accepted')"  :offer="offer">
                <div v-if="offer.status === 'Pending'" class="d-flex pt-2">
                  <button v-on:click="OfferCollection.deleteOffer(offer)" class="btn btn-outline-danger">
                    Cancel And Delete Offer
                  </button>
                </div>
                <div v-if="offer.status === 'Accepted'" class="d-flex pt-2">
                  <button v-on:click="OfferCollection.deleteOffer(offer)" class="btn btn-outline-danger">
                    Cancel And Delete Offer
                  </button>
                </div>
              </offer-card>

            </div>
          </template>
          <template #pageThree>

            <div class="row g-1">
              <offer-card :offer="offer" v-for="offer in offers" class="col-12 col-md-6 pt-2"  v-show="offer.status === 'Declined' || offer.status === 'Completed'">
                <div v-if="offer.status === 'Declined'" class="d-flex pt-2">

                  <button v-on:click="OfferCollection.deleteOffer(offer)" class=" col-6 btn btn-outline-danger">
                    Delete Offer
                  </button>
                  <button v-if="authUser.uid === offer.cardCreator.uid" v-on:click="OfferCollection.setOfferPending(offer)" class="col-6  ms-1 btn btn-success">
                    Revoke Decline
                  </button>
                </div>
                <div v-if="offer.status === 'Completed'" class="d-flex pt-2">
                  <button v-on:click="OfferCollection.setOfferPending(offer)" class="btn btn-outline-danger">
                    Revoke Completion
                  </button>
                </div>
              </offer-card>
<!--              <div v-for="offer in offers" class="col-12 col-md-6 pt-2">-->
<!--                <div-->
<!--                    v-if=" (offer.status === 'Accepted' || offer.status === 'Declined' || offer.status === 'Completed')"-->
<!--                    class="card">-->
<!--                  <div class="card-body">-->
<!--                    <div>-->
<!--                      <h2>{{ offer.title }}</h2>-->
<!--                      <p class="card-text mb-1">Status: {{ offer.status }}</p>-->
<!--                      <h5>You Receive {{ offer.offerCreator.displayName }}'s:</h5>-->
<!--                      <div class="row pb-1">-->
<!--                        <pokemon-trade-image :no-preset-size="true" :pokemon-instance="pokemon"-->
<!--                                             v-for="pokemon in offer.cardCreatorReceives"-->
<!--                                             class="col-4"></pokemon-trade-image>-->
<!--                      </div>-->
<!--                      <h5>You Give: </h5>-->
<!--                      <div class="row">-->
<!--                        <pokemon-trade-image :no-preset-size="true" :pokemon-instance="pokemon"-->
<!--                                             v-for="pokemon in offer.offerCreatorReceives"-->
<!--                                             class="col-4"></pokemon-trade-image>-->
<!--                      </div>-->
<!--                      <div v-if="offer.status === 'Accepted' || offer.status === 'Completed'">-->
<!--                        <h5>Contact Methods:</h5>-->
<!--                        <div v-for="social in getSocials(offer)" :key="social.platform" class="mb-1">-->
<!--                          &lt;!&ndash; Label above the box &ndash;&gt;-->
<!--                          <label class="form-label t mb-1 text-capitalize">-->
<!--                            {{ offer.offerCreator.displayName }}'s {{ social.platform }}-->
<!--                          </label>-->

<!--                          &lt;!&ndash; Rounded-4 clickable box &ndash;&gt;-->
<!--                          <div-->
<!--                              class="border rounded-4 force-hover py-2 px-3 d-flex align-items-center justify-content-between"-->
<!--                              @click="copyText(social.handle)"-->
<!--                          >-->
<!--                            &lt;!&ndash; Invisible spacer to keep the text dead-center &ndash;&gt;-->
<!--                            <i class="bi bi-copy opacity-0" aria-hidden="true"></i>-->
<!--                            &lt;!&ndash; Centered code/handle &ndash;&gt;-->
<!--                            <span class="fw-semibold">{{ social.handle }}</span>-->
<!--                            &lt;!&ndash; Right-aligned Bootstrap copy icon &ndash;&gt;-->
<!--                            <i class="bi bi-copy"></i>-->
<!--                          </div>-->
<!--                        </div>-->
<!--                      </div>-->
<!--                      <div v-if="offer.status === 'Accepted' && offer.cardCreator.uid === authUser.uid" class="d-flex pt-2">-->
<!--                        <button v-on:click="OfferCollection.setOfferPending(offer)" class="btn btn-outline-danger">-->
<!--                          Revoke Acceptance-->
<!--                        </button>-->
<!--                      </div>-->
<!--                      <div v-if="offer.status === 'Declined' " class="d-flex pt-2">-->
<!--                        <button v-on:click="OfferCollection.setOfferPending(offer)" class="btn btn-outline-danger">-->
<!--                          Revoke Decline-->
<!--                        </button>-->
<!--                      </div>-->
<!--                    </div>-->
<!--                  </div>-->

<!--                </div>-->
<!--              </div>-->
            </div>
          </template>

        </page-tabs>
      </div>
    </div>
  </div>
</template>

<style scoped>

</style>