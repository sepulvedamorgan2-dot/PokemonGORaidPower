<script>

import ModalContainer from "@/Components/Universal/Modal/ModalContainer.vue";
import {User} from "@/models/User.js";
import PageTabs from "@/Components/TradePageComponents/PageTabs.vue";
import {createUserWithEmailAndPassword, signInWithEmailAndPassword} from "firebase/auth";
import {auth} from "@/firebase/index.js";
import {UserCollection} from "@/firebase/UserCollection.js";
import cloneDeep from "lodash.clonedeep";
import {Offer} from "@/models/Offer.js";
import PokemonTradeImage from "@/Components/TradePageComponents/PokemonTradeImage.vue";

export default {
  name: "OfferSentModal",
  components: {
    PokemonTradeImage,
    PageTabs,
    ModalContainer,
  },
  data: function () {
    return {}
  },
  props: {
    offer: {type: Offer, required: false},
  },
  methods: {
    openModal() {
      this.$refs.OfferSentModal.openModal()
    },

  },
}
</script>

<template>
  <div >
    <teleport to="#app">
      <modal-container ref="OfferSentModal">
        <template v-slot:header>
          <div class="modal-header bg-primary">
            <h5 class="modal-title text-white w-100 text-center ps-4 fs-4 ">Offer Summary</h5>
            <button type="button" class="btn-close" @click="$refs.OfferSentModal.hideModal()"
                    aria-label="Close"></button>
          </div>
          <div></div>
        </template>
        <template v-slot:default>


          <div class="modal-body ">
            <h3>You Offered</h3>
            <div class="container-fluid px-0">
              <div class="row">
                <pokemon-trade-image class="col-4" :pokemon-instance="pokemonInstance"
                                     v-for="pokemonInstance in offer?.cardCreatorReceives"></pokemon-trade-image>
              </div>
            </div>
            <h3 class="pt-2">You'll Receive</h3>
            <div class="container-fluid px-0">
              <div class="row">
                <pokemon-trade-image class="col-4" :pokemon-instance="pokemonInstance"
                                     v-for="pokemonInstance in offer?.offerCreatorReceives"></pokemon-trade-image>
              </div>
            </div>
          </div>
        </template>
        <template v-slot:footer>
          <div class="modal-footer flex-nowrap gap-1">
            <router-link type="button"
                         class="btn btn-outline-dark w-50 m-0 rounded-3"
                         @click="$refs.OfferSentModal.hideModal()" :to="{name: 'Your Offers', params: {pageTab: 2}}">

                View Sent Offers

            </router-link>
            <button
                type="button"
                class="btn btn-primary w-50 m-0 rounded-3"
                @click="$refs.OfferSentModal.hideModal()"
            >
              Continue Browsing
            </button>
          </div>
        </template>


      </modal-container>
    </teleport>
  </div>
</template>

<style scoped>

</style>