<script>
import ItemSearch from "@/components/inputs/ItemSearch.vue";
import ItemCollection from "@/models/ItemCollection.js";

export default {
  name: "InventorySelector",
  components: {ItemSearch},

  data() {
    return {
      collection: ItemCollection.prototype.allItems,
      inventory: new ItemCollection()
    }
  },

  props: {
    variant: {required: false}
  },

  methods: {
    addItem(item) {
      console.log('hello2')
        this.inventory.add(item)
        this.$emit('inventoryChange', this.inventory)
    },
    deleteItem(item) {
        this.inventory.delete(item)
        this.$emit('inventoryChange', this.inventory)
    }
  }

}
</script>

<template>
  <item-search title="Hand slot 1" :items="[].concat(collection.weapons, collection.spells)"
               :variant="variant" @add-item="addItem" @delete-item="deleteItem"
  ></item-search>
  <item-search title="Hand slot 2" :items="[].concat(collection.weapons, collection.spells)"
               :variant="variant" @add-item="addItem" @delete-item="deleteItem"
  ></item-search>
  <item-search title="Armor slot 1" :items="collection.armor" :variant="variant"
               @add-item="addItem" @delete-item="deleteItem" ></item-search>
  <item-search title="Armor slot 2" :items="collection.armor" :variant="variant"
               @add-item="addItem" @delete-item="deleteItem" ></item-search>
  <item-search title="Armor slot 3" :items="collection.armor" :variant="variant"
               @add-item="addItem" @delete-item="deleteItem" ></item-search>
  <item-search title="Armor slot 4" :items="collection.armor" :variant="variant"
               @add-item="addItem" @delete-item="deleteItem" ></item-search>
</template>

<style scoped>

</style>