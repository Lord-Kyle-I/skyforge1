<script>
import ItemCollection from "@/models/ItemCollection.js";
import ItemTable from "@/components/utils/ItemTable.vue";
import {Weapon} from "@/models/items.js";

export default {
  name: "WeaponsTable",
  components: {ItemTable},

  data() {
    return {
      headers: [
        {title: 'Weapon Name', key: 'name', align: 'start'} ,
        {title: 'Damage', key: 'damage', align: 'middle'},
        {title: 'Encumbrance', key: 'damage', align: 'middle'},
        {title: 'Value', key: 'damage', align: 'middle'},
      ]
    }
  },

  props: {
    items: {type: ItemCollection, required: true},
    search: {type: String, required: true},
  },

  computed: {
    filteredItems() {
      return this.items.filterBy(Weapon.prototype)
    }
  }
}
</script>

<template>
  <item-table :search="search" :items="filteredItems" :headers="headers"></item-table>
</template>

<style scoped>

</style>