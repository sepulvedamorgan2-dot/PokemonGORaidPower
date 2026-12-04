<script>
import AddPokemonTradeOffCanvas from "@/Components/Universal/OffCanvasSearch/AddPokemonTradeOffCanvas.vue";
import ToggleButton from "@/Components/TradePageComponents/ToggleButton.vue";
import haveListCard from "@/Components/Universal/OffCanvasHorizontalCards/HaveListCard.vue";
import DualSearchAndDisplayView from "@/Components/Universal/OffCanvasSearch/DualSearchAndDisplay.vue";
import SearchAndDisplayView from "@/Components/Universal/OffCanvasSearch/SearchAndDisplayView.vue";
import HorizontalCardContainerTrade from "@/Components/Universal/OffCanvasSearch/HorizontalCardContainerTrade.vue";
import wantListCard from "@/Components/Universal/OffCanvasHorizontalCards/WantListCard.vue";
import TradeCard from "@/Components/TradePageComponents/TradeCard.vue";
import ToggleCard from "@/Components/TradePageComponents/ToggleCard.vue";
import TradePage from "@/Components/TradePageComponents/TradePage.vue";
import {
  FLY_TOGGLE_IMAGE_ARRAY,
  FLY_TOGGLE_IMAGE_DEFAULT, MIRROR_TOGGLE_IMAGE_ARRAY,
  MIRROR_TOGGLE_IMAGE_DEFAULT, TRINKET_TOGGLE_IMAGE_ARRAY,
  TRINKET_TOGGLE_IMAGE_DEFAULT
} from "@/models/ImageToggleArrays.js";
import imageOnlyCard from "@/Components/Universal/OffCanvasHorizontalCards/WantListCard.vue";
import ImageWithDetails from "@/Components/Universal/ImageWithDetails.vue";

export default {
  name: "FindTradeForm",
  computed: {
    imageOnlyCard() {
      return imageOnlyCard
    },
    haveListCard() {
      return haveListCard
    },
    DualSearchAndDisplayView() {
      return DualSearchAndDisplayView
    },
    SearchAndDisplayView() {
      return SearchAndDisplayView
    },
    HorizontalCardContainerTrade() {
      return HorizontalCardContainerTrade
    },
    wantListCard() {
      return wantListCard
    }
  },
  components: {
    ImageWithDetails,
    ToggleButton,
    AddPokemonTradeOffCanvas,

    TradeCard,
    ToggleCard,
    TradePage
  },

  data: function () {

    return {
      wantedSearchList: [],
      haveSearchList: [],
      toggleFilters: {
        canFly: Object.assign({}, FLY_TOGGLE_IMAGE_DEFAULT),
        isMirror: Object.assign({}, MIRROR_TOGGLE_IMAGE_DEFAULT),
        useTrinket: Object.assign({}, TRINKET_TOGGLE_IMAGE_DEFAULT)
      },
      defaultSearchParam: {
        wantedSearchList: [],
        haveSearchList: [],
        toggleFilters: {
          canFly: Object.assign({}, FLY_TOGGLE_IMAGE_DEFAULT),
          isMirror: Object.assign({}, MIRROR_TOGGLE_IMAGE_DEFAULT),
          useTrinket: Object.assign({}, TRINKET_TOGGLE_IMAGE_DEFAULT)
        },
      }


    }
  },
  props: {
    pokemonList: {type: Array, required: true},
    pokemonListApi: {type: Array, required: true},
  },

  methods: {
    TRINKET_TOGGLE_IMAGE_ARRAY() {
      return TRINKET_TOGGLE_IMAGE_ARRAY
    },
    MIRROR_TOGGLE_IMAGE_ARRAY() {
      return MIRROR_TOGGLE_IMAGE_ARRAY
    },
    FLY_TOGGLE_IMAGE_ARRAY() {
      return FLY_TOGGLE_IMAGE_ARRAY
    },
    clearSearch() {
      this.wantedList = [];
      this.haveList = [];
      this.filters = {
        canFly: structuredClone(FLY_TOGGLE_IMAGE_DEFAULT),
        isMirror: structuredClone(MIRROR_TOGGLE_IMAGE_DEFAULT),
        useTrinket: structuredClone(TRINKET_TOGGLE_IMAGE_DEFAULT),
      };

      this.wantedSearchList = []
      this.haveSearchList = []
      this.toggleFilters = {
        canFly: Object.assign({}, FLY_TOGGLE_IMAGE_DEFAULT),
        isMirror: Object.assign({}, MIRROR_TOGGLE_IMAGE_DEFAULT),
        useTrinket: Object.assign({}, TRINKET_TOGGLE_IMAGE_DEFAULT)

      }

    },
    manageListClick(pokemonInstanceBoolean, list) {

      if (!pokemonInstanceBoolean[1]) {
        if (list.length > 8) {
          alert('You may only search for 9 Pokemon at a time')
          return;
        }
        list.push(pokemonInstanceBoolean[0])
      } else {
        const index = list.findIndex(pokemon => pokemon.pokemon.image === pokemonInstanceBoolean[0].pokemon.image);
        if (index !== -1) {
          list.splice(index, 1);
        }
      }
    },
    findTrade() {
      const searchParams = {
        wantedList: this.wantedSearchList.map(pokemon => pokemon.pokemon.image.toLowerCase()),
        haveList: this.haveSearchList.map(pokemon => pokemon.pokemon.image.toLowerCase()),
        filters: this.toggleFilters
      }

      this.$emit('search', searchParams);
    }
  },

}
</script>

<template>
  <div class="row justify-content-center">
    <div class="col-12 col-sm-9 col-md-7  col-lg-5 col-xl-5 mt-3">
      <div class="card ">
        <div class="card-body ">
          <h1>Search Trades</h1>
          <div class="row g-2 g-md-3">
            <div class="col-6 ">
              <label class="w-100">
                Pokemon To Receive
                <add-pokemon-trade-off-canvas :card-container-style="SearchAndDisplayView" :card-style="wantListCard"
                                              @add-pokemon="manageListClick($event, wantedSearchList)"
                                              :list-to-highlight="wantedSearchList"
                                              :pokemon-list-to-search="pokemonListApi">
                  <template #actionButton>
                    <div style=" aspect-ratio: 1 / 1;   border-style: dashed !important ;  box-shadow: 0 3px 6px rgba(0, 0, 0, 0.01)" class="container-fluid px-0  rounded-4 border  force-hover">
                      <div v-if="wantedSearchList.length > 0" class="row g-0">
                        <div class="col-4 " v-for="pokemonInstance in wantedSearchList"
                             :key="pokemonInstance.pokemon.image">
                          <image-with-details :noPresetSize="true"
                                              :pokemon-instance="pokemonInstance"></image-with-details>
                        </div>
                        <div
                            v-if="wantedSearchList.length < 9"
                            class="col-4 d-flex align-items-center  justify-content-center"
                            style="aspect-ratio: 1 / 1;"
                        >
                          <i class="bi bi-plus fs-2  p-1  rounded-circle lh-1"></i>
                        </div>
                      </div>
                      <div v-else class="d-flex align-items-center h-100 justify-content-center p-2 text-center">
                        <i class="bi bi-plus fs-1"></i>

                      </div>
                    </div>
                  </template>


                </add-pokemon-trade-off-canvas>
              </label>

            </div>
            <div class="col-6">
              <label class="w-100">
                Pokemon To Give
                <add-pokemon-trade-off-canvas :card-container-style="DualSearchAndDisplayView"
                                              :card-style="imageOnlyCard"
                                              @add-pokemon="manageListClick($event, haveSearchList)"
                                              :list-to-highlight="haveSearchList"
                                              :secondary-pokemon-list-to-search="pokemonListApi"
                                              :pokemon-list-to-search="pokemonList.items">
                  <template #actionButton>

                    <div style=" aspect-ratio: 1 / 1; border-style: dashed !important; box-shadow: 0 3px 6px rgba(0, 0, 0, 0.01) " class="container-fluid px-0  rounded-4 border force-hover">
                      <div v-if="haveSearchList.length > 0" class="row g-0">
                        <div class="col-4 " v-for="pokemonInstance in haveSearchList"
                             :key="pokemonInstance.pokemon.image">
                          <image-with-details :noPresetSize="true"
                                              :pokemon-instance="pokemonInstance"></image-with-details>
                        </div>
                        <div
                            v-if="haveSearchList.length < 9"
                            class="col-4 d-flex align-items-center  justify-content-center"
                            style="aspect-ratio: 1 / 1;"
                        >
                          <i class="bi bi-plus fs-2  p-1  rounded-circle lh-1"></i>
                        </div>
                      </div>
                      <div v-else class="d-flex align-items-center h-100 justify-content-center p-2 text-center">
                        <i class="bi bi-plus fs-1"></i>

                      </div>
                    </div>
                  </template>
                </add-pokemon-trade-off-canvas>
              </label>
            </div>


          </div>
          <h2 class="pt-2">Filters</h2>
          <div class="row g-2 g-lg-2">
            <div class="col-4">
              <label>
                <!--                Flight Info-->
                <toggle-button
                    class="w-100"
                    @emit-value="toggleFilters.canFly = $event"
                    :property="toggleFilters.canFly"
                    :image-array="FLY_TOGGLE_IMAGE_ARRAY()"></toggle-button>
              </label>
            </div>
            <div class="col-4">
              <label>
                <!--                Mirror Info-->
                <toggle-button
                    class="w-100"
                    @emit-value="toggleFilters.isMirror = $event"
                    :property="toggleFilters.isMirror"
                    :image-array="MIRROR_TOGGLE_IMAGE_ARRAY()"></toggle-button>
              </label>
            </div>
            <div class="col-4">
              <label>
                <!--                Trinket Info-->
                <toggle-button class="w-100" @emit-value="toggleFilters.useTrinket = $event"
                               :property="toggleFilters.useTrinket"
                               :image-array="TRINKET_TOGGLE_IMAGE_ARRAY()"></toggle-button>
              </label>
            </div>
          </div>
          <div class="row g-1 pt-2">
            <div @click="clearSearch()" class="col-6">
              <button class="btn w-100 btn-outline-secondary">
                Clear Search
              </button>
            </div>
            <div class="col-6">
              <button @click="findTrade()" class="btn w-100 btn-primary" style="box-shadow: 0 3px 6px rgba(0, 0, 0, 0.1)">
                Find Your Trade
              </button>
            </div>
            <div class="text-center py-2 d-flex align-items-center justify-content-center" >
              <p class="mb-0">
                or
              </p>

            </div>
            <div class="col-12">
              <button @click="$emit('searchNew')" class="btn w-100 btn-secondary">
                Browse All Newest Trades
              </button>
            </div>


          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>

</style>