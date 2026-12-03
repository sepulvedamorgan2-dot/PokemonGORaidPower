<script>

import ModalContainer from "@/Components/Universal/Modal/ModalContainer.vue";
import PageTabs from "@/Components/TradePageComponents/PageTabs.vue";
import PokemonTradeImage from "@/Components/TradePageComponents/PokemonTradeImage.vue";
import ConfirmActionModal from "@/Components/Universal/Modal/ConfirmActionModal.vue";

export default {
  name: "ConfirmDeleteModal",
  extends: ConfirmActionModal,
  methods: {
    //override the openModal method to set the action and open the modal
    openModal(action) {
      this.action = action;
      this.$refs.ConfirmDeleteModal.openModal()
    },

  },
}
</script>

<template>
  <div>
    <teleport to="#app">
      <modal-container ref="ConfirmDeleteModal">
        <template v-slot:header>
          <div class="modal-header bg-primary">
            <h5 class="modal-title text-white w-100 text-center ps-4 py-0 fs-4 ">
              {{ title ? title : 'Confirm Delete' }}</h5>
            <button type="button" class="btn-close" @click="$refs.ConfirmDeleteModal.hideModal()"
                    aria-label="Close"></button>
          </div>
          <div></div>
        </template>
        <template v-slot:default>
          <div class="modal-body">
            <slot>
              <div class="px-sm-5">
                <h5 class="text-center fw-semibold">
                  {{ bodyPrimaryText ? bodyPrimaryText : 'Are you sure you want to delete this?' }}</h5>
                <p class="text-center pt-2 mb-0">
                  {{ bodySecondaryText ? bodySecondaryText : 'This action cannot be undone.' }}</p>
              </div>
            </slot>
          </div>
        </template>
        <template v-slot:footer>
          <div class="modal-footer bg-primary-subtle flex-nowrap gap-1">
            <button
                type="button"
                class="btn btn-outline-primary w-50 m-0 rounded-3"
                @click="$refs.ConfirmDeleteModal.hideModal()"
            >
              {{ cancelText ? cancelText : 'Cancel' }}

            </button>
            <button
                type="button"
                class="btn btn-danger text-white w-50 m-0 rounded-3"
                @click="action(); $refs.ConfirmDeleteModal.hideModal()"
            >
              {{ confirmText ? confirmText : 'Confirm' }}

            </button>
          </div>
        </template>


      </modal-container>
    </teleport>
  </div>
</template>

<style scoped>

</style>