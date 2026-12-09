<script>
import NavDrawer from "@/components/utils/NavDrawer.vue";
import getNavButtons from "@/models/getNavButtons.js";
import {useRouter} from "vue-router";

export default {
  name: "FullLayout",

  components: {NavDrawer},

  setup() {
    const router = useRouter()
    return {
      router
    }
  },

  data() {
    return {
      navButtons: getNavButtons()
    }
  },

  methods: {
    home() {
      this.router.push({name: 'home'})
    }
  }
}
</script>

<template>
  <v-app>
    <nav-drawer :navigations="navButtons"
                ref="navDrawer"></nav-drawer>
    <v-app-bar scroll-behavior="elevate">
      <template #prepend>
        <v-app-bar-nav-icon @click="$refs.navDrawer.triggerDrawer()"></v-app-bar-nav-icon>
      </template>
      <v-app-bar-title>
        <h1 class="caps-font text-display-medium user-select-none user-clickable" @click="home">Skyforge</h1>
      </v-app-bar-title>
      <template #append>
        <v-btn nav>
          <v-icon
              icon="$profile"
          ></v-icon>
        </v-btn>
      </template>
    </v-app-bar>
    <v-main>
      <slot name="banner"></slot>
      <main>
        <v-container class="my-3">
          <slot></slot>
        </v-container>
      </main>
    </v-main>
    <v-footer app></v-footer>
  </v-app>
</template>

<style scoped lang="scss">
@use '@/scss/styles';

</style>