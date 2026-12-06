<script>
import FullLayout from "@/components/layouts/FullLayout.vue";
import DataCard from "@/components/utils/DataCard.vue";
import SectionMargin from "@/components/utils/SectionMargin.vue";

export default {
  name: "HomePage",

  components: {
    SectionMargin,
    DataCard,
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
      <div>
        <v-sheet class="pa-4">
          <v-row>
            <v-col cols="12" md="6">
              <data-card
                  superscript="Welcome!"
                  title="Forge your way to become the most powerful Dovahkiin"
                  title-size="text-display-small"
                  subtitle="Start your next Skyrim playthrough by planning your build."
                  primary-action="Create a build"
                  secondary-action="View your builds"
                  priority
              ></data-card>
            </v-col>
            <v-col cols="12" md="6">
              <v-img
                  src="images/skyrim.jpg"
                  class="ms-auto mr-4 elevation-3 d-none d-md-flex"
                  height="fit-content"
                  width="fit-content"
                  aspect-ratio="1/1"
              ></v-img>
            </v-col>
          </v-row>
        </v-sheet>
      </div>
      <section-margin></section-margin>
      <div>
        <v-row>
          <v-col cols="12" md="4">
            <data-card
                superscript="01"
                title="Search the item library"
                title-size="text-title-large"
                subtitle="Look for the best gear for your character."
                compact
            ></data-card>
          </v-col>
          <v-col cols="12" md="4">
            <data-card
                superscript="02"
                title="Create an account"
                title-size="text-title-large"
                subtitle="Keep track of your creations."
                compact
            ></data-card>
          </v-col>
          <v-col cols="12" md="4">
            <data-card
                superscript="03"
                title="Create a build"
                title-size="text-title-large"
                subtitle="Start your next Skyrim playthrough with a plan."
                compact
            ></data-card>
          </v-col>
        </v-row>
      </div>
    </template>
  </full-layout>
</template>

<style scoped lang="scss">

</style>