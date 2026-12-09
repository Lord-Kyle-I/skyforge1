<script>
import Build from "@/models/Build.js";

export default {
  name: "BuildCard",

  props: {
    build: {type: Build, required: true},
    condensed: {type: Boolean},
    classes: {type: String},
  },

  computed: {
    buildStats() {
      return "LEVEL: " + this.build.level + " | STAMINA: " + this.build.stamina + " | HEALTH: " + this.build.health  + " | MAGICKA: " + this.build.magicka
    },

    getSizeInventory() {
      return this.build.inventory.size()
    },

    getSizePerks() {
      return this.build.perks.size()
    }
  }

}
</script>

<template>
    <v-card v-if="!condensed" height="100%" max-width="800px" class="mx-auto" elevation="3" :class="classes">
      <template #prepend>
        <v-icon icon="$sword" size="50" class="text-tertiary"></v-icon>
      </template>
      <template #title>
        <v-container min-height="50">
          <v-card-title class="text-truncate">{{ build.name }}</v-card-title>
        </v-container>
      </template>
      <template #subtitle>
        <v-container min-height="50">
          <v-card-subtitle class="text-wrap">{{ buildStats }}</v-card-subtitle>
        </v-container>
      </template>
      <template #text>
        <v-divider class="mb-3"></v-divider>
        <span class="text-title-large">Inventory</span>
        <v-list min-height="100px" v-if="getSizeInventory > 0">
          <v-list-item v-for="item in build.inventory.filledItems()" :key="item.name">
            <span>{{item.name}}</span>
          </v-list-item>
        </v-list>
        <v-container v-else min-height="100px" class="justify-items-center">
          <p class="text-title-medium">There are no selected items in this build!</p>
        </v-container>
        <v-divider class="mb-3"></v-divider>
        <span class="text-title-large">Perks</span>
        <v-list min-height="100px"  v-if="getSizePerks > 0">
          <v-list-item v-for="item in build.perks.filledItems()" :key="item.name">
            <span>{{item.name}}</span>
          </v-list-item>
        </v-list>
        <v-container v-else min-height="100px" class="justify-items-center">
          <p class="text-title-medium">There are no selected perks in this build!</p>
        </v-container>
      </template>
    </v-card>
    <v-hover v-else>
      <template v-slot:default="{ isHovering, props }">
        <v-card max-width="400" v-bind="props" :elevation="isHovering ? 20 : 0" :class="isHovering ? 'bg-white' : 0" class="user-clickable">
          <template #prepend>
            <v-icon icon="$sword" size="50" class="text-tertiary"></v-icon>
          </template>
          <template #title>
            <v-container height="50">
              <v-card-title class="text-truncate user-select-none">{{ build.name }}</v-card-title>
            </v-container>
          </template>
          <template #subtitle>
            <v-container height="50">
              <v-card-subtitle class="text-wrap user-select-none">{{ buildStats }}</v-card-subtitle>
            </v-container>
          </template>
        </v-card>
      </template>
    </v-hover>


</template>

<style scoped lang="scss">
  @use '@/scss/styles';
</style>