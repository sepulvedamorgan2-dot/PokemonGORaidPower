<script>


import FindTradeForm from "@/Components/TradePageComponents/FindTradeForm.vue";
import PageTabs from "@/Components/TradePageComponents/PageTabs.vue";
import SimpleTradeCard from "@/Components/TradePageComponents/SimpleTradeCard.vue";
import TradeCard from "@/Components/TradePageComponents/TradeCard.vue";
import OfferTradeCard from "@/Components/TradePageComponents/OfferTradeCard.vue";
import {TradeCardCollection} from "@/firebase/TradeCardCollection.js";
import {TradeCardListsCollection} from "@/firebase/TradeCardListsCollection.js";
import cloneDeep from "lodash.clonedeep";
import {OfferCollection} from "@/firebase/OfferCollection.js";
import {Offer} from "@/models/Offer.js";
import {SIGNED_IN_WITH_CONTACT_INFO} from "@/models/User.js";
import OfferSentModal from "@/Components/Universal/Modal/OfferSentModal.vue";


export default {
  name: 'SearchTradesView',

  components: {
    OfferSentModal,
    OfferTradeCard,
    TradeCard,
    SimpleTradeCard,
    PageTabs,
    FindTradeForm,
  },
  data: function () {
    return {
      tradeCardToView: null,
      results: [],
      submittedOffer: null
    }
  },
  props: {
    pokemonListApi: {type: Array, required: true},
    tradeCardList: {type: Array, required: true},
    offers: {type: Array}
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
    },
    offers: {
      default: null
    }
  },
  methods: {
    handleSearch(searchParams) {
      console.log(searchParams)
      searchParams.user = this.authUser
      TradeCardCollection.getSearchQuerySnapshot(cloneDeep(searchParams), this.results).then(() => {
        this.$refs.pageTab.tabNumber = 2;
      });

    },
    async searchNew() {
      TradeCardCollection.getRecentAppTradeCardsSnapshot(this.results).then(() => {
        this.$refs.pageTab.tabNumber = 2;
      })

    },
    async openTradeCard(tradeCard) {
      this.tradeCardToView = tradeCard;
      await TradeCardListsCollection.getTradeCardLists(this.tradeCardToView);
      this.$refs.pageTab.tabNumber = 3;
    },
    handleOffer(offer) {
      this.submittedOffer = offer;
      this.$refs.OfferSentModal.openModal();
      this.$refs.pageTab.tabNumber = 2;

    }

  }


}
</script>

<template>

  <!-- ee-->

  <div class="container">
    <offer-sent-modal ref="OfferSentModal" :offer="submittedOffer"></offer-sent-modal>
    <div>
      <page-tabs ref="pageTab">
        <template #pageOne>

          <find-trade-form @search-new="searchNew()" @search="handleSearch($event)" :pokemon-list-api="pokemonListApi"
                           :pokemon-list="pokemonList"></find-trade-form>

        </template>
        <template #pageTwo>

          <button class="btn btn-primary mb-2  mt-3 rounded-4" v-on:click="$refs.pageTab.tabNumber = 1">Search Again
          </button>
          <div>
            <div class="col-12">
              <label class="form-label">Search Results</label>
            </div>

          </div>
          <div class="row g-1">
            <div v-show="tradeCard.ownerUid !== this.authUser?.uid" v-for="tradeCard in results"
                 class="col-12 force-hover  col-sm-6 col-lg-4">
              <simple-trade-card :haveFlightInfo="true"
                                 v-on:click="openTradeCard(tradeCard)"
                                 :key="tradeCard.id" :trade-card="tradeCard">
              </simple-trade-card>
            </div>
          </div>
        </template>
        <template #pageThree>
          <div class="row justify-content-center">
            <div class="col-12 col-sm-10 col-lg-8 pt-2">
              <button class="btn btn-primary mb-0  mt-3 rounded-4" v-on:click="$refs.pageTab.tabNumber = 2">Back
              </button>
            </div>
          </div>

          <div class="row justify-content-center">

            <offer-trade-card @offer-submitted="handleOffer($event)" :user-pokemon-list="pokemonList"
                              class="col-12 col-sm-10 col-lg-8 pt-2" :isNew="false" :pokemon-list-api="pokemonListApi"
                              :pokemon-list="pokemonList"
                              :existing-trade-card="tradeCardToView">

            </offer-trade-card>
          </div>


        </template>
      </page-tabs>

    </div>
  </div>
</template>

<style scoped>

</style>