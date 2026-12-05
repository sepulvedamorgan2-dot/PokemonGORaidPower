<script>
import {PokemonInstance} from "@/models/PokemonInstance.js";
import {TAG_KEYS, DEFAULT_HIDE_VALUE} from "@/models/TradeDetails.js";
export default {
  name: "ImageWithDetails",
  data: function () {
    return {
      badImage: false
    }
  },
  props: {
    pokemonInstance: {type: PokemonInstance, required: true},
    noShiny: {type: Boolean, required: false, default: false},
    noShadow: {type: Boolean, required: false, default: false},
    noLucky: {type: Boolean, required: false, default: false},
    noQuantity: {type: Boolean, required: false, default: false},
    noPresetSize: {type: Boolean, required: false, default: false},
  },
  methods: {
    testLucky(){
      try{
        for (const [key, value] of Object.entries(this.pokemonInstance.tradeDetails)) {
          if (value !== DEFAULT_HIDE_VALUE && value !== null) {
            if (key === TAG_KEYS.LUCKY && value === 'Lucky') {
              return true;
            }
          }
        }
        return false;
      } catch (error){
        return false
      }
    }
  },


}
</script>

<template>
  <div v-if="!badImage" style="user-select: none;" class="position-relative ">
    <img @error="badImage = true" :alt="pokemonInstance?.pokemon?.name" :src="pokemonInstance?.image ? pokemonInstance.image : pokemonInstance?.pokemon?.image"
          :class="{'img-fluid ': true, 'horz-card-img': !noPresetSize, 'lucky': testLucky()}">
    <p  v-if="pokemonInstance?.tradeDetails?.tradeQuantity > 1" class="corner-tl-text"> {{ pokemonInstance.tradeDetails.tradeQuantity }}x</p>
    <img v-if="pokemonInstance?.isShadow" src="@/Images/shadow.png" alt="Shadow" class="corner-bl-img">
    <img v-if="pokemonInstance?.pokemon?.image?.includes('.s.') " src="@/Images/shiny.png" alt="Shadow" class="corner-tl-img">
    <slot>

    </slot>
  </div>
</template>

<style lang="scss" scoped>
%corner-base {
  position: absolute;
  width: 20%;
  height: auto;
  margin: .2rem;
}

.corner-bl-img {
  @extend %corner-base;
  bottom: 0;
  left: 0;
}

.corner-tr-img {
  @extend %corner-base;
  top: 0;
  right: 0;
}

.corner-tl-img {
  @extend %corner-base;
  top: 0;
  left: 0;
}

.corner-br-img {
  @extend %corner-base;
  bottom: 0;
  right: 0;
}

.corner-tl-text {
  position: absolute;
  bottom: 0;
  left: 0;
  font-size: 13px;
  height: auto;
  margin: .2rem;
  margin-left: .4rem;
  margin-top: 1.2rem;
}
.horz-card-img {
  width: 80px;

  @media (max-width: 767px) {
    width: 70px;
  }
}

.lucky {
  background-image: url('@/Images/lucky.webp');
  background-size: cover;
}
</style>