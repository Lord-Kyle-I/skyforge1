<script>
import ItemSearch from "@/components/inputs/ItemSearch.vue";
import ItemCollection from "@/models/ItemCollection.js";
import Build from "@/models/Build.js";

export default {
  name: "InventorySelector",
  components: {ItemSearch},

  data() {
    return {
      collection: ItemCollection.prototype.allItems,
    }
  },

  methods: {
    addItem(item, index) {
      this.build.inventory.items[index] = item
    },
    deleteItem(index) {
      this.build.inventory.items[index] = ''
    },
  },

  props: {
    variant: {required: false},
    build: {type: Build, required: true}
  },
}
</script>

<template>
  <item-search title="Hand slot 1" :items="[].concat(collection.weapons, collection.spells)"
               :variant="variant"  :inventory="build.inventory" :index="0" :build="build"
               @item-select="addItem" @item-unselect="deleteItem"></item-search>
  <item-search title="Hand slot 2" :items="[].concat(collection.weapons, collection.spells)"
               :variant="variant"  :inventory="build.inventory" :index="1" :build="build"
               @item-select="addItem" @item-unselect="deleteItem"></item-search>
  <item-search title="Armor slot 1" :items="collection.armor" :variant="variant" :inventory="build.inventory" :index="2"
               @item-select="addItem" @item-unselect="deleteItem" :build="build"></item-search>
  <item-search title="Armor slot 2" :items="collection.armor" :variant="variant" :inventory="build.inventory" :index="3"
               @item-select="addItem" @item-unselect="deleteItem" :build="build"></item-search>
  <item-search title="Armor slot 3" :items="collection.armor" :variant="variant" :inventory="build.inventory" :index="4"
               @item-select="addItem" @item-unselect="deleteItem" :build="build"></item-search>
  <item-search title="Armor slot 4" :items="collection.armor" :variant="variant" :inventory="build.inventory" :index="5"
               @item-select="addItem" @item-unselect="deleteItem" :build="build"></item-search>
</template>

<style scoped>

</style>