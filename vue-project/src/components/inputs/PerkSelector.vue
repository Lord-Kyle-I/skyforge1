<script>
import ItemCollection from "@/models/ItemCollection.js";
import Build from "@/models/Build.js";

export default {
  name: "PerkSelector",

  data() {
    return {
      collection: ItemCollection.prototype.allItems,
      maxPerksReached: false
    }
  },

  props: {
    level: {type: Number, required: true},
    build: {type: Build, required: true}
  },

  methods: {
    addPerk(item) {
      if(this.build.perks.items.length < this.level - 1) {
        this.build.perks.add(item.raw)
      } else {
        this.maxPerksReached=true
      }
    },
    deletePerk(item) {
      this.build.perks.delete(item)
    }
  },
}
</script>

<template>
  <v-autocomplete
      :items="collection.perks"
      prepend-inner-icon="$search"
      item-title="name"
      auto-select-first
      placeholder="Enter a perk"
      variant="outlined"
      menu-icon=""
      item-value="name"
      hint="Enter the name of a perk"
      @item:added="addPerk"
  >
  </v-autocomplete>
  <v-alert
      v-model="maxPerksReached"
      :timeout="5000"
      timer="bottom"
      text="Your max number of perks has been reached!"
      type="error"
      variant="tonal"
      closable
  ></v-alert>
  <v-container class="py-3">
    <v-card elevation="0">
      <v-list v-if="build.perks.items.length > 0"  min-height="200px">
        <v-hover
            v-for="perk in build.perks.items"
        >
          <template v-slot:default="{ isHovering, props }">
            <v-list-item
                :key="perk.name"
                :class="isHovering ? 'bg-list-active' : ''"
                v-bind="props"
            >
              <template v-slot:title>
                {{ perk.name }}
              </template>
              <template v-slot:append>
                <v-list-item-action v-if="isHovering">
                  <v-icon-btn icon="$delete" @click="deletePerk" :class="isHovering ? 'bg-list-active' : ''"></v-icon-btn>
                </v-list-item-action>
              </template>
            </v-list-item>
          </template>
        </v-hover>
      </v-list>
      <v-card-title v-else>No perks yet.</v-card-title>
    </v-card>

  </v-container>
</template>

<style scoped>
  .bg-list-active {
    transition: 300ms;
    background-color: #424242;
  }
</style>