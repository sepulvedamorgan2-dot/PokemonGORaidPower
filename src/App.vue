<script>
import {onAuthStateChanged} from "firebase/auth";

import NavbarMain from "@/Components/Universal/NavbarMain.vue";
import {computed, shallowRef} from "vue"
import {PokemonList} from "@/models/PokemonList.js"
import {TradeCardList} from "@/models/TradeCardList.js";
import GameDataApi from "@/models/factories/GameDataApi.js";
import {auth} from "@/firebase/index.js";
import {User} from "@/models/User.js";
import {PokelistCollection} from "@/firebase/PokelistCollection.js";
import {UserCollection} from "@/firebase/UserCollection.js";
import {OfferCollection} from "@/firebase/OfferCollection.js";

import AccountModal from "@/Components/Universal/Modal/AccountModal.vue";
import ToastContainer from "@/Components/Universal/Toast/ToastContainer.vue";

export default {
  name: "App",
  components: {
    ToastContainer,
    AccountModal,

    NavbarMain,
  },
  data: function () {
    return {
      types: ['normal', 'fire', 'water', 'electric', 'grass', 'ice', 'fighting', 'poison', 'ground', 'flying', 'psychic', 'bug', 'rock', 'ghost', 'dragon', 'dark', 'steel', 'fairy'],
      pokemonList: new PokemonList([false]),
      pokemonTeamList: null,
      pokemonListAPI: shallowRef([]),
      tradeCardList: new TradeCardList(),
      offers: [null],
      user: new User(false),
      username: '',
      password: '',
    }
  },
  mounted: async function () {
    this.pokemonListAPI = await GameDataApi.fetchPokemonListApi();
  },
  methods: {
    profileSignInOffCanvas() {
      this.$refs.accountModal.openSignIn()
    },
    setProfileDetailsOffCanvas() {
      this.$refs.accountModal.openAccountDetails()
    },
    determineUserAccess(accessRequirement) {
      if (this.user.determineUserAccess().includes(accessRequirement)) {
        console.log('User has access to this feature.');
        return true;
      } else {
        console.log('User does not have access to this feature.');
        if (this.user?.uid === false) {
          this.$refs.accountModal.openSignIn()
        } else {
          this.$refs.accountModal.openAccountDetails()
        }
        return false;
      }
    },
    fireGlobalToast(message, icon, backgroundColor) {
      this.$refs.globalToast.fire(message, icon, backgroundColor);
    }

  }, async created() {
    console.log(this.user)
    onAuthStateChanged(auth, firebaseUser => {
      if (firebaseUser) {
        console.log('User is signed in:', firebaseUser);
        UserCollection.getUser(firebaseUser.uid)
            .then(dbUser => {
              if (dbUser) {
                this.user = dbUser;
                this.user.uid = firebaseUser.uid
              } else {
                console.log('User does not exist in Firestore. Creating a new user document.');
                const newUser = new User({
                  displayName: null,
                  friendshipCode: null,
                  socialMedia: {
                    reddit: null,
                    discord: null,
                  }
                })
                newUser.uid = firebaseUser.uid;
                console.log('New user created:', newUser);
                UserCollection.setUser(newUser)
                    .then(() => {
                      this.user = newUser;
                      this.user.uid = firebaseUser.uid
                      console.log('New user document created in Firestore:', newUser);
                    })
                    .catch(error => {
                      console.error('Error creating user document in Firestore:', error);
                    });
              }
            })
            .then(() => {
              UserCollection.syncUser(firebaseUser.uid, this.user)
            })
            .then(() => {
              PokelistCollection.getSnapShot(this.pokemonList, this.user)
              OfferCollection.getUserOnlyOffersSnapshot(this.offers, this.user)
            })
            .catch(error => {
              console.error('Error synchronizing user data with Firestore:', error);
            });
      } else {
        // setting first field or array item to false
        // indicates that the user is not signed in and prevents errors
        // from trying to access properties of a null object
        this.user = new User({uid: false})
        this.offers = [false]
        this.pokemonList.items = []
      }
    })
  },
  provide() {
    return {
      authUser: computed(() => this.user),
      pokemonList: computed(() => this.pokemonList),
      offers: computed(() => this.offers),
      setProfileDetails: computed(() => this.setProfileDetailsOffCanvas),
      profileSignInOffCanvas: computed(() => this.profileSignInOffCanvas),
      determineUserAccess: computed(() => this.determineUserAccess),
      fireGlobalToast: computed(() => this.fireGlobalToast)
    }
  }
}

</script>

<template>

  <NavbarMain />
  <toast-container ref="globalToast"></toast-container>
  <account-modal :user="user" ref="accountModal"></account-modal>
  <router-view :trade-card-list="tradeCardList" :pokemon-list-api="pokemonListAPI" :pokemon-team-list="pokemonTeamList"
               :pokemon-list="pokemonList" :offers="offers"></router-view>
</template>

<style scoped></style>
