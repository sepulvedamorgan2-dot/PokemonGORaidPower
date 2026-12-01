<script>

   import ToggleCard from "@/Components/TradePageComponents/ToggleCard.vue";
   import TradeCard from "@/Components/TradePageComponents/TradeCard.vue";
   import TradePage from "@/Components/TradePageComponents/TradePage.vue";
   import {auth} from "@/firebase/index.js";
   import {SIGNED_IN_WITHOUT_CONTACT_INFO} from "@/models/User.js";


   export default {
     name: 'TradeCardView',
     computed: {
       SIGNED_IN_WITHOUT_CONTACT_INFO() {
         return SIGNED_IN_WITHOUT_CONTACT_INFO
       }
     },
     components: {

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
     created() {

     }

   }
</script>

<template>

  <!-- ee-->

  <div class="container">
    <div class="row justify-content-center">
      <div class="col-12 col-lg-10 mt-3">

        <div v-if="authUser?.uid === ''">
          <p>loading</p>
        </div>
         <div v-else-if="authUser?.uid === false">
           <div class="d-flex flex-wrap py-3 border-top bg-light-subtle border-bottom" >
             <div style="height: 30vh" class="w-100 px-4  text-center align-content-center">
               <a class="text-center text-typewater" @click="determineUserAccess(SIGNED_IN_WITHOUT_CONTACT_INFO)" >Create an account or sign in to add Pokémon to your Inventory</a>

             </div>
           </div>
         </div>
        <trade-page v-else-if="authUser?.uid" @add-trade-card="addTradeCard" :pokemon-list-api="pokemonListApi" :pokemon-list="pokemonList" :trade-card-list="tradeCardList" ></trade-page>
        <!--                <trade-card class="mb-2" :options="selectedOptions" :have-list="haveList"  :wanted-list="wantList" :pokemon-list-api="pokemonListAPI" :pokemon-list="pokemonList" :></trade-card>-->
      </div>
    </div>
  </div>
</template>

<style scoped>

</style>