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
import PerkSelector from "@/components/inputs/PerkSelector.vue";
import BuildCard from "@/components/utils/BuildCard.vue";
import Margin from "@/components/utils/SectionMargin.vue";
import BuildCollection from "@/models/BuildCollection.js";
import {useRouter} from "vue-router";
import {useRules} from "vuetify/framework";

export default {
  name: "BuilderView",
  components: {
    Margin,
    BuildCard, PerkSelector, InventorySelector, StatSelector, ItemSearch, DataCard, BuildStep, FullLayout},


  setup() {
    const router = useRouter()
    const rules = useRules()
    return {
      router,
      rules
    }
  },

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
      build: new Build(),
      displayBanner: true,
    }
  },

  methods: {
    clearForm() {
      setTimeout(async () => {
        this.$refs.form.reset()
        scrollTo({behavior: 'smooth', top})
        this.build = new Build()
      }, 30)
    },
    async submitForm() {
      const result = await this.$refs.form.validate()
      if(result.valid) {
        BuildCollection.addBuild(this.build).then(() => {
          this.router.push({name: 'community'})
        })
      } else {
        scrollTo({behavior: 'smooth', top})
        this.panel = 0
      }
    }
  },


  computed: {
    statBreakdown() {
      return `Level: ${this.build.level}, Stamina: ${this.build.stamina}, Health: ${this.build.health}, Magicka: ${this.build.magicka}`
    },
    inventoryBreakdown() {
      const slotsRemaining = 6 - this.getSize
      return `${slotsRemaining} inventory slots remaining`
    },
    perksBreakdown() {
      const perkAllocationsRemaining = this.build.level - 1 - this.build.perks.items.length
      return `${perkAllocationsRemaining} perk allocations remaining`
    },
    getSize() {
      return this.build.inventory.size()
    }
  },
}
</script>

<template>
  <full-layout id="page">
    <template #banner>
      <v-banner
          :sticky="true"
          position="sticky"
          lines="one"
          :class="displayBanner ? '' : 'd-none'"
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
          <v-icon-btn icon="$close" @click="displayBanner = false">
            <v-icon></v-icon>
          </v-icon-btn>
        </template>
      </v-banner>
    </template>
    <div>
      <v-form validate-on="lazy invalid-input" @submit.prevent="submitForm" ref="form">
        <v-expansion-panels variant="popout" v-model="panel">
        <build-step
            title="Stats"
            :info="statBreakdown"
            :index = 0
            :panel = panel
        >
          <template #instructions>
            <v-expand-transition>
              <v-card
                  v-show="panel === 0"
                  width="100%"
                  class="pa-3"
              >
                <v-card-title>Build Creator</v-card-title>

                <v-card-subtitle class='text-wrap' ><v-highlight class="line-margin"
                                                                 text="This build creator allows you to plan your builds in advance of starting your next Skyrim playthrough.
                  Feel free to also use it for your current playthroughs as well! First, you will need to enter the name for your character and the stats
                  you desire to achieve with them. You'll be able to find the build you've created on the build library by that name after you save it. After you choose your stats
                  and name, you'll be able to select some items for your character. The slots you'll be able to fill include four armor slots and two weapon
                  and/or spell slots. To get an idea of which items to choose for your character, visit our item library which includes descriptions for perks, as well.
                  After you select your items, you can add however many perks you'd like for your character as long as you have perk allocations available.
                  For example, if you were level 5, then you would have 4 perk allocations available. Anyways, have fun, and be creative"
                                                                 query="You'll be able to find the build you've created on the build library by that name after you save it"
                                                                 tag="p"
                ></v-highlight></v-card-subtitle>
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
                    v-model="build.name"
                    :rules="[rules.required('Your build must have a name!')]"
                ></v-text-field>
              </v-col>
            </v-row>
            <stat-selector variant="underlined" :build="this.build"></stat-selector>
          </template>
        </build-step>
        <build-step
            title="Inventory"
            :info="inventoryBreakdown"
            :index = 1
            :panel = panel
        >
          <template #default>
            <inventory-selector variant="underlined" :build="this.build"></inventory-selector>
          </template>
        </build-step>
        <build-step
            title="Perks"
            :info="perksBreakdown"
            :index = 2
            :panel = panel
        >
          <template #default>
            <perk-selector :level="build.level" :build="this.build"></perk-selector>
          </template>
        </build-step>
      </v-expansion-panels>
        <margin></margin>
        <v-card class="rounded-md">
          <template #title>
            <h3 class="text-display-medium ps-md-5 font-italic">Preview</h3>
          </template>
          <build-card :build="build" classes="mb-7"></build-card>
          <template #actions>
            <v-dialog max-width="500">
              <template v-slot:activator="{ props: activatorProps }">
                <v-btn class="ms-md-5" variant="tonal" v-bind="activatorProps">
                  Clear build
                </v-btn>
              </template>

              <template v-slot:default="{ isActive }">
                <v-card title="Dialog">
                  <v-card-text>
                    Are you sure you want to clear your build? All form inputs will be cleared.
                  </v-card-text>

                  <v-card-actions>
                    <v-spacer></v-spacer>
                    <v-btn
                        text="Cancel Clear"
                        variant="outlined"
                        @click="isActive.value = false"
                    ></v-btn>
                    <v-btn
                        variant="flat"
                        color="red"
                        text="Confirm Clear"
                        @click="isActive.value = false; clearForm()"
                    ></v-btn>
                  </v-card-actions>
                </v-card>
              </template>
            </v-dialog>
            <v-btn variant="flat" color="primary" type="submit">
              Save build
            </v-btn>
          </template>
        </v-card>
      </v-form>
    </div>
  </full-layout>
</template>

<style scoped>
  .line-margin {
    line-height: 2em;
  }


</style>