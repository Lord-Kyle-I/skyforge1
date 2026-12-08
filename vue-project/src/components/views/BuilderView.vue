<script>
import FullLayout from "@/components/layouts/FullLayout.vue";
import BuildStep from "@/components/utils/BuildStep.vue";
import DataCard from "@/components/utils/DataCard.vue";
import {useGoTo} from "vuetify/dist/vuetify.js";
import {nextTick} from "vue";
import ItemSearch from "@/components/inputs/ItemSearch.vue";
import StatSelector from "@/components/inputs/StatSelector.vue";

export default {
  name: "BuilderView",
  components: {StatSelector, ItemSearch, DataCard, BuildStep, FullLayout},


  async created() {
    nextTick().then(() => {
      setTimeout(() => {
        this.panel = 0
      }, 100)
    })
  },

  methods: {
    // scrollTo(event, index) {
    //   nextTick().then(() => {
    //     if(index !== this.panel) {
    //       event.target.scrollIntoView({behavior:'smooth', block:'center'})
    //     }
    //   })
    // }
  },


  data () {
    return {
      panel: null,
    }
  },
}
</script>

<template>
  <full-layout id="page">
    <template #banner>
      <div>
        <v-banner
            :sticky="true"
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
      </div>
    </template>
    <div id="#test">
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
                    :counter="10"
                    label="Name"
                    height="10px"
                    required
                ></v-text-field>
              </v-col>
            </v-row>
            <stat-selector></stat-selector>
          </template>
        </build-step>
        <build-step
            title="hello3"
            info="hello4"
            :index = 1
            :panel = panel
        >
          <template #default>
            <item-search items="" title="Hello"></item-search>


          </template>
        </build-step>

      </v-expansion-panels>
    </div>
  </full-layout>
</template>

<style scoped>

</style>