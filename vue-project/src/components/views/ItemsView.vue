<script>
import FullLayout from "@/components/layouts/FullLayout.vue";
import DataCard from "@/components/utils/DataCard.vue";

export default {
  name: "ItemView",
  components: {
    DataCard,
    FullLayout,

  }
}
</script>

<template>
  <full-layout>
    <template #content>
      <data-card
          title="Item Library"
          title-size="text-display-small"
          classes="bg-transparent"
          subtitle="Explore our catalog of indexed items from Skyrim."
          priority
      ></data-card>
    </template>
  </full-layout>
</template>

<style scoped>

</style>