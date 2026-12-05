<script>

import ImageWithDetails from "@/Components/Universal/ImageWithDetails.vue";
import CardContainer from "@/Components/Universal/CardContainer.vue";
import PageTabs from "@/Components/TradePageComponents/PageTabs.vue";
import TradeCard from "@/Components/TradePageComponents/TradeCard.vue";
import {VueDraggable} from "vue-draggable-plus";
import SimpleTradeCard from "@/Components/TradePageComponents/SimpleTradeCard.vue";
import {TradeCardCollection} from "@/firebase/TradeCardCollection.js";
import {TradeCardListsCollection} from "@/firebase/TradeCardListsCollection.js";
import SimpleTradeCardSkeleton from "@/Components/SkeletonLoaders/SimpleTradeCardSkeleton.vue";
import {SIGNED_IN_WITH_CONTACT_INFO} from "@/models/User.js";

export default {
  name: 'TradePage',
  computed: {
    TradeCardCollection() {
      return TradeCardCollection
    }
  },


  components: {
    SimpleTradeCardSkeleton,
    SimpleTradeCard,
    VueDraggable,
    PageTabs,
    TradeCard,
    CardContainer,

    ImageWithDetails

  },
  data: function () {
    return {
      tradeCardToEdit: null,
      loading: true,
      fireOnlyOnce: true
    }
  },
  props: {
    pokemonList: {type: Array, required: true},
    pokemonListApi: {type: Array, required: true},
    tradeCardList: {type: Array, required: true},


  },
  inject: {
    authUser: {
      default: null
    },
    fireGlobalToast: {
      default: null
    },
    determineUserAccess: {
      default: null
    }

  }, async created() {
    await TradeCardCollection.syncTradeCards(this.tradeCardList, this.authUser)
    this.loading = false
  }, methods: {
    addTradeCard(tradeCard) {
      TradeCardCollection.addTradeCard(tradeCard).then((tradeCardRef) => {
        console.log('Trade card added to Firestore:', tradeCardRef);
        TradeCardListsCollection.setTradeCardLists(tradeCard, tradeCardRef)
      }).finally(() => {
        this.fireGlobalToast('Trade card saved successfully!', 'bi-check-circle', 'bg-toast')
        this.$refs.pageTab.tabNumber = 1
      })

    }, async openTradeCard(tradeCard) {
      this.tradeCardToEdit = tradeCard;
      await TradeCardListsCollection.getTradeCardLists(this.tradeCardToEdit);
      this.$refs.pageTab.tabNumber = 3;
    },
    async handleDelete(tradeCard) {
      this.$refs.pageTab.tabNumber = 1;
      await TradeCardCollection.deleteTradeCard(this.tradeCardToEdit);
      this.fireGlobalToast('Trade card deleted successfully!', 'bi-check-circle', 'bg-toast')
    },
    getStatusBadgeClass(tradeCard) {
      if (tradeCard.status === TradeCardCollection.CARD_STATUS_ACTIVE) {
        return 'bg-success';
      } else if (tradeCard.status === TradeCardCollection.CARD_STATUS_REQUIRES_ACTION) {
        return 'bg-typefire';
      } else if (tradeCard.status === TradeCardCollection.CARD_STATUS_UNLISTED) {
        return 'bg-secondary';
      }
      return 'bg-secondary';

    },
    async listAllCards() {
      if (!this.determineUserAccess(SIGNED_IN_WITH_CONTACT_INFO)) {
        this.fireGlobalToast('You must have your profile details filled out to list all trade cards', 'bi-exclamation-triangle', 'bg-typefire')
        return;
      }
      await Promise.all(this.tradeCardList.items.map(tradeCard => {
        if (tradeCard.status === TradeCardCollection.CARD_STATUS_UNLISTED) {
          tradeCard.status = TradeCardCollection.CARD_STATUS_ACTIVE;
          return TradeCardCollection.setTradeCardStatus(tradeCard, TradeCardCollection.CARD_STATUS_ACTIVE);
        }
      }));
      this.fireGlobalToast('All trade cards listed successfully!', 'bi-check-circle', 'bg-toast')

    }
  },
  watch: {
    tradeCardList: {
      handler: function () {
        if (this.authUser?.uid &&
            this.tradeCardList.items.some(tradeCard => tradeCard.status === TradeCardCollection.CARD_STATUS_REQUIRES_ACTION
                && this.fireOnlyOnce
            )) {
          this.fireOnlyOnce = false;
          this.fireGlobalToast('You have trade cards that need review', 'bi-exclamation-circle', 'bg-typefire')
        }
      }, deep: true
    }
  }


}

</script>

<template>

  <page-tabs ref="pageTab">

    <template #pageOne>
      <div v-if="authUser?.uid" @click="$refs.pageTab.tabNumber = 2" class="position-fixed bottom-0 end-0 m-4"
           style="z-index: 1030;">
        <button
            type="button"
            class="btn btn-primary rounded-circle d-flex align-items-center justify-content-center shadow-lg"
            style="width: 56px; height: 56px;">
          <i class="bi bi-plus-lg fs-4"></i>
        </button>
      </div>
      <div v-if="loading">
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
      <div v-else>
        <div class="card mb-2">
          <div class="card-body">
            <div class="d-flex">
              <div>
                <h1 class="pb-0">Your Trade Cards</h1>
                <p class="pt-0 mb-0 fs-5">{{ tradeCardList.items.length }} active trade cards</p>
              </div>
              <div class="ms-auto ">
                <button  class="btn rounded-4 btn-primary" @click="listAllCards">List All</button>
              </div>


            </div>
          </div>
        </div>
        <vue-draggable :delay="100" :delay-on-touch-only="true"
                       :force-fallback="true" draggable=".draggable" v-model="tradeCardList.items"
                       class="row g-1">
          <div class="col-12 force-hover  draggable col-md-6 col-lg-4" v-for="tradeCard in tradeCardList.items">
            <simple-trade-card :haveFlightInfo="false"
                               v-on:click="openTradeCard(tradeCard)"
                               :key="tradeCard.id" :trade-card="tradeCard">
              <template #extra-info>
                <div class="ps-2 mb-0" v-if="[TradeCardCollection.CARD_STATUS_ACTIVE,
                 TradeCardCollection.CARD_STATUS_REQUIRES_ACTION,
                  TradeCardCollection.CARD_STATUS_UNLISTED].includes(tradeCard.status)">
                  <span>Status: <span class="badge"
                                      :class="getStatusBadgeClass(tradeCard)">{{ tradeCard.status }}</span></span>
                </div>
              </template>
            </simple-trade-card>
          </div>

          <div v-on:click="$refs.pageTab.tabNumber = 2" v-if="tradeCardList.items.length === 0"
               class="col-12 force-hover col-md-6">
            <card-container>

              <template v-slot:card-body>
                <div style="height: 200px" class="text-center justify-content-center align-items-center  d-flex">
                  <div>
                    <p class="mb-0">Create a Trade Card</p>
                    <p class="mb-1"><i class="fs-2  bi bi-plus-circle"></i></p>

                  </div>
                </div>
              </template>
            </card-container>
          </div>
        </vue-draggable>
      </div>
    </template>
    <template #pageTwo>
      <button class="btn btn-primary rounded-pill mb-2" v-on:click="$refs.pageTab.tabNumber = 1">Back</button>

      <keep-alive>
        <trade-card
            @add-trade-card="addTradeCard($event)"
            :pokemon-list="pokemonList" :pokemon-list-api="pokemonListApi" :is-new=true></trade-card>
      </keep-alive>
    </template>
    <template #pageThree>
      <div v-if="tradeCardToEdit">
        <button class="btn btn-primary rounded-pill mb-2" v-on:click="$refs.pageTab.tabNumber = 1">Back</button>
        <trade-card @delete-item="handleDelete(tradeCardToEdit)"
                    @return-home="$refs.pageTab.tabNumber = 1; tradeCardToEdit = null;"
                    :pokemon-list="pokemonList" :existing-trade-card="tradeCardToEdit"
                    :pokemon-list-api="pokemonListApi" :is-new=false></trade-card>
      </div>
    </template>
  </page-tabs>
</template>

<style scoped>

</style>