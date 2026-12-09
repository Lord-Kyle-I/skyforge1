<script>
import FullLayout from "@/components/layouts/FullLayout.vue";
import BuildStep from "@/components/utils/BuildStep.vue";
import DataCard from "@/components/utils/DataCard.vue";
import {nextTick} from "vue";
import ItemSearch from "@/components/inputs/ItemSearch.vue";
import StatSelector from "@/components/inputs/StatSelector.vue";
import ItemCollection from "@/models/ItemCollection.js";
import Build from "@/models/Build.js";
import InventorySelector from "@/components/inputs/InventorySelector.vue";

export default {
  name: "BuilderView",
  components: {InventorySelector, StatSelector, ItemSearch, DataCard, BuildStep, FullLayout},


  async created() {
    nextTick().then(() => {
      setTimeout(() => {
        this.panel = 0
      }, 100)
    })
  },


  data () {
    return {
      panel: null,
      collection: ItemCollection.prototype.allItems,
      build: new Build()
    }
  },

  methods: {
    updateInventory(inventory) {
      this.build.inventory = inventory
    },
    updateStats({level, stamina, health, magicka}) {
      this.build.level = level
      this.build.stamina = stamina
      this.build.health = health
      this.build.magicka = magicka
    }
  }
}
</script>

<template>
  <full-layout id="page">
    <template #banner>
      <v-banner
          :sticky="true"
          position="sticky"
          lines="one"
      >
        <template v-slot:text>
            <span class="text-info">
              Explore items to incorporate in your build with our item library.
            </span>
        </template>
        <template v-slot:actions>
          <v-btn nav :to="{name: 'items'}" class="me-5">
            Go to library
          </v-btn>
          <v-icon-btn icon="$close">
            <v-icon></v-icon>
          </v-icon-btn>
        </template>
      </v-banner>
    </template>
    <div>
      <v-expansion-panels variant="popout" v-model="panel">
        <build-step
            title="click me click me!"
            info="hello4"
            :index = 0
            :panel = panel
        >
          <template #instructions>
            <v-expand-transition>
              <v-card
                  v-show="panel === 0"
                  width="100%"
              >
                <v-card-title>"click me click me!"</v-card-title>
                <v-card-subtitle>"hello2"</v-card-subtitle>
              </v-card>
            </v-expand-transition>
          </template>
          <template #default>
            <v-row>
              <v-col cols="12" md="4">
                <h5 class="text-label-medium">Build name</h5>
                <v-text-field
                    :counter="20"
                    label="Name"
                    height="10px"
                    variant="underlined"
                    required
                ></v-text-field>
              </v-col>
            </v-row>
            <stat-selector variant="underlined" @stat-change="updateStats"></stat-selector>
          </template>
        </build-step>
        <build-step
            title="hello3"
            info="hello4"
            :index = 1
            :panel = panel
        >
          <template #default>
            <inventory-selector variant="underlined" @inventory-change="updateInventory"></inventory-selector>
          </template>
        </build-step>
        <build-step
            title="hello3"
            info="hello4"
            :index = 2
            :panel = panel
        >
          <template #default>
            <v-autocomplete
                :items="collection.perks"
                prepend-inner-icon="$search"
                item-title="name"
                auto-select-first
                placeholder="Enter a perk"
                variant="outlined"
                menu-icon=""
                item-value="name"
            >

            </v-autocomplete>
            <v-card>
              <v-list
                  :items="collection.perks"
                  item-title="name"
                  item-value="name"

              >
<!--                @click:select=-->
              </v-list>
            </v-card>
          </template>
        </build-step>
      </v-expansion-panels>
    </div>
  </full-layout>
</template>

<style scoped>

</style>