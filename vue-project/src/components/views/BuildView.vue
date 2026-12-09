<script>
import BuildCard from "@/components/utils/BuildCard.vue";
import BuildCollection from "@/models/BuildCollection.js";
import { getDoc } from "firebase/firestore";
import {useRoute} from "vue-router";
import FullLayout from "@/components/layouts/FullLayout.vue";

export default {
  name: "BuildView",
  components: {FullLayout, BuildCard},

  setup() {
    const route = useRoute()
    return {
      route
    }
  },

  async created() {
    const specificRef = BuildCollection.specificBuild(this.route.params.id)


    const snap = await getDoc(specificRef);
    if (snap.exists()) {
      const build = snap.data();
      Object.assign(this.build, build)
    } else {
      //TODO
      //Display 404
    }
    this.loaded=true
  },

  data() {
    return {
      build: {},
      loaded: false
    }
  },

}
</script>

<template>
  <full-layout>
    <build-card :build="build" classes="mb-7" v-if="loaded"></build-card>
  </full-layout>
</template>

<style scoped>

</style>