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

  props: {
    title: {type: String}
  }

}
</script>

<template>
  <v-layout>
    <slot name="first">
      <nav-drawer :navigations="this.navCollection.getSpecificButtons(navCollection.navButtons.itemsButton)" ref="navDrawer"></nav-drawer>
    </slot>
    <slot name="second">
      <v-app-bar>
        <template v-slot:prepend>
          <v-app-bar-nav-icon @click="this.$refs.navDrawer.triggerDrawer()"></v-app-bar-nav-icon>
        </template>
        <v-app-bar-title>{{ this.title }}</v-app-bar-title>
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
        <v-container>
          <slot name="content"></slot>
        </v-container>
      </main>
    </v-main>
    <v-footer app></v-footer>
  </v-layout>
</template>

<style lang="scss">

</style>