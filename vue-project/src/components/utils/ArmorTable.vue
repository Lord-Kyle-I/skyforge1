<script>

export default {
  name: "ArmorTable",

  data() {
    return {
      headers: [
        { title: 'Armor Name', key: 'name', align: 'start', value: item => item.get('name') },
        { title: 'Armor', key: 'armor', align: 'middle', value: item => item.get('armor') },
        { title: 'Weight', key: 'encumbrance', align: 'middle', value: item => item.get('encumbrance')},
        { title: 'Value', key: 'gold', align: 'middle', value: item => item.get('gold') },
        { title: 'Upgrade', key: 'upgrade', align: 'end', value: item => item.get('upgrade') },
      ],

    }
  },

  props: {
    items: {type: Array, required: true},
    search: {type: String, required: true},
  },
}
</script>

<template>
  <v-data-table-virtual
      :headers="headers"
      :items="items"
      :search="search"
      :filter-keys="['name']"
      height="400"
      fixed-header
      mobile-breakpoint="sm"
  >
  </v-data-table-virtual>
</template>

<style scoped>

</style>