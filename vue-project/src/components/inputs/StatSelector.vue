<script>
import {useRules} from "vuetify/framework";



export default {
  name: "StatSelector",

  setup() {
    const rules = useRules()
    return  {
      rules
    }
  },

  data() {
    return {
      level: 1,
      stamina: 100,
      health: 100,
      magicka: 100,

    }
  },

  props: {
    variant: { required: false }
  },


  methods: {
    statChange() {
      this.$emit('statChange', {level: this.level, stamina: this.stamina, health: this.health, magicka: this.magicka})
    },

    clamp(number, min, max) {
      return Math.max(min, Math.min(number, max));
    },
  },


  computed: {
    increaseAvailable() {
      return ((this.level - 1) - (this.stamina - 100) / 10 - (this.health - 100) / 10 - (this.magicka - 100) / 10) * 10
    },
  }
}
</script>

<template>
  <v-row>
    <v-col cols="12" md="4">
      <h5 class="text-label-medium">Vitals</h5>
      <v-number-input control-variant="split" label="Level" v-model="level" :min="1" :max="100"
                      :variant="variant"
      ></v-number-input>
    </v-col>
    <v-col cols="12" md="6" class="ms-auto">
      <h5 class="text-label-medium">{{this.clamp(Math.floor((this.stamina - 100) / 10 + (this.health - 100) / 10 + (this.magicka - 100) / 10), 0, this.level - 1) }}/{{ this.level - 1 }} Stat allocations</h5>
      <v-row>
        <v-col md="4" cols="12">
          <v-number-input control-variant="split" label="Stamina" :step="10" :max="stamina + increaseAvailable"
                          :min="100" v-model="stamina" :update:modelValue="statChange" :variant="variant"
                          :rules="[rules.required('You have to fill this field'), '$mod10']"></v-number-input>
        </v-col>
        <v-col md="4" cols="12">
          <v-number-input control-variant="split" label="Health" :step="10" :max="health + increaseAvailable"
                          :min="100" v-model="health" :update:modelValue="statChange" :variant="variant"
                          :rules="[rules.required('You have to fill this field'), '$mod10']"></v-number-input>
        </v-col>
        <v-col md="4" cols="12">
          <v-number-input control-variant="split" label="Magicka" :step="10" :max="magicka + increaseAvailable"
                          :min="100" v-model="magicka" :update:modelValue="statChange"  :variant="variant"
                          :rules="[rules.required('You have to fill this field'), '$mod10']">

          </v-number-input>
        </v-col>

      </v-row>
    </v-col>
  </v-row>
</template>

<style scoped>

</style>