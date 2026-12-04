<script>

import ToggleCard from "@/Components/TradePageComponents/ToggleCard.vue";
import TradeCard from "@/Components/TradePageComponents/TradeCard.vue";
import TradePage from "@/Components/TradePageComponents/TradePage.vue";
import PageTabs from "@/Components/TradePageComponents/PageTabs.vue";
import {OfferCollection} from "@/firebase/OfferCollection.js";
import PokemonTradeImage from "@/Components/TradePageComponents/PokemonTradeImage.vue";
import OfferCard from "@/Components/OfferPageComponents/OfferCard.vue";
import ConfirmActionModal from "@/Components/Universal/Modal/ConfirmActionModal.vue";
import ConfirmDeleteModal from "@/Components/Universal/Modal/ConfirmDeleteModal.vue";
import ConfirmSuccessModal from "@/Components/Universal/Modal/SuccessModal.vue";
import EmpyOfferListCard from "@/Components/SkeletonLoaders/EmptyListPlaceholders/EmpyOfferListCard.vue";
import {TradeCardCollection} from "@/firebase/TradeCardCollection.js";
import PageTabsSkeleton from "@/Components/SkeletonLoaders/PageTabsSkeleton.vue";
import OfferSkeleton from "@/Components/SkeletonLoaders/OfferSkeleton.vue";
import {SIGNED_IN_WITH_CONTACT_INFO, SIGNED_IN_WITHOUT_CONTACT_INFO} from "@/models/User.js";


export default {
  name: 'ViewOffersView',
  computed: {
    OfferCollection() {
      return OfferCollection
    }
  },
  components: {
    OfferSkeleton,
    PageTabsSkeleton,
    EmpyOfferListCard,
    ConfirmSuccessModal,
    ConfirmDeleteModal,
    ConfirmActionModal,
    OfferCard,
    PokemonTradeImage,
    PageTabs,

    TradeCard,
    ToggleCard,
    TradePage
  },
  inject: {
    authUser: {
      default: null,
    },
    fireGlobalToast: {
      default: null,
    },
    determineUserAccess: {
      default: null,
    }
  },

  data: function () {
    return {
      offer: null,
    }
  },
  props: {
    pokemonList: {type: Array, required: true},
    pokemonListApi: {type: Array, required: true},
    tradeCardList: {type: Array, required: true},
    offers: {type: Array, required: true},
    pageTab: {type: Number, required: false, default: null}
  },



  methods: {
    openDeclineModal(offer) {
      this.$refs.confirmDeclineModal.openModal(() => OfferCollection.setOfferDeclined(offer).then(() => {
        this.fireGlobalToast('Offer Declined', 'bi-check-circle', 'bg-success');
      }))
    },
    openCancelModal(offer) {
      this.$refs.confirmCancelModal.openModal(() => OfferCollection.setOfferCanceled(offer).then(() => {
            this.fireGlobalToast('Offer Canceled', 'bi-check-circle', 'bg-success');
          }))
    },
    openDeleteModal(offer) {
      this.$refs.confirmDeleteModal.openModal(() => OfferCollection.deleteOffer(offer).then(() => {
        this.fireGlobalToast('Offer Deleted from History', 'bi-check-circle', 'bg-success');
      }))

    },
    openSuccessModal(offer) {
      this.$refs.confirmSuccessModal.openModal(() => OfferCollection.setOfferCompleted(offer, this.authUser).then(() => {
        this.fireGlobalToast('Offer Marked Completed! Please update your original Trade Card to relist it', 'bi-check-circle', 'bg-success');

      }))
    },
    openAcceptModal(offer) {
      this.offer = offer
      this.$refs.confirmAcceptModal.openModal(() => this.acceptOffer(offer).then(() => {
        this.fireGlobalToast('Offer Accepted! ', 'bi-check-circle', 'bg-success');
      }))
    },
    //this is madness
    async acceptOffer(offer) {
      OfferCollection.setOfferAccepted(offer, this.authUser).then(() => {
        if(this.authUser?.uid === this.offer.cardCreator.uid) {
          this.fireGlobalToast('Offer Accepted!', 'bi-check-circle', 'bg-success');
        }
        console.log('TODO: Notify user that offer is accepted, and that' +
            'their tradecard now needs to be updated to be posted in the public search');

      })
    }
  },
  mounted() {
    if (this.pageTab) {
      this.$refs.pageTab.tabNumber = this.pageTab;
    }
  },
  watch: {
    offers: {
      handler: function () {
        console.log(this.offers[0] !== null)
        if(this.offers && this.authUser?.uid){
          for(const offer of this.offers){
            const msPerDay = 1000 * 60 * 60 * 24;
            console.log(offer.dateCreated.toMillis())
            console.log(Date.now())
            console.log(offer.lifetimeInMilliseconds / msPerDay)
            if (offer.status === OfferCollection.PENDING_STATUS && Date.now()  > offer.dateCreated.toMillis() +  offer.lifetimeInMilliseconds) {
              OfferCollection.setOfferExpired(offer).then(() => {
                console.log('Offer has expired and status updated to "Expired".');
              }).catch((error) => {
                console.error('Error updating offer status to "Expired":', error);
              });
            }
          }

        }
      }, deep: true,
    },
    authUser: {
      handler: function () {
        this.determineUserAccess(SIGNED_IN_WITH_CONTACT_INFO)
      }
    }, deep: true,
  }


}
</script>

<template>
  <div class="container">

    <confirm-delete-modal
        title="Cancel Offer"
        body-primary-text="Are you sure you want to cancel this offer?"
        body-secondary-text="You will not be able to uncancel this offer"
        confirm-text="Yes, Cancel Offer"
        cancelText="Nevermind"
        ref="confirmCancelModal">
    </confirm-delete-modal>
    <confirm-delete-modal
        title="Decline Offer"
        body-primary-text="Are you sure you want to decline this offer?"
        body-secondary-text="This Action cannot be undone"
        confirm-text="Yes, Decline Offer"
        cancelText="Nevermind"
        ref="confirmDeclineModal">
    </confirm-delete-modal>
    <confirm-delete-modal
        title="Delete from History"
        body-primary-text="Are you sure you want permenantly to delete this offer from your history?"
        body-secondary-text="This Action cannot be undone"
        confirm-text="Yes, Delete Offer"
        cancelText="Nevermind"
        ref="confirmDeleteModal">
    </confirm-delete-modal>
    <confirm-success-modal
        title="Mark Offer Completed"
        body-primary-text="Are you sure you want to mark this offer as completed?"
        body-secondary-text="Status Will remain pending until the other party marks it as completed as well"
        confirm-text="Yes, Mark Completed"
        cancelText="Nevermind"
        ref="confirmSuccessModal"
    ></confirm-success-modal>
    <confirm-success-modal @accept-offer="console.log(offer)"
        :title="offer ? 'Accept ' + offer.offerCreator.displayName + `'s offer`: `Confirm Offer Details`"
        confirm-text="Accept Offer"
        cancelText="Go Back"
        ref="confirmAcceptModal"
    >
      <template #default>

        <div >
          <h5>You'll Receive {{ offer?.offerCreator?.displayName }}'s:</h5>
          <div class="mb-1">
            <h4 v-for="option in offer?.wantOptions" :class="{
                ['bg-'+option?.tagClass]: option?.tagClass !== 'd-none',
                'd-none': option?.tagClass === 'd-none',}" class="col-auto badge me-1 mb-1 ">
              {{ option?.selected }}
            </h4>
          </div>
          <div class="row pb-1">
            <pokemon-trade-image :no-preset-size="true" :pokemon-instance="pokemon"
                                 v-for="pokemon in offer?.cardCreatorReceives"
                                 class="col-4"></pokemon-trade-image>
          </div>
          <h5 class="mb-0">You'll Give: </h5>
          <div class="mb-1">
            <h4 v-for="option in offer?.haveOptions" :class="{
                ['bg-'+option?.tagClass]: option?.tagClass !== 'd-none',
                'd-none': option?.tagClass === 'd-none',}" class="col-auto badge me-1 mb-1 ">
              {{ option?.selected }}
            </h4>
          </div>
          <div class="row">
            <pokemon-trade-image :no-preset-size="true" :pokemon-instance="pokemon"
                                 v-for="pokemon in offer?.offerCreatorReceives"
                                 class="col-4"></pokemon-trade-image>
          </div>

        </div>
      </template>
    </confirm-success-modal>
    <div class="row justify-content-center">
      <div class="col-12 col-lg-8 mt-3">

        <div v-if="offers[0] === null">
         <page-tabs-skeleton tabCount="3"></page-tabs-skeleton>
          <div class="row g-2">

            <div class="col-12 col-md-6 pt-2">
              <offer-skeleton></offer-skeleton>
            </div>
            <div class="col-12 col-md-6 pt-2">
              <offer-skeleton></offer-skeleton>
            </div>

          </div>
        </div>
        <div v-else-if="offers[0] === false || offers[0] === null && authUser?.uid === false">
         not logged in

        </div>
        <page-tabs v-else :tab-array="['Received Offers', 'Outgoing Offers', 'Offer History']" ref="pageTab">
          <template #pageOne>

            <div class="row g-1">
            <offer-card v-for="offer in offers" class="col-12 col-md-6 pt-2" v-show="offer.cardCreator.uid === authUser.uid &&
            (offer.status === OfferCollection.PENDING_STATUS ||
             offer.status === OfferCollection.ACCEPTED_STATUS ||
             offer.status === OfferCollection.PENDING_BOTH_CONFIRMATIONS_STATUS) ||
             offer.status === OfferCollection.PENDING_CARD_CREATOR_CONFIRMATION_STATUS ||
             offer.status === OfferCollection.PENDING_OFFER_CREATOR_CONFIRMATION_STATUS" :offer="offer">
              <div v-if="offer.status === 'Pending'" class="d-flex pt-2">
                <button v-on:click="openDeclineModal(offer)" class="col-6 btn btn-outline-danger">
                  Decline
                </button>
                <button v-on:click="openAcceptModal(offer)" class="col-6  btn btn-success ms-1">Accept
                  Offer
                </button>
              </div>
              <div v-if="offer.status === OfferCollection.ACCEPTED_STATUS ||
              offer.status === OfferCollection.PENDING_BOTH_CONFIRMATIONS_STATUS ||
              offer.status === OfferCollection.PENDING_CARD_CREATOR_CONFIRMATION_STATUS ||
              offer.status === OfferCollection.PENDING_OFFER_CREATOR_CONFIRMATION_STATUS" class="d-flex pt-2">
                <button v-on:click="openCancelModal(offer)" class="btn btn-outline-danger">
                  Cancel Offer
                </button>
                <button v-if="offer.status === OfferCollection.ACCEPTED_STATUS" v-on:click="openSuccessModal(offer)" class="btn btn-success ms-1">
                  Mark Completed
                </button>
              </div>
            </offer-card>
              <empy-offer-list-card v-if="!offers.some(offer => offer.cardCreator.uid === authUser.uid &&
               (offer.status === OfferCollection.PENDING_STATUS ||
                offer.status === OfferCollection.ACCEPTED_STATUS ||
                offer.status === OfferCollection.PENDING_BOTH_CONFIRMATIONS_STATUS ||
                 offer.status === OfferCollection.PENDING_CARD_CREATOR_CONFIRMATION_STATUS ||
                  offer.status === OfferCollection.PENDING_OFFER_CREATOR_CONFIRMATION_STATUS))" class="col-12 " message="You have no received offers"
                                    call-to-action="Post a trade card to receive offers"
                                    call-to-action-link="/trade-cards"

              ></empy-offer-list-card>
            </div>
          </template>
          <template #pageTwo>

            <div class="row g-1">
              <offer-card v-for="offer in offers" class="col-12 col-md-6 pt-2" v-show="offer.offerCreator.uid === authUser.uid
              && (offer.status === OfferCollection.PENDING_STATUS ||
              offer.status === OfferCollection.ACCEPTED_STATUS ||
              offer.status === OfferCollection.PENDING_BOTH_CONFIRMATIONS_STATUS ||
              offer.status === OfferCollection.PENDING_CARD_CREATOR_CONFIRMATION_STATUS ||
              offer.status === OfferCollection.PENDING_OFFER_CREATOR_CONFIRMATION_STATUS
              )" :offer="offer">
                <div v-if="offer.status === 'Pending'" class="d-flex pt-2">
                  <button v-on:click="openCancelModal(offer)" class="btn btn-outline-danger">
                    Cancel Offer
                  </button>
                </div>
                <div v-if="offer.status === OfferCollection.ACCEPTED_STATUS ||
              offer.status === OfferCollection.PENDING_BOTH_CONFIRMATIONS_STATUS ||
              offer.status === OfferCollection.PENDING_CARD_CREATOR_CONFIRMATION_STATUS ||
              offer.status === OfferCollection.PENDING_OFFER_CREATOR_CONFIRMATION_STATUS" class="d-flex pt-2">
                  <button v-on:click="openCancelModal(offer)" class="btn btn-outline-danger">
                    Cancel Offer
                  </button>
                  <button v-if="offer.status !== OfferCollection.PENDING_CARD_CREATOR_CONFIRMATION_STATUS" v-on:click="openSuccessModal(offer)" class="btn btn-success ms-1">
                    Mark Completed
                  </button>
                </div>
              </offer-card>
              <empy-offer-list-card v-if="!offers.some(offer => offer.offerCreator.uid === authUser.uid &&
               (offer.status === OfferCollection.PENDING_STATUS ||
                offer.status === OfferCollection.ACCEPTED_STATUS ||
                offer.status === OfferCollection.PENDING_BOTH_CONFIRMATIONS_STATUS ||
                 offer.status === OfferCollection.PENDING_CARD_CREATOR_CONFIRMATION_STATUS ||
                  offer.status === OfferCollection.PENDING_OFFER_CREATOR_CONFIRMATION_STATUS))" class="col-12 " message="You have no outgoing offers"
                                    call-to-action="Search player trade cards and create an offer"></empy-offer-list-card>

            </div>
          </template>
          <template #pageThree>

            <div class="row g-1">
              <offer-card :offer="offer" v-for="offer in offers" class="col-12 col-md-6 pt-2"
                          v-show="offer.status === OfferCollection.DECLINED_STATUS ||
                          offer.status === OfferCollection.COMPLETED_STATUS ||
                          offer.status === OfferCollection.CANCELED_STATUS ||
                          offer.status === OfferCollection.EXPIRED_STATUS">
                <div class="d-flex pt-2">
                  <button v-on:click="openDeleteModal(offer)" class=" col-12 btn btn-outline-danger">
                    Delete From History
                  </button>
                </div>
              </offer-card>
              <empy-offer-list-card v-if="!offers.some(offerSome =>
                (offerSome.status === OfferCollection.DECLINED_STATUS ||
                 offerSome.status === OfferCollection.COMPLETED_STATUS ||
                 offerSome.status === OfferCollection.CANCELED_STATUS ||
                 offerSome.status === OfferCollection.EXPIRED_STATUS))" class="col-12 " message="Your offer history is empty"
                                    call-to-action="Search player trade cards and create an offer"
                                    call-to-action-link="/search-trades"

              ></empy-offer-list-card>

            </div>
          </template>

        </page-tabs>
      </div>
    </div>
  </div>
</template>

<style scoped>

</style>