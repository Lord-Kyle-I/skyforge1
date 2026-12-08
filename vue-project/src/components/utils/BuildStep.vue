<script>
import DataCard from "@/components/utils/DataCard.vue";

export default {
  name: "BuildStep",
  components: {DataCard},

  props: {
    cardTitle: {type: String},
    cardSubtitle: {type: String},
    expansionTitle: {type: String},
    info: {type: String},
    panel: {type: Number},
    index: {type: Number}
  }
}
</script>

<template>
  <v-expansion-panel @click="event => $emit('checkScroll', event, index)">
    <v-expand-transition>
      <v-card
          v-show="panel === index"
          width="100%"
      >
        <v-card-title>{{ cardTitle }}</v-card-title>
        <v-card-subtitle>{{ cardSubtitle }}</v-card-subtitle>
      </v-card>
    </v-expand-transition>
    <v-expansion-panel-title>
      <template v-slot:default="{ expanded }">
        <v-row>
          <v-col cols="12" md="6">
            <span class="text-secondary">
              {{ expansionTitle }}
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
      <slot>loremipsumasdjfkjlasdfhalsdfbaskjldfblaskjdfnalkjsdfaklsdfbaskldjfbalskjdbfkasjdblasdkfjabsldkfjab</slot>
    </v-expansion-panel-text>
  </v-expansion-panel>
</template>

<style scoped>

</style>