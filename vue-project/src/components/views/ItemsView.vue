<script>
import FullLayout from "@/components/layouts/FullLayout.vue";
import DataCard from "@/components/utils/DataCard.vue";
import ItemCollection from "@/models/ItemCollection.js";

export default {
  name: "ItemView",

  components: {
    DataCard,
    FullLayout,
  },

  data() {
    return {
      searchKey: '',
      itemKey: undefined,
      items: new ItemCollection()
    }
  },

  methods: {

  },
}
</script>

<template>
  <full-layout>
    <template #content>
      <data-card
          title="Item Library"
          title-size="text-display-small"
          card-classes="bg-transparent"
          subtitle="Explore our catalog of indexed items from Skyrim."
          priority
          compact
      ></data-card>
      <v-row gap="10px">
        <v-col cols="12" md="8">
          <v-btn-toggle v-model="itemKey" class="d-flex flex-row"  rounded="0">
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
              @click:append-inner=""
          ></v-text-field>
        </v-col>
      </v-row>
    </template>
  </full-layout>
</template>

<style scoped>

</style>