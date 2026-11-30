<script>
import {auth} from "@/firebase/index.js";

export default {
  name: "UserDropdown",
  inject: {
    authUser: {
      default: null
    },
    setProfileDetails: {
      default: null
    },
    profileSignInOffCanvas: {
      default: null
    }

  },
  methods: {
    async signOut() {
      await auth.signOut()
          .then(() => {
            console.log('User signed out');
            this.user = null;

          })
          .catch((error) => {
            console.error('Error signing out:', error);
          });
    },
  }
}
</script>

<template>
  <div class="dropdown">
    <i class="bi bi-person-fill  text-white fs-4 force-hover px-2 py-1"
       type="button"
       data-bs-toggle="dropdown"
       aria-expanded="false"
       aria-label="View Offers">
    </i>
    <div class="rounded-1 dropdown-menu dropdown-menu-end">
      <ul style="list-style-type: none" class="ps-0"  v-if="authUser?.uid !== false">
        <li><a class="dropdown-item" @click="setProfileDetails()">Edit Profile</a></li>
        <li><a class="dropdown-item" @click="signOut()">Sign Out</a></li>
      </ul>
      <ul style="list-style-type: none" class="ps-0"  v-else>
        <li><a class="dropdown-item" @click="profileSignInOffCanvas">Sign in</a></li>
      </ul>
    </div>
  </div>
</template>

<style scoped>

</style>