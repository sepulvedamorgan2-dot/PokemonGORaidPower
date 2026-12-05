<script>

import PokemonImageName from "@/Components/Universal/PokemonImageName.vue";
import {PokemonInstance} from "@/models/PokemonInstance.js";
import BootstrapCollapse from "@/Components/Universal/BootstrapCollapse.vue";
import PokemonTagsOffCanvas from "@/Components/Universal/OffCanvasSequences/PokemonTagsOffCanvas.vue";
import TagsOffCanvas from "@/Components/Universal/OffCanvasViews/TagsOffCanvasView.vue";


export default {
  name: "AddEditOffCanvas",
  components: {
    TagsOffCanvas,
    PokemonTagsOffCanvas,
    BootstrapCollapse,
    PokemonImageName,
  },
  data: function () {
    return {
      quantity: 1,
    }
  },
  props: {
    pokemonInstance: {type: PokemonInstance, required: true},
    isNew: {type: Boolean, default: false},
  },

  methods: {
     updateCpNumber(number){
      this.pokemonInstance.cp = Math.round(number.target.value * this.pokemonInstance.pokemon.maxCp / 100);
    }, submitPokemon(pokemon, quantity) {
      if(!pokemon.cp){
        pokemon.cp = 50;
      }
      this.$emit('addPokemon', [pokemon, quantity]);
    }
  },
}
</script>

<template>
  <div v-if="pokemonInstance">
    <pokemon-image-name :active-item="pokemonInstance"></pokemon-image-name>
    <div class="flex-grow-1 d-flex flex-column">

      <!--              <confirm-added-modal item="{{ pokemon.name }}"></confirm-added-modal>-->
      <form class="container-fluid d-flex flex-column flex-grow-1 needs-validation"

            v-on:submit.prevent="submitPokemon(pokemonInstance, quantity); " >

        <div>
          <label :for="'range' + pokemonInstance.Id" class="form-label">Creature Power (CP): {{ pokemonInstance.cp }}</label>
          <input required type="range" class="form-range" min="1" :max="100" v-on:input="updateCpNumber($event)"  :id="'range' + pokemonInstance.Id">
        </div>

        <div class="mt-2">
          <button class="btn btn-primary w-100 rounded-0 d-flex justify-content-between align-items-center" type="button"
                  @click="$refs.tradeDetailsCollapse.toggleCollapse()" aria-expanded="false" aria-controls="collapseEX1">

            <span style="visibility: hidden;"><i class="bi bi-chevron-down"></i></span>

            <span>Trade Details (optional)</span>

            <i class="bi bi-chevron-down"></i>
          </button>
        </div>
        <BootstrapCollapse ref="tradeDetailsCollapse">
          <tags-off-canvas :pokemon-instance="pokemonInstance"></tags-off-canvas>
        </BootstrapCollapse>
        <div class="mt-2">
          <button class="btn btn-primary w-100 rounded-0 d-flex justify-content-between align-items-center" type="button"
                  @click="$refs.combatDetailsCollapse.toggleCollapse()" aria-expanded="false" aria-controls="collapseEX1">

            <span style="visibility: hidden;"><i class="bi bi-chevron-down"></i></span>

            <span>Edit Moves (optional)</span>

            <i class="bi bi-chevron-down"></i>
          </button>
        </div>
        <BootstrapCollapse ref="combatDetailsCollapse">
          <div class="card bg-light border-0 card-body py-2 pt-0 rounded-0">
            <!-- Fast type div -->
            <div class="row g-2 btn-group mt-2" role="group" aria-label="Pokemon Creature Power Buttons">
              <div class="col-12">
                <label class="form-label w-100">
                  Fast Move
                  <select class="form-select text-capitalize" v-model="pokemonInstance.fastMove">
                    <option v-for="move in pokemonInstance.pokemon.fastMoves" :value="move">{{move.name}}</option>

                  </select>
                </label>
              </div>
            </div>

            <!-- Charged type div -->
            <div class="row g-2 btn-group" role="group" aria-label="Pokemon Creature Power Buttons">
              <div class="col-12 col-sm-6">
                <label class="form-label w-100">
                  Charged Move 1
                  <select class="form-select text-capitalize" id="chargedMoveSelect1edit"
                          v-model="pokemonInstance.chargedMoveOne">
                    <option v-for="move in pokemonInstance.pokemon.chargedMoves" :value="move">{{move.name}}</option>
                  </select>
                </label>
              </div>
              <div class="col-12 col-sm-6">
                <label class="form-label w-100">
                  Charged Move 2
                  <select class="form-select text-capitalize" id="chargedMoveSelect2edit"
                          v-model="pokemonInstance.chargedMoveTwo">
                    <option v-for="move in pokemonInstance.pokemon.chargedMoves" :value="move">{{move.name}}</option>
                  </select>
                </label>
              </div>
            </div>
          </div>
        </BootstrapCollapse>

        <!-- toggle options -->
        <div class="row g-2 my-2">
          <div>
            <label class="form-check-label">
              <input type="checkbox" id="isShadowedit" v-model="pokemonInstance.isShadow"
                     class="border-dark-subtle form-check-input"
              @click="$refs.combatDetailsCollapse.toggleCollapse()">
              Shadow
            </label>
          </div>
          <div v-show="pokemonInstance.pokemon.megaCapable">
            <label class="form-check-label">
              <input type="checkbox" v-model="pokemonInstance.canMegaEvolve"
                     class="border-dark-subtle form-check-input">
              Can Mega Evolve
            </label>
          </div>
        </div>
        <div v-if="isNew">
          <label class="form-label w-25   ">
            Quantity
            <input required type="number" v-model="quantity" min="1"
                   max="10" class="form-control"
                   placeholder="Quantity">
          </label>
        </div>
        <!-- done button -->
        <div v-if="pokemonInstance.id === null" class="row g-2 mt-auto">
          <div class="col-12">
            <button type="submit"
                    class="btn btn-primary mb-2 py-2 fs-4 w-100">Add Pokemon
            </button>
          </div>
        </div>
        <div v-else class="row g-2 mt-auto">
          <div class="col-12">
            <button type="button"  v-on:click="$emit('clicked')"
                    class="btn btn-primary mb-2 py-2 fs-4 w-100">Save Changes
            </button>
          </div>
        </div>
      </form>
    </div>
  </div>
</template>

<style scoped>

</style>