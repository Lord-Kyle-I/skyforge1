<script>
import {ref} from "vue";
import { MDIIcon } from "@/models/MDIIcon.js";
import NavCollection from "@/models/NavCollection.js";
import NavDrawer from "@/components/utils/NavDrawer.vue";

export default {
  name: "FullLayout",

  components: {NavDrawer},

  data() {
    return {
      navCollection: new NavCollection(),
      mdiIcon: MDIIcon
    }
  },
}
</script>

<template>
  <v-layout>
    <slot name="first">
      <nav-drawer :navigations="navCollection.getSpecificButtons(navCollection.navButtons.homeButton, navCollection.navButtons.itemsButton)"
                  ref="navDrawer"></nav-drawer>
    </slot>
    <slot name="second">
      <v-app-bar>
        <template v-slot:prepend>
          <v-app-bar-nav-icon @click="$refs.navDrawer.triggerDrawer()"></v-app-bar-nav-icon>
        </template>
        <v-app-bar-title>
          <h1 class="caps-font text-display-medium">Skyforge</h1>
        </v-app-bar-title>
        <template v-slot:append>
          <v-btn nav>
            <v-icon
                :icon="mdiIcon.PROFILE"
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