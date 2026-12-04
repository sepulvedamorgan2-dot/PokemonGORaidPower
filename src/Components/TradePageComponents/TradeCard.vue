<script>
import {VueDraggable} from 'vue-draggable-plus'
import AddPokemonOffCanvas from "@/Components/Universal/OffCanvasSearch/AddPokemonOffCanvas.vue";
import CardContainer from "@/Components/Universal/CardContainer.vue";
import PokemonTagsOffCanvas from "@/Components/Universal/OffCanvasSequences/PokemonTagsOffCanvas.vue";
import CollapseArea from "@/Components/TradePageComponents/CollapseArea.vue";
import ImageWithDetails from "@/Components/Universal/ImageWithDetails.vue";
import AlertWithClose from "@/Components/Universal/AlertWithClose.vue";
import SelectList from "@/Components/TradePageComponents/SelectList.vue";
import {defaultHaveOptions, defaultWantOptions, TradeCard} from "@/models/TradeCard.js";
import {PokemonList} from "@/models/PokemonList.js";
import AddPokemonTradeOffCanvas from "@/Components/Universal/OffCanvasSearch/AddPokemonTradeOffCanvas.vue";
import wantListCard from "@/Components/Universal/OffCanvasHorizontalCards/WantListCard.vue";
import haveListCard from "@/Components/Universal/OffCanvasHorizontalCards/HaveListCard.vue";
import DualSearchAndDisplay from "@/Components/Universal/OffCanvasSearch/DualSearchAndDisplay.vue";
import SearchAndDisplayView from "@/Components/Universal/OffCanvasSearch/SearchAndDisplayView.vue";
import PokemonTradeImage from "@/Components/TradePageComponents/PokemonTradeImage.vue";

import ToggleButton from "@/Components/TradePageComponents/ToggleButton.vue";
import {FLY_TOGGLE_IMAGE_ARRAY} from "@/models/ImageToggleArrays.js";
import {serverTimestamp} from "firebase/firestore";
import {TradeCardCollection} from "@/firebase/TradeCardCollection.js";
import ConfirmDeleteModal from "@/Components/Universal/Modal/ConfirmDeleteModal.vue";
import ConfirmActionModal from "@/Components/Universal/Modal/ConfirmActionModal.vue";
import {UserCollection} from "@/firebase/UserCollection.js";
import {SIGNED_IN_WITH_CONTACT_INFO} from "@/models/User.js";


export default {
  name: 'TradeCard',
  computed: {
    UserCollection() {
      return UserCollection
    },
    TradeCardCollection() {
      return TradeCardCollection
    },
    SearchAndDisplayView() {
      return SearchAndDisplayView
    },
    DualSearchAndDisplay() {
      return DualSearchAndDisplay
    },
    haveListCard() {
      return haveListCard
    },
    wantListCard() {
      return wantListCard
    }
  },
  components: {
    ConfirmActionModal,
    ConfirmDeleteModal,
    FlyToggle: ToggleButton,
    PokemonTradeImage,
    AddPokemonTradeOffCanvas,
    VueDraggable,
    AddPokemonOffCanvas,
    CardContainer,
    PokemonTagsOffCanvas,
    CollapseArea,
    ImageWithDetails,
    AlertWithClose,
    SelectList,
  },
  data: function () {
    return {

      pokemonListFiltered: [],
      mode: 0,
      tradeCard: null,
      validation: false,
      warning: false,
    }
  },
  props: {
    pokemonList: {Type: Array, required: true},
    pokemonListApi: {Type: Array, required: true},
    existingTradeCard: {type: TradeCard},
    isNew: {type: Boolean, default: false},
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
  },
  watch: {
    tradeCard: {
      handler: function (newVal) {
        this.tradeCard.updateOptionClasses();
      }, deep: true
    }, warning: {

      handler: function () {
        if (!this.warning) {
          this.returnNewPokemon()
        }
      }
    }
  }
  ,

  methods: {
    SIGNED_IN_WITH_CONTACT_INFO() {
      return SIGNED_IN_WITH_CONTACT_INFO
    },
    FLY_TOGGLE_IMAGE_ARRAY() {
      return FLY_TOGGLE_IMAGE_ARRAY
    },
    defaultHaveOptions() {
      return defaultHaveOptions
    },
    defaultWantOptions() {
      return defaultWantOptions
    },
    confirmPushToTop() {
      console.log('confirmPushToTop called');
      TradeCardCollection.pushTradeCardToTop(this.tradeCard).then((result) => {
        if (result === false) {
          this.fireGlobalToast('Already pushed to top today', 'bi-exclamation-triangle', 'bg-danger')
        } else {
          this.fireGlobalToast('Trade card pushed to top of global trade searches', 'bi-info-circle', 'bg-toast')
        }

      })
    },
    manageHaveRemove(pokemon) {
      if (this.pokemonList.items.some(p => p.id === pokemon.id) && this.warning === true) {

        this.warning = false;
      }
      this.tradeCard.removeFromHaveList(pokemon)
      this.returnNewPokemon()

    }
    ,
    addHaveList(pokemon) {

      if (pokemon[1]) {
        this.tradeCard.removeFromHaveList(pokemon[0])
      } else {
        this.tradeCard.addHaveList(pokemon[0]);
      }

      this.returnNewPokemon();

    }
    ,
    addWantedList(pokemon) {

      if (pokemon[1]) {
        this.tradeCard.removeFromWantedList(pokemon[0])
      } else {
        this.validation = false;
        this.tradeCard.addWantedList(pokemon[0]);
      }

      this.returnNewPokemon();
    }
    ,
    validate() {
      if (!(this.tradeCard.wantList.items.length > 0 && this.tradeCard.haveList.items.length > 0)) {
        this.validation = true
        return false;
      }
      this.validation = false
      return true;
    },
    saveTradeCard(publishStatus) {
      if (!this.validate()) {
        this.validation = true
        return false;
      }
      if (publishStatus) {
        this.tradeCard.status = publishStatus;
      }
      this.tradeCard.owner = this.authUser.toFireStore()
      this.existingTradeCard.saveCardChanges(this.tradeCard.getUnreffedClone(), this.existingTradeCard.getUnreffedClone());
      this.mode = 0;
    },
    returnNewPokemon() {
      this.pokemonListFiltered = Object.assign(new PokemonList(), this.pokemonList, {
        items: [...this.pokemonList.items]
      });
      for (let pokemonInstance of this.tradeCard.haveList.items) {
        this.pokemonListFiltered.removeClientSide(pokemonInstance.id);
      }
      if (this.pokemonListFiltered.items.length === 0) {
        this.warning = true;
        this.pokemonListFiltered = {items: [...this.pokemonListApi]}
      }
    }
    ,
    manageAdd(cardToAdd, status) {
      if (cardToAdd.wantList.items.length < 1) {
        this.validation = true
        return false;
      }
      if (cardToAdd.title === '') {
        cardToAdd.title = this.authUser.displayName + "'s Trade"
      }
      cardToAdd.owner = this.authUser.toFireStore()
      cardToAdd.ownerUid = this.authUser.uid
      cardToAdd.lastEdited = serverTimestamp()
      cardToAdd.status = status
      cardToAdd.assignFeaturedPokemon()
      console.log(cardToAdd)
      this.$emit('addTradeCard', cardToAdd);
      this.tradeCard = new TradeCard();
    },
    async listTradeCard(status) {
      TradeCardCollection.setTradeCardStatus(this.tradeCard, status).then(() => {
        if (status === TradeCardCollection.CARD_STATUS_ACTIVE) {
          this.fireGlobalToast('Trade card listed', 'bi-info-circle', 'bg-toast')
        } else if (status === TradeCardCollection.CARD_STATUS_UNLISTED) {
          this.fireGlobalToast('Trade card unlisted', 'bi-info-circle', 'bg-toast')
        }
        this.tradeCard.status = status;
      })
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

    }
  }
  ,
  mounted() {

  }
  ,
  created() {
    if (this.isNew) {
      this.mode = 1
    } else {
      this.mode = 0
    }
    console.log(this.existingTradeCard)
    this.tradeCard = this.existingTradeCard ? this.existingTradeCard.getUnreffedClone() : new TradeCard();
    this.returnNewPokemon()
  }


}

</script>

<template>
  <div v-if="tradeCard">
    <div>
      <alert-with-close v-if="mode === 1" :dismissible=false @handle-click=""
                        message="Double Click to remove a pokemon"
                        color-class="typedragon">

      </alert-with-close>
      <alert-with-close v-if="mode === 0 && tradeCard?.status === TradeCardCollection.CARD_STATUS_REQUIRES_ACTION"
                        :dismissible=false @handle-click=""
                        message="Trade Completed with this Card, confirm card items are up to date and relist"
                        color-class="typefire">

      </alert-with-close>
    </div>
    <CardContainer class="" :custom-title="true">
      <template v-slot:card-actions>
        <div class="d-flex  py-0  mb-1">

          <i v-show="mode === 0" v-on:click="mode = 1; returnNewPokemon()"
             class="bi bi-pencil-fill fs-3 p-2 force-hover mt-1"></i>
          <!--            <i v-show="mode === 1" v-on:click="mode = 0" class="bi bi-eye me-3 fs-5 mt-1"></i>-->
          <div v-if="mode === 1 && pokemonListApi"
          >
          </div>
          <div v-if="mode === 1 && !isNew">
            <!--            <confirm-delete-modal @delete-item="$emit('deleteItem', tradeCard)" :item="{name: tradeCard.title}"><i-->
            <!--                class="bi bi-trash-fill  p-2 force-hover fs-3 mt-3"></i></confirm-delete-modal>-->
          </div>

        </div>

      </template>
      <template v-slot:card-header-manuel>
        <div class="d-flex pt-1 ps-1 ps-sm-0">
          <fly-toggle style="max-width: 70px" :is-enabled="mode === 1" @emit-value="tradeCard.flyingOrRemote = $event"
                      :image-array="FLY_TOGGLE_IMAGE_ARRAY()" :property="tradeCard.flyingOrRemote"></fly-toggle>
          <div>
            <h4 v-if="mode===0" class="fs-2 fw-bold pt-0 mb-0 text-capitalize text-start pb-0">
              {{ tradeCard.title }}</h4>
            <div class="ps-0 mb-0" v-if="[TradeCardCollection.CARD_STATUS_ACTIVE,
                 TradeCardCollection.CARD_STATUS_REQUIRES_ACTION,
                  TradeCardCollection.CARD_STATUS_UNLISTED].includes(tradeCard.status) && mode === 0">
              <span><span class="badge" :class="getStatusBadgeClass(tradeCard)">{{ tradeCard.status }}</span></span>
            </div>
          </div>

          <label v-if="mode===1" class="form-label">
            Trade Card Title
            <input type="text" v-if="mode===1" style="border-width: 2px !important;"
                   class="fs-5 form-control border-primary bg-light-subtle border-0 border-bottom rounded-0"
                   v-model="tradeCard.title">
          </label>
        </div>
      </template>
      <template v-slot:card-body>
        <div class="ps-1">
          <div class="row ">
            <div class="col-10 ps-3 ">
              <div class="ms-0 ms-sm-1">
                <!--              <h4 class="fs-3 fw-bold pt-1 mb-0 text-capitalize text-start pb-0">-->
                <!--                {{tradeCard?.owner?.displayName ? tradeCard?.owner?.displayName + " Receives" : "Trade Creator Receives" }}</h4>-->
                <h4 class="fs-3 fw-bold pt-1 mb-0 text-capitalize text-start pb-0">
                  {{
                    tradeCard?.owner?.displayName ? tradeCard?.owner?.displayName + " Receives" : "Trade Creator Receives"
                  }}</h4>

              </div>
            </div>


          </div>
          <div class="ms-1" v-if="mode === 0">
            <h4 v-for="option in tradeCard.wantOptions" :class="{
                ['bg-'+option.tagClass]: option.tagClass !== 'd-none',
                'd-none': option.tagClass === 'd-none',}" class="col-auto badge me-1 mb-1 ">
              {{ option.selected }}
            </h4>
          </div>


          <div class="row ps-0 pt-0 pb-0" v-if="mode === 1">
            <collapse-area teleport-id="want">
              <select-list :options="defaultWantOptions()" :selected-options=" tradeCard.wantOptions">
              </select-list>
            </collapse-area>
          </div>
          <div class="pb-0" id="want">
          </div>
          <p v-if="validation" class="text-danger ms-1 pt-0">Must have one pokémon wanted</p>
          <vue-draggable :disabled="mode !== 1" :delay="100" :delay-on-touch-only="true"
                         :force-fallback="true" draggable=".draggable" v-model="tradeCard.wantList.items"
                         class="row pb-1 row-cols-md-1 mt-0 pt-0 row-cols-4 g-1 p-sm-1 ">

            <div v-if="mode ===1" class=" col col-md-2">
              <div
                  class="d-flex horz-card-img img-fluid w-100 text-center align-items-center   justify-content-center border rounded-4 ">


                <add-pokemon-trade-off-canvas
                    @add-pokemon="addWantedList"
                    :card-style="wantListCard"
                    :pokemon-list-to-search="pokemonListApi"
                    :list-to-highlight="tradeCard.wantList.items"
                    :card-container-style="SearchAndDisplayView"
                    :seccondary-pokemon-list-to-search="pokemonListApi"
                ></add-pokemon-trade-off-canvas>

              </div>
              <div class="pb-1">
              </div>

            </div>
            <pokemon-trade-image class="col col-md-2 draggable" :edit-mode="mode === 1"
                                 :pokemon-instance="pokemonInstance"
                                 v-for="pokemonInstance in tradeCard.wantList.items"
                                 :key="pokemonInstance.pokemon.image"
                                 @dblclick="mode === 1 ? tradeCard.removeFromWantedList(pokemonInstance) : null"></pokemon-trade-image>


          </vue-draggable>
          <div v-if="mode === 1" class="ms-1 py-2">
            <div class="form-check">
              <input v-model="tradeCard.allowCustomOffers" class="form-check-input" type="checkbox" value=""
                     id="allowCustomOffers">
              <label class="form-check-label" for="allowCustomOffers">
                Allow Custom Pokemon to be offered
              </label>
            </div>
          </div>


          <div class="row  border-top ">
            <div class="col-10   ">
              <div class="ms-0 ms-sm-1">
                <h4 class="fs-3 fw-bold pt-2 mb-0 text-capitalize text-start pb-0">
                  {{
                    tradeCard?.owner?.displayName ? tradeCard?.owner?.displayName + " Gives" : "Trade Creator Gives"
                  }}</h4>
              </div>
            </div>
          </div>
          <div class="ms-1" v-if="mode === 0">
            <h4 v-for="option in tradeCard.haveOptions" :class="{
                ['bg-'+option.tagClass]: option.tagClass !== 'd-none',
                'd-none': option.tagClass === 'd-none',}" class="col-auto badge me-1 mb-1 ">
              {{ option.selected }}
            </h4>
          </div>
          <div class="row ps-0 pt-0 pb-0" v-if="mode === 1">
            <collapse-area teleport-id="have">
              <select-list :options="defaultHaveOptions()" :selected-options="tradeCard.haveOptions">
              </select-list>
            </collapse-area>
          </div>
          <div class="pb-0" id="have">
          </div>
          <p v-if="validation" class="text-danger ms-1 pt-0">Must have one offered pokémon </p>
          <vue-draggable :disabled="mode !== 1" :delay="100" :delay-on-touch-only="true"
                         :force-fallback="true" draggable=".draggable" v-model="tradeCard.haveList.items"
                         class="row pb-1 row-cols-md-1 mt-0 pt-0 row-cols-4 g-1 p-sm-1 ">

            <div v-if="mode ===1" class=" col col-md-2">
              <div
                  class="d-flex horz-card-img img-fluid w-100 text-center align-items-center   justify-content-center border rounded-4 ">
                <add-pokemon-trade-off-canvas
                    @add-pokemon="addHaveList"
                    :card-style="haveListCard"
                    :pokemon-list-to-search="pokemonList.items"
                    :list-to-highlight="tradeCard.haveList.items"
                    :card-container-style="DualSearchAndDisplay"
                    :secondary-pokemon-list-to-search="pokemonListApi"
                ></add-pokemon-trade-off-canvas>

              </div>
              <div class="pb-1">
              </div>

            </div>
            <pokemon-trade-image class="col col-md-2 draggable" :pokemon-instance="pokemonInstance"
                                 v-for="pokemonInstance in tradeCard.haveList.items"
                                 :key="pokemonInstance.pokemon.image"
                                 :edit-mode="mode === 1"
                                 @dblclick="mode === 1 ? manageHaveRemove(pokemonInstance) : null"></pokemon-trade-image>

          </vue-draggable>
          <div>
            <div class="container-fluid px-0 pt-1" v-if="mode === 1">
              <div class="row flex-row-reverse g-1">
                <div v-if="isNew" class="col-12 col-md-6">
                  <button type="button" class="btn btn-primary w-100 list-button"
                          @click="determineUserAccess(SIGNED_IN_WITH_CONTACT_INFO()) ? manageAdd(tradeCard, TradeCardCollection.CARD_STATUS_ACTIVE) : null">
                    Save
                    and List Trade Card
                  </button>
                </div>
                <div v-if="isNew" class="col-12 col-md-6">
                  <button type="button" class="btn btn-outline-primary  w-100 delete-rounded"
                          @click="manageAdd(tradeCard, TradeCardCollection.CARD_STATUS_UNLISTED)">
                    Save as Unlisted Trade Card
                  </button>
                </div>
                <div v-if="!isNew && mode === 1" class="col-12 col-md-6">
                  <button type="button"
                          class="btn btn-primary w-100 list-button"
                          @click="determineUserAccess(SIGNED_IN_WITH_CONTACT_INFO()) ? saveTradeCard(TradeCardCollection.CARD_STATUS_ACTIVE) : null">Save
                    Changes and List Trade Card
                  </button>
                </div>
                <div v-if="!isNew && mode === 1" class="col-12 col-md-6">
                  <button type="button"
                          class="btn btn-outline-primary w-100 delete-rounded"
                          @click="saveTradeCard()">Save
                    Changes
                  </button>
                </div>
              </div>
            </div>
            <div class="container-fluid px-0 pt-1" v-if="mode === 0">
              <div class="row flex-row-reverse g-1">
                <div class="col-12 col-md-6"
                     v-if="tradeCard.status === TradeCardCollection.CARD_STATUS_UNLISTED ">
                  <button
                      v-on:click="determineUserAccess(SIGNED_IN_WITH_CONTACT_INFO()) ? listTradeCard(TradeCardCollection.CARD_STATUS_ACTIVE) : null"
                      type="button"
                      class="btn btn-primary  w-100 list-button">
                    List Trade Card
                  </button>
                </div>
                <div class="col-12 col-md-6" v-if="tradeCard.status === TradeCardCollection.CARD_STATUS_REQUIRES_ACTION">
                  <button
                      v-on:click="determineUserAccess(SIGNED_IN_WITH_CONTACT_INFO()) ? listTradeCard(TradeCardCollection.CARD_STATUS_ACTIVE) : null"
                      type="button"
                      class="btn btn-primary  w-100 list-button">
                    Confirm and Re-List
                  </button>
                </div>
                <!--              TODO-->
                <div class="col-6 col-md-4" v-if="tradeCard.status=== TradeCardCollection.CARD_STATUS_ACTIVE">
                  <button v-on:click="determineUserAccess(SIGNED_IN_WITH_CONTACT_INFO()) ? $refs.confirmActionModal.openModal(() => this.confirmPushToTop()) : null" type="button"
                          class="btn btn-primary w-100 push-button">
                    Push to top
                  </button>
                </div>

                <div class="col-6 col-md-4" v-if="tradeCard.status=== TradeCardCollection.CARD_STATUS_ACTIVE">
                  <button
                      v-on:click="listTradeCard(TradeCardCollection.CARD_STATUS_UNLISTED); this.fireGlobalToast('Trade card unlisted', 'bi-info-circle', 'bg-toast')"
                      type="button"
                      class="btn btn-secondary w-100 unlist-button">
                    Unlist Trade Card
                  </button>
                </div>

                <div class="col-12 "
                     :class="tradeCard.status !== TradeCardCollection.CARD_STATUS_ACTIVE ? 'col-md-6' : 'col-md-4'">
                  <button v-on:click="$refs.confirmDeleteModal.openModal(() => $emit('deleteItem', tradeCard))"
                          type="button"
                          class="btn btn-outline-danger w-100 delete-rounded">
                    Delete
                    Trade Card
                  </button>
                </div>

              </div>
            </div>
          </div>
        </div>
      </template>
    </CardContainer>
    <confirm-delete-modal ref="confirmDeleteModal"
                          title="Delete Trade Card"
                          body-primary-text="Are you sure you want to delete this trade card?"
                          body-secondary-text="This action cannot be undone."
                          confirm-text="Yes, Delete"
                          cancelText="Nevermind"

    >

    </confirm-delete-modal>
    <confirm-action-modal ref="confirmActionModal"
                          title="Refresh Trade Card"
                          body-primary-text="Are you sure you want to push this trade card to the top of global the list?"
                          body-secondary-text="You may only push this trade card once every 24 hours."
                          confirm-text="Yes, Push"
                          cancelText="Nevermind"

    >

    </confirm-action-modal>
  </div>

</template>

<style lang="scss" scoped>
@import "bootstrap/scss/functions";
@import "bootstrap/scss/variables";
@import "bootstrap/scss/mixins/border-radius";

.list-button {
  border-radius: $border-radius-sm $border-radius-sm $border-radius-xl $border-radius-sm !important;
}

.unlist-button {
  border-radius: $border-radius-sm $border-radius-sm $border-radius-sm $border-radius-sm !important;
}

.push-button {
  border-radius: $border-radius-sm $border-radius-sm $border-radius-xl $border-radius-sm !important;
}

.delete-rounded {
  border-radius: $border-radius-sm $border-radius-sm $border-radius-sm $border-radius-xl !important;
}

@media (max-width: map-get($grid-breakpoints, md)) {
  .list-button {
    border-radius: $border-radius-sm $border-radius-sm $border-radius-sm $border-radius-sm !important;
  }

  .push-button {
    border-radius: $border-radius-sm $border-radius-sm $border-radius-sm $border-radius-sm !important;
  }
  .delete-rounded {
    border-radius: $border-radius-sm $border-radius-sm $border-radius-xl $border-radius-xl !important;
  }
}


.horz-card-img {
  width: 80px;
  aspect-ratio: 1;;


  @media (max-width: 767px) {
    width: 70px;

  }
}
</style>