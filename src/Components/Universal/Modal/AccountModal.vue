<script>

import ModalContainer from "@/Components/Universal/Modal/ModalContainer.vue";
import {User} from "@/models/User.js";
import PageTabs from "@/Components/TradePageComponents/PageTabs.vue";
import {createUserWithEmailAndPassword, signInWithEmailAndPassword} from "firebase/auth";
import {auth} from "@/firebase/index.js";
import {UserCollection} from "@/firebase/UserCollection.js";
import cloneDeep from "lodash.clonedeep";
import {OfferCollection} from "@/firebase/OfferCollection.js";

export default {
  name: "AccountModal",
  components: {
    PageTabs,
    ModalContainer,
  },
  data: function () {
    return {
      username: '',
      password: '',
      confirmPassword: '',
      errorMessages: [],
      warningMessages: [],
      didUserHaveSocials: false,
      // discordHandle: '',
      // redditHandle: '',
      // friendshipCode: '',
      // displayName: '',
    }
  },
  inject: {
    fireGlobalToast: {
      default: null
    }
  },
  props: {
    user: {User, required: true},
    loginReason: {String, required: false, default: 'send trade offers, post trade cards and more!'},
  },
  methods: {
    openSignIn(){
      this.$refs.accountPageTabs.tabNumber = 1;
      this.$refs.AccountModal.openModal();
    },
    openAccountDetails(){
      console.log(this.user)
      if (this.user?.socialMedia?.discord === '' && this.user?.socialMedia?.reddit === ''){
        this.didUserHaveSocials = false;

        console.log('user did not have socials')
      } else{
        console.log('user had socials')
        this.didUserHaveSocials = true;
      }
      this.$refs.accountPageTabs.tabNumber = 3;
      this.$refs.AccountModal.openModal();
    },
    async login() {
      await signInWithEmailAndPassword(auth, this.username, this.password)
          .then((userCredential) => {
            // Signed in
            const user = userCredential.user;
            this.$refs.AccountModal.hideModal()
              this.fireGlobalToast('Logged in successfully!', 'bi-check-circle', 'bg-toast')
            // this.$refs.accountPageTabs.tabNumber++
          })
          .catch((error) => {
            const errorCode = error.code;
            const errorMessage = error.message;
            console.error('Error signing in:', errorCode, errorMessage);
          });
    },
    async register() {
      this.errorMessages = [];
      if (this.password !== this.confirmPassword) {
        this.errorMessages.push("Passwords do not match.");
        return false;
      }
      createUserWithEmailAndPassword(auth, this.username, this.password)
          .then((userCredential) => {
            // Signed in
            const user = userCredential.user;
            console.log('User account created:', user);
            this.fireGlobalToast('Account created successfully! Please add your profile details to enable trading.', 'bi-check-circle', 'bg-toast')
            this.errorMessages = []
            this.$refs.accountPageTabs.tabNumber++;
          })
          .catch((error) => {
            const errorCode = error.code;
            const errorMessage = error.message;
            this.fireGlobalToast(`Error creating account: ${errorMessage}`, 'bi-exclamation-triangle', 'bg-typefire')
            console.error('Error creating account:', errorCode, errorMessage);
          });
    }, async setProfileDetails() {
      this.errorMessages = [];
      const base = this.user.toFireStore()
      console.log(base)

      const cleanedFriendCode = (this.user.friendshipCode ?? '').replace(/[\s-]+/g, '');
      if (!/^\d{12}$/.test(cleanedFriendCode)) {
        this.errorMessages.push("Friendship Code must be 12 digits");
      }
      base.friendshipCode = cleanedFriendCode;

      if (this.user.displayName.length < 5) {
        this.errorMessages.push("Display name must be between 5-12 characters");
      }
      base.displayName = this.user.displayName;

      const rawDiscord = (this.user.socialMedia.discord ?? '').trim();
      const rawReddit = (this.user.socialMedia.reddit ?? '').trim();

        if (rawDiscord) {
          const normalizedDiscord = rawDiscord.replace(/^@/, '').toLowerCase();
          const discordHandleOrLegacyRegex =
              /^(?:(?!.*\.\.)(?!\.)[a-z0-9_.]{2,32}(?<!\.)|[^#\s@:]{2,32}#[0-9]{4})$/;

          if (!discordHandleOrLegacyRegex.test(normalizedDiscord)) {
            this.errorMessages.push('Discord handle invalid');
          }
          base.socialMedia.discord = normalizedDiscord;
        }

        if (rawReddit) {
          const normalizedReddit = rawReddit
              .replace(/^(?:\/?u\/|\/?r\/|@)/i, '')
              .trim();
          const redditUsernameRegex = /^[A-Za-z0-9_-]{3,20}$/;

          if (!redditUsernameRegex.test(normalizedReddit)) {
            this.errorMessages.push('Reddit Username Invalid');
          }
          base.socialMedia.reddit = normalizedReddit;
        }

      //catch users removing socials
      if(this.didUserHaveSocials && !base.socialMedia.discord && !base.socialMedia.reddit) {
        console.log('user had socials but removed them')
        this.$refs.accountPageTabs.tabNumber = 4;
        return false;
      } else {
        console.log('user did not have socials or added socials')
      }

      if(this.errorMessages.length > 0) {
        return false;
      }

      console.log(new User(cloneDeep(base)))
      UserCollection.updateUser(new User(cloneDeep(base))).then(() => {
        console.log('userupdated')
        this.fireGlobalToast('Profile details updated successfully!', 'bi-check-circle', 'bg-toast')
        this.$refs.AccountModal.hideModal();
      })
    },
    handleRemovingSocials() {
      UserCollection.handleDeletionOfSocials(this.user).then(() => {
        this.fireGlobalToast('Social media accounts removed successfully, trade features disabled', 'bi-check-circle', 'bg-toast')
        console.log('user socials removed:(')

        this.$refs.AccountModal.hideModal();
      })
    }

  },
}
</script>

<template>
  <div>
    <teleport to="#app">
      <modal-container :block-click-outside="true" title="Sign in" ref="AccountModal">
        <template v-slot:header>
          <!--          <div class="modal-header py-2 bg-primary">-->
          <!--            <h5 class="modal-title text-white w-100 text-center ps-4 ">Account needed</h5>-->
          <!--            <button type="button" class="btn-close" @click="$refs.AccountModal.hideModal()" aria-label="Close"></button>-->
          <!--          </div>-->
          <div></div>
        </template>
        <template v-slot:default>
          <page-tabs ref="accountPageTabs">
            <template #pageOne>

              <div class="modal-body position-relative pt-4">
                <button
                    type="button"
                    class="btn position-absolute top-0 end-0 m-2 p-2 text-dark fs-4 lh-1 border-0 bg-transparent"
                    @click="$refs.AccountModal.hideModal()"
                    aria-label="Close"
                >
                  <i class="bi bi-x-lg" aria-hidden="true"></i>
                </button>
                <div class="pt-2 px-1">
                  <div class="justify-content-center d-flex flex-column align-items-center">
                    <img src="@/Images/demologo.png" alt="logo" class="img-fluid"
                         style="width: 20vw; max-width: 100px;"/>
                  </div>
                  <p class="text-center "  style="font-size: 17px">Log in to
                    {{ loginReason }}</p>
                </div>
                <div>
                  <form @submit.prevent="login">
                    <div class="form-group mx-auto">
                      <label class="form-label w-100">
                        Email
                        <input type="text" class="form-control rounded-1" v-model="username"/>
                      </label>
                      <label class="form-label w-100">
                        Password
                        <input type="password" class="form-control rounded-1" v-model="password"/>
                      </label>
                      <button class="btn-primary btn w-100 mt-1" type="submit">Log In</button>
                      <div>
                        <p class="text-center mt-3">
                          Don't have an account? <a class="text-decoration-underline text-typewater force-hover" @click="$refs.accountPageTabs.tabNumber++">Register</a>
                        </p>
                      </div>
                    </div>
                  </form>
                </div>
              </div>
            </template>
            <template v-slot:pageTwo>
              <div class="modal-body position-relative pt-4">
                <button
                    type="button"
                    class="btn position-absolute top-0 end-0 m-2 p-2 text-dark fs-4 lh-1 border-0 bg-transparent"
                    @click="$refs.AccountModal.hideModal()"
                    aria-label="Close"
                >
                  <i class="bi bi-x-lg" aria-hidden="true"></i>
                </button>
                <div class="pt-2 px-1">
                  <div class="justify-content-center d-flex flex-column align-items-center">
                    <img src="@/Images/demologo.png" alt="logo" class="img-fluid"
                         style="width: 20vw; max-width: 100px;"/>
                  </div>
                  <p class="text-center " style="font-size: 17px">Register for an account</p>
                </div>
                <div>
                  <form @submit.prevent="register">
                    <div class="form-group mx-auto">
                      <label class="form-label w-100">
                        Email
                        <input type="text" class="form-control rounded-1" v-model="username"/>
                      </label>
                      <label class="form-label w-100">
                        Password
                        <input type="password" class="form-control rounded-1" v-model="password"/>
                      </label>
                      <label class="form-label w-100">
                        Confirm Password
                        <input type="password" class="form-control rounded-1" v-model="confirmPassword"/>
                      </label>
                      <div>
                        <ul v-if="errorMessages.length" class="text-danger ps-1">
                          <li style="list-style-type: none" v-for="(error, index) in errorMessages" :key="index">
                            {{ error }}
                          </li>
                        </ul>
                      </div>
                      <button class="btn-primary btn w-100 mt-1" type="submit">Register</button>
                      <div>
                        <p class="text-center mt-3">
                          Already have an account? <a class="text-decoration-underline text-typewater force-hover" @click="$refs.accountPageTabs.tabNumber--">Log in</a>
                        </p>
                      </div>
                    </div>
                  </form>
                </div>
              </div>
            </template>
            <template #pageThree>
              <div class="modal-body position-relative pt-4">
                <button
                    type="button"
                    class="btn position-absolute top-0 end-0 m-2 p-2 text-dark fs-4 lh-1 border-0 bg-transparent"
                    @click="$refs.AccountModal.hideModal()"
                    aria-label="Close"
                >
                  <i class="bi bi-x-lg" aria-hidden="true"></i>
                </button>
                <div class="pt-2 px-1">
                  <!--                  <div class="justify-content-center d-flex flex-column align-items-center">-->
                  <!--                    <img src="@/Images/demologo.png" alt="logo" class="img-fluid"-->
                  <!--                         style="width: 20vw; max-width: 100px;"/>-->
                  <!--                  </div>-->
                  <!--                  <p class="text-center " style="font-size: 17px">Add game info and a contact method to enable trading.</p>-->
                  <form @submit.prevent="setProfileDetails">
                    <div class="form-group mx-auto">
                      <!-- Always required game fields -->
                      <label class="form-label w-100">
                        Trade Hub Username <span class="text-danger">*</span>
                        <input required type="text" v-model="user.displayName" class="form-control rounded-1"/>
                      </label>

                      <label class="form-label w-100">
                        Pokemon GO Friendship Code <span class="text-danger">*</span>
                        <input required type="text"
                               v-model="user.friendshipCode" class="form-control rounded-1"/>
                      </label>

                      <!-- Social handles: at least 1 required -->
                      <div class="border rounded-1 p-2 p-sm-3 mt-2 mb-3 bg-light-subtle">
                        <div class="d-flex justify-content-between align-items-baseline flex-wrap gap-1">
                          <span class="fw-semibold small">
                            Social Contact <span class="text-typewater">*</span>
                          </span>
                          <span class="badge text-bg-secondary fw-normal">At least 1 required for trading</span>
                        </div>
                        <div class="form-text mt-1 mb-2">
                          Needed so other players can message you to coordinate trades.
                        </div>

                        <label  class="form-label w-100">
                          Discord Handle
                          <input type="text" v-model="user.socialMedia.discord" class="form-control rounded-1"/>
                        </label>

                        <label class="form-label w-100 mb-0">
                          Reddit Username
                          <input type="text" v-model="user.socialMedia.reddit" class="form-control rounded-1"/>
                        </label>

                      </div>
                      <ul v-if="errorMessages.length" class="text-danger ps-1">
                        <li style="list-style-type: none; " v-for="(error, index) in errorMessages" :key="index">
                          {{ error }}
                        </li>
                      </ul>
                      <button class="btn-primary rounded-1 btn w-100 mt-1" type="submit">Save Profile</button>
                      <button class="btn-secondary rounded-1 btn w-100 mt-1" @click="$refs.AccountModal.hideModal()" type="submit">Continue Later</button>
                    </div>
                  </form>
                </div>
              </div>
            </template>
            <template v-slot:pageFour>
              <div class="modal-body position-relative pt-4">
                <button
                    type="button"
                    class="btn position-absolute top-0 end-0 m-2 p-2 text-dark fs-4 lh-1 border-0 bg-transparent"
                    @click="$refs.AccountModal.hideModal()"
                    aria-label="Close"
                >
                  <i class="bi bi-x-lg" aria-hidden="true"></i>
                </button>
                <div class="pt-2 px-1">
                  <div class="justify-content-center d-flex flex-column align-items-center">
                    <i class="bi bi-exclamation-triangle text-danger" style="font-size: 50px;"></i>
                  </div>
                  <p class="text-center fw-semibold mb-1" style="font-size: 20px">Are you sure you want to remove your socials?</p>
                  <p class="text-center text-danger">Your trade cards will be unlisted and your offers will be canceled</p>
                </div>
                <div class="">
                  <button class="btn-danger text-white rounded-1 btn w-100 mt-1" @click="handleRemovingSocials" >Yes, Delete my socials and remove my trade cards</button>
                  <button class="btn-secondary rounded-1 btn w-100 mt-1" @click="$refs.accountPageTabs.tabNumber = 3" type="submit">Cancel</button>

                </div>
              </div>
            </template>
          </page-tabs>
        </template>
        <template v-slot:footer>

        </template>
      </modal-container>
    </teleport>
  </div>
</template>

<style scoped>

</style>