<script>

import PokemonlistItem from "@/Components/PokeListComponents/PokemonlistItem.vue";
import SearchBar from "@/Components/Universal/SearchBar.vue";
import {VueDraggable} from "vue-draggable-plus";
import {PokemonList} from "@/models/PokemonList.js";
import {onSnapshot} from "firebase/firestore";
import pokeList from "@/views/PokeList.vue";
import {auth} from "@/firebase/index.js";
import {SIGNED_IN_WITHOUT_CONTACT_INFO} from "@/models/User.js";
import PokeListItemSkeleton from "@/Components/SkeletonLoaders/PokeListItemSkeleton.vue";

export default {
  name: "PokelistContainer",
  computed: {
    SIGNED_IN_WITHOUT_CONTACT_INFO() {
      return SIGNED_IN_WITHOUT_CONTACT_INFO
    },
    pokeList() {
      return pokeList
    }
  },
  components: {
    PokeListItemSkeleton,
    VueDraggable,
    PokemonlistItem,
    SearchBarContainer: SearchBar
  },

  data: function () {
    return {
      matches: [],
      deletedMon: null
    }

  },

  props: {
    searchedAndFilteredArray: Object,
    fullPokemonList: PokemonList,
  },

  methods: {
    auth() {
      return auth
    },
    updateMatches(matches) {
      this.matches = matches;
    },
  },
  mounted: async function () {


    this.matches = []
    this.updateMatches(this.fullPokemonList.items);
  },

  watch: {
    fullPokemonList: {
      handler: function () {
        if (this.deletedMon) {

          this.updateMatches(this.matches.filter(p => p !== this.deletedMon));
          this.deletedMon = null;
        } else {
          this.updateMatches(this.fullPokemonList.items);
        }
      }, deep: true
    }
  },
  inject: {
    authUser: {
      default: null
    },
    profileSignInOffCanvas: {
      default: null
    },
    determineUserAccess: {
      default: null
    }
  }
}
</script>

<template>
  <div>
    <search-bar-container class="mt-3"
                          title="Search Pokemon"
                          @matches="updateMatches"
                          place-holder="Ex: Charizard"
                          :filter-off-canvas=true
                          :filter-off-canvas-list="fullPokemonList.items"


    >


    </search-bar-container>
    <div class="container p-0 p-sm-2">
      <div class="row bg-lighter g-0 ">
        <div class="col-auto col-sm-auto d-none d-sm-block">
          <div class="horz-card-img"></div>
        </div>

        <div class="col-4 col-sm-3 col-lg-2  d-flex align-items-center">
          <p class="fs-6 mb-1 ms-1">Pokemon</p>
        </div>
        <div class="col-auto col-sm-auto d-sm-none d-block">
          <div class="horz-card-img"></div>
        </div>

        <div class=" col ms-auto d-flex d-sm-none align-items-center ">
          <p class="fs-6 mb-1 ms-1">Moves</p>
        </div>
        <div class="col-auto d-none d-sm-block">
          <div class="spacer"></div>
        </div>
        <div class=" col-auto d-flex align-items-center d-none d-sm-blockd-none d-sm-block">
          <p class="fs-6 mb-1 ms-1 power-width ">CP</p>

        </div>
        <div class="col-auto d-none d-sm-block">
          <div class="spacer"></div>
        </div>
        <div class=" col-auto d-flex align-items-center d-none d-sm-block">
          <p class="fs-6 mb-1 ms-1 power-width ">RP</p>

        </div>
        <div class="col-auto d-none d-md-block">
          <div class="spacer"></div>
        </div>
        <div class=" col-auto d-none d-lg-flex align-items-center ">
          <p class="fs-6 mb-1 ms-1 movewidth ">Fast Attack</p>

        </div>
        <div class="col-auto d-none d-md-block">
          <div class="spacer"></div>
        </div>
        <div class=" col-auto d-none d-lg-flex align-items-center ">
          <p class="fs-6 mb-1 ms-1 movewidth ">Charged Attack</p>

        </div>
        <div class="ms-auto col-2 d-flex me-0 text-center text-sm-end ">
          <p class="fs-6 mb-1  ms-sm-auto me-2">Details</p>

        </div>


      </div>


      <div class="poke-list" v-if="fullPokemonList.items[0] === false ">
        <div>
          <poke-list-item-skeleton></poke-list-item-skeleton>
        </div>
        <div >
          <poke-list-item-skeleton></poke-list-item-skeleton>
        </div>
        <div>
          <poke-list-item-skeleton></poke-list-item-skeleton>
        </div>
        <div>
          <poke-list-item-skeleton></poke-list-item-skeleton>
        </div>
        <div>
          <poke-list-item-skeleton></poke-list-item-skeleton>
        </div>
      </div>
      <div v-else-if="!auth().currentUser?.uid">
        <div class="d-flex flex-wrap py-3 border-top bg-light-subtle border-bottom">
          <div style="height: 30vh" class="w-100 px-4  text-center align-content-center">
            <a class="text-center text-typewater" @click="determineUserAccess(SIGNED_IN_WITHOUT_CONTACT_INFO)">Create an
              account or sign in to add Pokémon to your Inventory</a>

          </div>
        </div>
      </div>
      <vue-draggable v-if="authUser?.uid && fullPokemonList.items[0] !== false" :delay="100" :delay-on-touch-only="true"
                     :force-fallback="true" draggable=".draggable" v-model="fullPokemonList.items"
                     class="alternateBg poke-list">
        <pokemonlist-item class="draggable" v-for="pokemonInstance in matches" :key="pokemonInstance.Id"
                          :pokemon-instance="pokemonInstance "
                          @update-item="fullPokemonList.update(pokemonInstance, authUser); console.log('eee')"
                          @delete-item="fullPokemonList.remove($event, authUser)"></pokemonlist-item>
      </vue-draggable>
    </div>
  </div>
</template>

<style lang="scss" scoped>
@import "../../scss/_variable";

.horz-card-img {
  width: 80px;

  @media (max-width: 767px) {
    width: 70px;
  }
}

.poke-list {
  > div:nth-child(even) {
    background-color: $lighter;
  }
}

.power-width {
  width: 80px;
}

.movewidth {
  width: 120px;
}

.spacer {
  width: 25px;
}

</style>