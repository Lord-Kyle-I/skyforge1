<script>
import FullLayout from "@/components/layouts/FullLayout.vue";
import Card from "@/components/utils/Card.vue";

export default {
  name: "HomePage",

  components: {
    Card,
    FullLayout
  },

  data() {
    return {

    }
  }

}
</script>

<template>
  <full-layout title="Skyforge">
    <template #content>
      <v-sheet>
        <v-row>
          <v-col cols="12" md="6">
            <card
                title="Forge your way to become the most powerful Dovahkiin"
                title-size="text-display-small"
                subtitle="Plan your next Skyrim playthrough with by planning your build."
                primary-action="Create a build"
                secondary-action="View your builds"
            ></card>
          </v-col>
        </v-row>
      </v-sheet>
    </template>
  </full-layout>
</template>

<style lang="scss">

</style>