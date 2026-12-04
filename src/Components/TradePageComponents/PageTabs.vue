<script>
  let counter = 1;
  export default{
    name: 'PageTabs',
        data: function () {
      return {
        id: "pageTab" + counter++,
        tabNumber: 1,

      }
    },
    props: {
      tabArray: {Type: Array, required: false, default: null},
    },

  }
</script>

<template>
  <div ref="pageTabs">
    <div v-if="tabArray" class="row g-1 pt-2">
      <div v-for="tab in tabArray" v-on:click="tabNumber = tabArray.indexOf(tab) + 1" class="col-6 col-sm-4" :class="tabArray.indexOf(tab) + 1 > 1 && ((tabArray.indexOf(tab) + 1) % 2 !== 0  )? 'col-12 col-sm-4':''">
        <button
                :class="{'btn btn-primary w-100 h-100 rounded-1': tabNumber === tabArray.indexOf(tab) + 1,
                    'btn btn-outline-primary w-100 h-100 rounded-1': tabNumber !== tabArray.indexOf(tab) + 1}

">
          {{ tab }}
        </button>
      </div>
    </div>
  <div v-show="tabNumber=== 1">
    <slot  name="pageOne">

    </slot>
  </div>

    <div v-if="tabNumber === 2">
      <slot name="pageTwo">

      </slot>
    </div>
    <div v-if="tabNumber === 3">
      <slot name="pageThree">

      </slot>
    </div>
    <div v-if="tabNumber === 4">
      <slot name="pageFour">

      </slot>
    </div>
    <div v-show="tabNumber === 5">
      <slot name="pageFive">

      </slot>
    </div>

  </div>
</template>

<style scoped>

</style>