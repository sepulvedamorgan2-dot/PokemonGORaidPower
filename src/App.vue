<script>
import {createUserWithEmailAndPassword, onAuthStateChanged, signInWithEmailAndPassword} from "firebase/auth";

import NavbarMain from "@/Components/Universal/NavbarMain.vue";
import {collection, doc, getDoc, onSnapshot, setDoc, query, where, getDocs} from "firebase/firestore";
import {computed, shallowRef} from "vue"
import {PokemonList} from "@/models/PokemonList.js"
import {TradeCardList} from "@/models/TradeCardList.js";
import DataFactory from "@/models/factories/DataFactory.js";
import GameDataApi from "@/models/factories/GameDataApi.js";
import {auth, db} from "@/firebase/index.js";
import {User} from "@/models/User.js";
import {PokelistCollection} from "@/firebase/PokelistCollection.js";
import {UserCollection as PokelisCollection, UserCollection} from "@/firebase/UserCollection.js";
import {OfferCollection} from "@/firebase/OfferCollection.js";
import ConfirmDeleteModal from "@/Components/Universal/Modal/ConfirmDeleteModal.vue";
import confirmDeleteModal from "@/Components/Universal/Modal/ConfirmDeleteModal.vue";
import AccountModal from "@/Components/Universal/Modal/AccountModal.vue";

export default {
  name: "App",
  components: {
    AccountModal,
    ConfirmDeleteModal,
    NavbarMain,
  },
  data: function () {
    return {
      types: ['normal', 'fire', 'water', 'electric', 'grass', 'ice', 'fighting', 'poison', 'ground', 'flying', 'psychic', 'bug', 'rock', 'ghost', 'dragon', 'dark', 'steel', 'fairy'],
      pokemonList: new PokemonList([false]),
      pokemonTeamList: null,
      pokemonListAPI: shallowRef([]),
      tradeCardList: new TradeCardList(),
      offers: [],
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
            }).then(() => {
              UserCollection.syncUser(firebaseUser.uid, this.user)
            }).then(() => {
             PokelistCollection.getSnapShot(this.pokemonList, this.user)
              OfferCollection.getUserOnlyOffersSnapshot(this.offers, this.user)
              console.log(this.user.determineUserAccess())
            }).catch(error => {
              console.error('Error synchronizing user data with Firestore:', error);
            });
      } else {
        console.log('No user is signed in.');
        this.user = new User({uid: false})
        this.pokemonList.items = []
        console.log(this.user.determineUserAccess())

      }

    })

  },
  provide() {
    return {
      authUser: computed(() => this.user),
      pokemonList: computed(() => this.pokemonList),
      offers: computed(() => this.offers),
      test: computed(() => this.test),
      setProfileDetails: computed(() => this.setProfileDetailsOffCanvas),
      profileSignInOffCanvas: computed(() => this.profileSignInOffCanvas),
      determineUserAccess: computed(() => this.determineUserAccess),

    }
  }
}

</script>

<template>
  <NavbarMain pageTitle="Pokemon Go Raid Power"/>
  <account-modal :user="user" ref="accountModal"></account-modal>
  <router-view :trade-card-list="tradeCardList" :pokemon-list-api="pokemonListAPI" :pokemon-team-list="pokemonTeamList"
               :pokemon-list="pokemonList" :offers="offers"></router-view>
</template>

<style scoped></style>
