<script>

export default {
  name: "SpellsTable",

  data() {
    return {
      headers: [
        { title: 'Spell Name', key: 'name', align: 'start', value: item => item.get('name') },
        { title: 'School', key: 'school', align: 'start', value: item => item.constructor.name},
        { title: 'Description', key: 'description', align: 'middle', value: item => item.get('description') },
        { title: 'Magicka Base Cost', key: 'magicka_base_cost', align: 'end', value: item => item.get('magicka_base_cost') },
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