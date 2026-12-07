<script>
import NavDrawer from "@/components/utils/NavDrawer.vue";
import getNavButtons from "@/models/getNavButtons.js";

export default {
  name: "FullLayout",

  components: {NavDrawer},

  data() {
    return {
      navButtons: getNavButtons()
    }
  },
}
</script>

<template>
  <v-layout>
    <slot name="first">
      <nav-drawer :navigations="navButtons"
                  ref="navDrawer"></nav-drawer>
    </slot>
    <slot name="second">
      <v-app-bar>
        <template #prepend>
          <v-app-bar-nav-icon @click="$refs.navDrawer.triggerDrawer()"></v-app-bar-nav-icon>
        </template>
        <v-app-bar-title>
          <h1 class="caps-font text-display-medium">Skyforge</h1>
        </v-app-bar-title>
        <template #append>
          <v-btn nav>
            <v-icon
                icon="$profile"
            ></v-icon>
          </v-btn>
        </template>
      </v-app-bar>
    </slot>
    <v-main>
      <main>
        <v-container class="my-3">
          <slot name="content"></slot>
        </v-container>
      </main>
    </v-main>
    <v-footer app></v-footer>
  </v-layout>
</template>

<style scoped lang="scss">
@use '@/scss/styles';

</style>