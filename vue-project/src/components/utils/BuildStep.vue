<script>
import DataCard from "@/components/utils/DataCard.vue";
import {nextTick} from "vue";

export default {
  name: "BuildStep",
  components: {DataCard},

  props: {
    title: {type: String},
    info: {type: String},
    panel: {type: Number},
    index: {type: Number}
  },

  methods: {
    scrollTo(event) {
      nextTick().then(() => {
        if(this.index) {
          event.target.scrollIntoView({behavior:'smooth', block:'center'})
        }
      })
    }
  }
}
</script>

<template>
  <v-expansion-panel @click="e => scrollTo(e)">
    <slot name="instructions"></slot>
    <v-expansion-panel-title>
      <template v-slot:default="{ expanded }">
        <v-row>
          <v-col cols="12" md="6">
            <span class="text-secondary">
              {{ title }}
            </span>
          </v-col>
          <v-col cols="12" md="6">
            <v-fade-transition
                v-show="!expanded"
            >
              <span class="text-accordion" v-if="!expanded">
              {{ info }}
              </span>
            </v-fade-transition>
          </v-col>
        </v-row>
      </template>
    </v-expansion-panel-title>
    <v-expansion-panel-text >
      <slot></slot>
    </v-expansion-panel-text>
  </v-expansion-panel>
</template>

<style scoped>

</style>