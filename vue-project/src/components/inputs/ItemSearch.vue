<script>
export default {
  name: "ItemSearch",


  props: {
    title: {type: String},
    items: {type: Array, required: true},
    variant: {required: false},
  },


  methods: {
    addItem(item) {
      console.log('hello')
      this.$emit('addItem', item)
    },
    deleteItem(item) {
      this.$emit('deleteItem', item)
    }
  }
}
</script>

<template>
  <v-row>
    <v-col>
      <h5 class="text-label-medium" v-if="title">{{ title }}</h5>
      <v-select v-slot:menu-header="{ search }"
                :items="items"
                item-title="name"
                item-value="name"
                :variant="variant"
                @item:added="addItem"
                @item:removed="deleteItem"
      >
        <v-text-field
            class="pa-2 text-accent"
            prepend-inner-icon="$search"
            v-model="search.value"
            hint="Search for an item"
        ></v-text-field>
      </v-select>
    </v-col>
  </v-row>

</template>

<style scoped>

</style>