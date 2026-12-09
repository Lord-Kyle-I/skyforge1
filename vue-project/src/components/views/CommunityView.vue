<script>
import FullLayout from "@/components/layouts/FullLayout.vue";
import BuildCard from "@/components/utils/BuildCard.vue";
import BuildCollection from "@/models/BuildCollection.js";
import {onSnapshot} from "firebase/firestore";

export default {
  name: "CommunityView",
  components: {BuildCard, FullLayout},

  created() {
    const communityRef = BuildCollection.allBuilds()


    onSnapshot(communityRef, snapshot => {
      this.communityBuilds = [];
      snapshot.forEach(docRef => {
        this.communityBuilds.push(docRef.data());
      });
    });
  },

  data() {
    return {
      communityBuilds: []
    }
  }
}
</script>

<template>
  <full-layout>
    <v-card class="pa-4">
      <v-row class="gap-3">
        <v-col cols="12" md="3" v-for="build in communityBuilds" >
          <build-card :build="build" condensed></build-card>
        </v-col>
      </v-row>
    </v-card>
  </full-layout>
</template>

<style scoped>

</style>