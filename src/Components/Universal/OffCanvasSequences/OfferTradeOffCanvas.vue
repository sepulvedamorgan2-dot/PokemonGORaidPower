<script>

import OffCanvasContainer from "@/Components/Universal/OffCanvasContainer.vue";
import PokemonTradeImage from "@/Components/TradePageComponents/PokemonTradeImage.vue";
import {defaultHaveOptions, defaultWantOptions, TradeCard} from "@/models/TradeCard.js";
import {Offer, ONE_DAY_IN_MILLISECONDS, ONE_MONTH_IN_MILLISECONDS, ONE_WEEK_IN_MILLISECONDS} from "@/models/Offer.js";



export default {
  name: "OfferTradeOffCanvas",
  components: {
    PokemonTradeImage,
    OffCanvasContainer,

  },

  data: function () {
    return {
      alterDetails: false
    }
  },


  props: {
    offer: {type: Offer, required: true, default: null},
    tradeCard: {type: TradeCard, required: true},
    title: {type: String, required: true},
  },
  methods: {
    ONE_MONTH_IN_MILLISECONDS() {
      return ONE_MONTH_IN_MILLISECONDS
    },
    ONE_WEEK_IN_MILLISECONDS() {
      return ONE_WEEK_IN_MILLISECONDS
    },
    ONE_DAY_IN_MILLISECONDS() {
      return ONE_DAY_IN_MILLISECONDS
    },
    defaultWantOptions() {
      return defaultWantOptions
    },
    defaultHaveOptions() {
      return defaultHaveOptions
    },
    hideOffCanvas(){
      this.$refs.OfferTradeOffCanvas.hideOffCanvas()
    },
    onlySelected(offer, selectedList) {
      for (const subOption of offer.optionsArray) {
        if (subOption.selected !== offer.optionsArray[0].selected) {
          const valueArray = this.getValueArray(selectedList)
          if (valueArray.includes(subOption.selected)) {
            console.log(offer)
            return true
          }
        }
      }
    },
    getValueArray(list) {
      const valueArray = []
      for (const [key, value] of Object.entries(list)) {
        if (value.selected !== undefined) {
          valueArray.push(value.selected)
        }
      }
      return valueArray
    },
    getVueSelected(option, cardList, selectOption) {
      const optionObject = {}
      console.log(option.option.key)
      console.log(cardList[option.option.key])
      console.log(selectOption)
      if (cardList[option.option.key].selected === selectOption.selected) {
        console.log('this')
        return true;
      }

      return false

    }

  },

}
</script>

<template>
  <div>
    <slot name="openButton">

    </slot>
  </div>

  <teleport to="#app">
    <OffCanvasContainer :title-array="title" ref="OfferTradeOffCanvas">
      <template #pageOne>
        <div v-if="offer" class="container">
          <div>
            <h3 class="pt-2">You Receive</h3>
            <div class="row g-2">
              <pokemon-trade-image class="col-3 " v-for="pokemonInstance in offer.offerCreatorReceives"
                                   :pokemon-instance="pokemonInstance"></pokemon-trade-image>
            </div>
            <h3 class="pt-2">You Give</h3>
            <div class="row g-2">
              <pokemon-trade-image class="col-3 " v-for="pokemonInstance in offer.cardCreatorReceives"
                                   :pokemon-instance="pokemonInstance"></pokemon-trade-image>
            </div>
          </div>
          <div class="pt-2">
            <label class="form-label w-100">
              Offer Lifetime
              <select v-model="offer.lifetimeInMilliseconds" class="form-select">
                <option :value="ONE_DAY_IN_MILLISECONDS()">1 Day</option>
                <option :value="ONE_WEEK_IN_MILLISECONDS()">1 Week</option>
                <option :value="ONE_MONTH_IN_MILLISECONDS()">1 Month</option>
              </select>
            </label>

          </div>
          <div v-if="tradeCard?.allowCustomOffers">
            <div>
              <h3 class="pt-2">Trade Options</h3>
              <div class="form-check">
                <input v-model="alterDetails" class="form-check-input" type="checkbox" value=""
                       id="flexCheckIndeterminate">
                <label class="form-check-label" for="flexCheckIndeterminate">
                  Alter Trade Details
                </label>
              </div>
            </div>
            <div v-for="option in defaultWantOptions()" :key="option.key"
                 class="pt-0 pb-0                                                                    4nh">
              <div v-if="onlySelected(option, offer.wantOptions)">
                <label class="form-label w-100">
                  {{ option.title }}
                  <select v-model="offer.wantOptions[option.key]" :disabled="!alterDetails"
                          class="form-select">
                    <option :selected="getVueSelected({option}, offer.wantOptions, selectOption)"
                            v-for="selectOption in option.optionsArray" :value="selectOption">
                      {{ selectOption.selected }}
                    </option>

                  </select>
                </label>
              </div>
            </div>
            <div v-for="option in defaultHaveOptions()" :key="option.key" class="pt-0 mt-0">
              <div v-if="onlySelected(option, offer.haveOptions)">
                <label class="form-label w-100">
                  {{ option.title }}
                  <select v-model="offer.haveOptions[option.key]" :disabled="!alterDetails"
                          class="form-select">
                    <option :selected="getVueSelected({option}, offer.haveOptions, selectOption)"
                            v-for="selectOption in option.optionsArray" value="1">
                      {{ selectOption.selected }}
                    </option>

                  </select>
                </label>
              </div>
            </div>
          </div>
          <div class="sticky-bottom mt-3">
            <button type="button" @click="$emit('offerSubmitted', offer)" class="w-100 fs-4 mb-2 btn btn-primary">Send
              Offer
            </button>
          </div>
        </div>


      </template>
    </OffCanvasContainer>
  </teleport>
</template>

<style lang="scss" scoped>

</style>