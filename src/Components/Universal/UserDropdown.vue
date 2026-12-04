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
    },
    offers: {
      default: null
    }

  },
  data() {
    return {
      notificationNumber: 0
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
  },
  computed: {
    getNotificationNumber() {
      if(this.offers[0] !== null) {
        return this.offers.filter(offer => offer.status === 'Pending' && offer.offerCreator.uid !== this.authUser?.uid).length;
      }
    }
  }
}
</script>

<template>
  <div class="dropdown">
    <div class="position-relative d-inline-block">
      <i class="bi bi-person-fill text-white fs-4 force-hover px-2 py-1"
         type="button"
         data-bs-toggle="dropdown"
         aria-expanded="false"
         aria-label="View Offers">
      </i>
      <span v-if="getNotificationNumber > 0"
          class="position-absolute badge rounded-circle bg-danger d-inline-flex align-items-center justify-content-center p-0"
          style="width: 16px; height: 16px; font-size: 0.65rem; line-height: 1; top: -1px; right: -1px;">
      {{ getNotificationNumber }}
      <span class="visually-hidden">unread notifications</span>
    </span>


      <div style="height: fit-content !important;" class="rounded-1 pb-0 pb-sm-2 dropdown-menu dropdown-menu-end">
        <ul style="list-style-type: none" class="ps-0" v-if="authUser?.uid !== false">
          <li><a class="dropdown-item force-hover" @click="setProfileDetails()">Edit Profile</a></li>
          <router-link custom v-slot="{ href, navigate }" to="/offers">
            <li>
              <a :href="href"
                 @click="navigate"
                 class="dropdown-item force-hover d-flex align-items-center justify-content-between gap-2">
                <span>View Offers</span>
                <span v-if="getNotificationNumber > 0" class="badge rounded-circle bg-danger d-inline-flex align-items-center justify-content-center p-0"
                      style="width: 16px; height: 16px; font-size: 0.65rem; line-height: 1;">
        {{ getNotificationNumber }}

      </span>
              </a>
            </li>
          </router-link>
          <li><a class="dropdown-item force-hover" @click="signOut()">Sign Out</a></li>
        </ul>
        <ul style="list-style-type: none" class="ps-0 force-hover" v-else>
          <li><a class="dropdown-item" @click="profileSignInOffCanvas">Sign in</a></li>
        </ul>
      </div>
    </div>
  </div>
</template>

<style scoped>

</style>