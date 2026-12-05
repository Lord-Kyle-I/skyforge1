<script>
export default {
  name: "NavDrawer",

  data() {
    return {
      isOpen: false
    }
  },

  props: {
    navigations: { type: Array }
  },

  methods: {
    triggerDrawer() {
      this.isOpen = !this.isOpen
    }
  }
}
</script>

<template>
  <v-navigation-drawer
      v-model="isOpen"
  >
    <v-list nav>
      <v-list-item
          v-for="btn in navigations"
          :key="btn.id"
          :title="btn.title"
          :value="btn.name"
          :to="{ name: btn.name }"
      ></v-list-item>
    </v-list>
  </v-navigation-drawer>
</template>

<style scoped>

</style>