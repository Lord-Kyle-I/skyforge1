<script>
import ItemCollection from "@/models/ItemCollection.js";

export default {
  name: "ItemTable",

  props: {
    headers: {type: Array, required: true},
    items: {type: ItemCollection, required: true},
    search: {type: String, required: true},
  },
}
</script>

<template>
  <v-data-table
      :filter-keys="['name']"
      :headers="headers"
      :item="items"
      :search="search"
      item-value="name"
  ></v-data-table>
</template>

<style scoped>

</style>