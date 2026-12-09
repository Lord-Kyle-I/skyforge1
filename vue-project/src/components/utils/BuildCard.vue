<script>
import Build from "@/models/Build.js";

export default {
  name: "Build",

  props: {
    build: {type: Build, required: true},
    condensed: {type: Boolean}
  },

  computed: {
    buildStats() {
      return "LEVEL: " + this.build.level + "STAMINA: " + this.build.stamina + " HEALTH: " + this.build.health  + " MAGICKA: " + this.build.magicka
    },
  }

}
</script>

<template>
    <v-card v-if="!condensed">
      <template #prepend>
        <v-icon icon="$sword"></v-icon>
      </template>
      <template #title>
        <v-card-title>{{ build.name }}</v-card-title>
      </template>
      <template #subtitle>
        <v-card-subtitle>{{ buildStats }}</v-card-subtitle>
      </template>
      <template #text>
        <v-divider></v-divider>
        <span>Inventory</span>
        <v-list v-for="item in build.inventory.items" :key="item.name"></v-list>
        <v-divider></v-divider>
        <span>Perks</span>
        <v-list v-for="item in build.perks.items" :key="item.name"></v-list>
      </template>
    </v-card>
    <v-card v-else>
      <template #prepend>
        <v-icon icon="$sword"></v-icon>
      </template>
      <template #title>
        <v-card-title>{{ build.name }}</v-card-title>
      </template>
      <template #subtitle>
        <v-card-subtitle>{{ buildStats }}</v-card-subtitle>
      </template>
    </v-card>

</template>

<style scoped>

</style>