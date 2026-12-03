<script>
export default {
  name: "Card",

  props: {
    elevation: {type: String, default: 0},
    title: {type: String},
    titleSize: {type: String},
    subtitle: {type: String},
    primaryAction: {type: String},
    secondaryAction: {type: String},
  }
}
</script>

<template>
  <v-card
      :elevation="elevation"
  >
    <slot name="first"></slot>
    <v-card-item
    >
      <v-card-title
          class="mb-7"
      >
        <span class="text-wrap" :class="this.titleSize">{{ this.title }}</span>
      </v-card-title>
      <v-card-subtitle>
        <span>{{ this.subtitle }}</span>
      </v-card-subtitle>
    </v-card-item>
    <template #actions>
      <v-btn variant="flat" color="primary">
        {{ this.primaryAction }}
      </v-btn>
      <v-btn variant="tonal">
        {{ this.secondaryAction }}
      </v-btn>
    </template>
  </v-card>
</template>

<style scoped>

</style>