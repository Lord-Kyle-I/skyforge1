<script>
import FullLayout from "@/components/layouts/FullLayout.vue";
import DataCard from "@/components/utils/DataCard.vue";
import ItemCollection from "@/models/ItemCollection.js";
import WeaponTable from "@/components/utils/WeaponTable.vue";
import ArmorTable from "@/components/utils/ArmorTable.vue";
import SpellsTable from "@/components/utils/SpellsTable.vue";


export default {
  name: "ItemView",

  components: {
    SpellsTable,
    ArmorTable,
    DataCard,
    FullLayout,
    WeaponTable
  },

  created() {
    this.collection = ItemCollection.prototype.allItems
    this.items = this.collection.weapons
  },

  data() {
    return {
      searchKey: '',
      itemKey: "weapons",
      collection: null,
      items: []
    }
  },

  watch: {
    itemKey(key) {
      switch(key){
        case "weapons":
          this.items = this.collection.weapons
          break
        case "armor" :
          this.items = this.collection.armor
          break
        case "spells" :
          this.items = this.collection.spells
          break
        default:
          this.items = []
          break
      }
    }
  }
}
</script>

<template>
  <full-layout>
    <div>
      <data-card
          title="Item Library"
          title-size="text-display-small"
          card-classes="bg-transparent"
          subtitle="Explore our catalog of indexed items from Skyrim."
          priority
          compact
      ></data-card>
    </div>
    <div>
      <v-row gap="10px">
        <v-col cols="12" md="8">
          <v-btn-toggle v-model="itemKey" class="d-flex flex-row" mandatory rounded="0">
            <v-btn value="weapons" class="flex-grow-1">
              Weapons
            </v-btn>
            <v-btn value="armor" class="flex-grow-1">
              Armor
            </v-btn>
            <v-btn value="spells" class="flex-grow-1">
              Spells
            </v-btn>
          </v-btn-toggle>
        </v-col>
        <v-col cols="12" md="4">
          <v-text-field
              density="compact"
              single-line
              hide-details
              label="Search"
              append-inner-icon=$search
              v-model="searchKey"
          ></v-text-field>
        </v-col>
      </v-row>
    </div>
    <div v-if="itemKey === 'weapons'">
      <weapon-table
          :search = searchKey
          :items = items
      ></weapon-table>
    </div>
    <div v-else-if="itemKey === 'armor'">
      <armor-table
          :search = searchKey
          :items = items
      ></armor-table>
    </div>
    <div v-else>
      <spells-table
          :search = searchKey
          :items = items
      ></spells-table>
    </div>
  </full-layout>
</template>

<style scoped>

</style>