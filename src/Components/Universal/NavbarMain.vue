<script>
import UserDropdown from "@/Components/Universal/UserDropdown.vue";
import {SIGNED_IN_WITHOUT_CONTACT_INFO} from "@/models/User.js";
import NavbarOffCanvas from "@/Components/Universal/OffCanvasSequences/NavbarOffCanvas.vue";

export default {
  name: "NavbarMain",
  computed: {
    SIGNED_IN_WITHOUT_CONTACT_INFO() {
      return SIGNED_IN_WITHOUT_CONTACT_INFO
    }
  },
  components: {NavbarOffCanvas, UserDropdown},
  data: function () {
    return {
      defaultNavbar: [{title: "Raid Teams", link: "/raid-teams"}, {
        title: "Poke-List",
        link: "/"
      }, {title: "Trade Cards", link: "./trade.html"}],
    }
  },
  inject: {
    authUser: {
      default: null
    },
    determineUserAccess: {
      default: null
    }
  },
  mounted() {

    console.log(this.authUser);
  },
  props: {
    pageTitle: {type: String, required: false},
    navArray: {type: Array, required: false},

  },
}
</script>

<template>
  <nav class="navbar navbar-expand-sm bg-primary sticky-sm-top">
    <div class="container-fluid container-lg ">
      <a class="navbar-brand text-white " href="#">
        <img src="@/Images/demologo.png" alt="Logo" class="img-fluid " style="height: 40px;">
        <span class="d-none ms-2 d-sm-inline-block">
        Pogo Trade Hub
          </span>
      </a>
      <div class="d-flex align-items-center d-sm-none ms-auto">

        <user-dropdown></user-dropdown>
        <i @click="$refs.NavbarOffCanvas.openOffCanvas()" class="bi bi-three-dots text-white fs-4 px-2 py-1 force-hover"
           type="button"></i>
      </div>

      <ul class="navbar-nav d-none d-sm-flex ms-auto">
        <li class="nav-item" v-if="authUser?.uid">
          <router-link @click="determineUserAccess(SIGNED_IN_WITHOUT_CONTACT_INFO)" class="nav-link text-white"
                       :to="authUser?.uid ? '/' : {}">Poke-List
          </router-link>
        </li>
        <li class="nav-item" v-if="authUser?.uid">
          <router-link @click="determineUserAccess(SIGNED_IN_WITHOUT_CONTACT_INFO)" class="nav-link text-white"
                       :to="authUser?.uid ? '/trade-cards' : {}">Trade Cards
          </router-link>
        </li>
        <li class="nav-item">
          <router-link class="nav-link text-white" to="/search-trades">Search Trades</router-link>
        </li>

        <li class="nav-item d-none d-sm-block">
          <user-dropdown></user-dropdown>
        </li>
        <li class="nav-item d-none d-sm-block">
          <i @click="$refs.NavbarOffCanvas.openOffCanvas()"
             class="bi bi-three-dots text-white fs-4 px-2 py-1 force-hover" type="button"></i>
        </li>
      </ul>
      <navbar-off-canvas ref="NavbarOffCanvas"></navbar-off-canvas>
    </div>
  </nav>
</template>

<style scoped>

</style>