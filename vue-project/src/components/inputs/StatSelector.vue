<script>
import {useRules} from "vuetify/framework";
import Build from "@/models/Build.js";
import {nextTick} from "vue";



export default {
  name: "StatSelector",

  setup() {
    const rules = useRules()
    return  {
      rules
    }
  },

  props: {
    variant: { required: false },
    build: {type: Build, required: true}
  },


  methods: {
    clamp(number, min, max) {
      return Math.max(min, Math.min(number, max));
    },
  },


  computed: {
    increaseAvailable() {
      return ((this.build.level - 1) - (this.build.stamina - 100) / 10 - (this.build.health - 100) / 10 - (this.build.magicka - 100) / 10) * 10
    },
  }
}
</script>

<template>
  <v-row>
    <v-col cols="12" md="4">
      <h5 class="text-label-medium">Vitals</h5>
      <v-number-input control-variant="split" label="Level" v-model="build.level" :min="1" :max="100"
                      :variant="variant"
      ></v-number-input>
    </v-col>
    <v-col cols="12" md="6" class="ms-auto">
      <h5 class="text-label-medium">
        {{this.clamp(Math.floor((build.stamina - 100) / 10 + (build.health - 100) / 10 + (build.magicka - 100) / 10), 0, build.level - 1) }}/{{ build.level - 1 }} Stat allocations
      </h5>
      <v-row>
        <v-col md="4" cols="12">
          <v-number-input control-variant="split" label="Stamina" :step="10" :max="build.stamina + increaseAvailable"
                          :min="100" v-model="build.stamina" :variant="variant"
                          :rules="[rules.required('You have to fill this field'), '$mod10']">

          </v-number-input>
        </v-col>
        <v-col md="4" cols="12">
          <v-number-input control-variant="split" label="Health" :step="10" :max="build.health + increaseAvailable"
                          :min="100" v-model="build.health" :variant="variant"
                          :rules="[rules.required('You have to fill this field'), '$mod10']">

          </v-number-input>
        </v-col>
        <v-col md="4" cols="12">
          <v-number-input control-variant="split" label="Magicka" :step="10" :max="build.magicka + increaseAvailable"
                          :min="100" v-model="build.magicka" :variant="variant"
                          :rules="[rules.required('You have to fill this field'), '$mod10']">
          </v-number-input>
        </v-col>
      </v-row>
    </v-col>
  </v-row>
</template>

<style scoped>

</style>