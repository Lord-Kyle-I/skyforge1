<script>
export default {
  name: "ItemSearch",

  props: {
    title: {type: String},
    items: {type: Array, required: true},
  }
}
</script>

<template>
  <v-row>
    <v-col>
      <h5 class="text-label-medium" v-if="title">{{ title }}</h5>
      <v-select v-slot:menu-header="{ search }"
                :items="items"
      >
        <v-text-field
            append-inner-icon="$search"
            v-model="search.value"
        ></v-text-field>
      </v-select>
    </v-col>
  </v-row>

</template>

<style scoped>

</style>