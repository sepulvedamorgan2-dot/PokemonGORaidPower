<script>

import ModalContainer from "@/Components/Universal/Modal/ModalContainer.vue";
import PageTabs from "@/Components/TradePageComponents/PageTabs.vue";
import {Offer} from "@/models/Offer.js";
import PokemonTradeImage from "@/Components/TradePageComponents/PokemonTradeImage.vue";

export default {
  name: "ConfirmActionModal",
  components: {
    PokemonTradeImage,
    PageTabs,
    ModalContainer,
  },
  data: function () {
    return {
      action: null,
    }
  },
  props: {
    itemToEmit: {type: Object, required: false, default: null},
    title: {type: String, required: false, default: 'Confirm Action'},
    bodyPrimaryText: {type: String, required: false, default: 'Are you sure you want to perform this action?'},
    bodySecondaryText: {type: String, required: false, default: 'This action cannot be undone.'},
    cancelText: {type: String, required: false, default: null},
    confirmText: {type: String, required: false, default: null},
  },
  methods: {
    openModal(action) {
      this.action = action;
      this.$refs.ConfirmActionModal.openModal()
    },

  },
}
</script>

<template>
  <div >
    <teleport to="#app">
      <modal-container ref="ConfirmActionModal">
        <template v-slot:header>
          <div class="modal-header bg-primary">
            <h5 class="modal-title text-white w-100 text-center ps-4 py-0 fs-4 ">{{title}}</h5>
            <button type="button" class="btn-close" @click="$refs.ConfirmActionModal.hideModal()"
                    aria-label="Close"></button>
          </div>
          <div></div>
        </template>
        <template v-slot:default>
          <div class="modal-body">
            <div>
              <h5 class="text-center fw-semibold">{{bodyPrimaryText}}</h5>
              <p class="text-center pt-2 mb-0">{{bodySecondaryText}}</p>
            </div>

          </div>
        </template>
        <template v-slot:footer>
          <div class="modal-footer bg-primary-subtle flex-nowrap gap-1">
            <button
                type="button"
                class="btn btn-outline-primary w-50 m-0 rounded-3"
                @click="$refs.ConfirmActionModal.hideModal()"
            >
              Cancel

            </button>
            <button
                type="button"
                class="btn btn-primary  w-50 m-0 rounded-3"

                @click="action(); $refs.ConfirmActionModal.hideModal()"
            >
              Confirm

            </button>
          </div>
        </template>


      </modal-container>
    </teleport>
  </div>
</template>

<style scoped>

</style>