<script>

import ToggleCard from "@/Components/TradePageComponents/ToggleCard.vue";
import TradeCard from "@/Components/TradePageComponents/TradeCard.vue";
import TradePage from "@/Components/TradePageComponents/TradePage.vue";
import {auth} from "@/firebase/index.js";
import {SIGNED_IN_WITHOUT_CONTACT_INFO} from "@/models/User.js";
import ToggleButton from "@/Components/TradePageComponents/ToggleButton.vue";
import SimpleTradeCardSkeleton from "@/Components/SkeletonLoaders/SimpleTradeCardSkeleton.vue";


export default {
  name: 'TradeCardView',
  computed: {
    SIGNED_IN_WITHOUT_CONTACT_INFO() {
      return SIGNED_IN_WITHOUT_CONTACT_INFO
    }
  },
  components: {
    SimpleTradeCardSkeleton,
    ToggleButton,

    TradeCard,
    ToggleCard,
    TradePage
  },

  data: function () {

    return {
      loading: true
    }
  },
  props: {
    pokemonList: {type: Array, required: true},
    pokemonListApi: {type: Array, required: true},
    tradeCardList: {type: Array, required: true},
  },

  methods: {
    auth() {
      return auth
    },
    addTradeCard(tradeCard) {
      this.tradeCardList.push(tradeCard);
    }
  },
  inject: {
    authUser: {
      default: null
    },
    pokemonList: {
      default: null
    },
    determineUserAccess: {
      default: null
    }
  },
  watch: {
    authUser: {
      handler: function () {
        this.determineUserAccess(SIGNED_IN_WITHOUT_CONTACT_INFO)
      }
    },


  }

}
</script>

<template>

  <!-- ee-->

  <div class="container">
    <div class="row justify-content-center">
      <div class="col-12 col-lg-10 mt-3">

                <div v-if="authUser?.uid === ''">
                  <div>
                    <div class="card mb-2">
                      <div class="card-body placeholder-glow">
                        <h1 class="pb-0">
                          <span class="placeholder col-6"></span>
                        </h1>
                        <p class="pt-0 mb-0 fs-5">
                          <span class="placeholder col-4 "></span>
                        </p>
                      </div>
                    </div>
                    <div class="row g-1">
                      <div class="col-md-6 col-lg-4">
                        <simple-trade-card-skeleton :have-toggle="false"></simple-trade-card-skeleton>
                      </div>
                      <div class="col-md-6 col-lg-4">
                        <simple-trade-card-skeleton :have-toggle="false"></simple-trade-card-skeleton>
                      </div>
                      <div class="col-md-6 col-lg-4">
                        <simple-trade-card-skeleton :have-toggle="false"></simple-trade-card-skeleton>
                      </div>

                    </div>

                  </div>
                </div>
                 <div  v-else-if="authUser?.uid === false">
                   <div  class="d-flex flex-wrap py-3 border-top bg-light-subtle border-bottom" >
                     <div style="height: 30vh" class="w-100 px-4  text-center align-content-center">
                       <a class="text-center text-typewater" @click="determineUserAccess(SIGNED_IN_WITHOUT_CONTACT_INFO)" >Create an account or sign in to create and post trade cards</a>

                     </div>
                   </div>
                 </div>

                <trade-page v-else-if="authUser?.uid" @add-trade-card="addTradeCard" :pokemon-list-api="pokemonListApi" :pokemon-list="pokemonList" :trade-card-list="tradeCardList" ></trade-page>

      </div>
    </div>
  </div>
</template>

<style scoped>

</style>