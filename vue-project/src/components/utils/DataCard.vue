<script>

export default {
  name: "DataCard",

  props: {
    elevation: {default: 0},
    superscript: {type: String},
    title: {type: String},
    titleSize: {type: String},
    subtitle: {type: String},
    primaryAction: {type: String},
    secondaryAction: {type: String},
    classes: {type: Array},
    priority: {type: Boolean},
    nowrap: {type: Boolean},
  }
}
</script>

<template>
  <v-card
      :elevation="elevation"
      :class="classes"
  >
    <slot name="first"></slot>
    <v-card-item
    >
      <span class="text-title-small text-secondary" v-if="superscript">{{ superscript }}</span>
      <v-card-title v-if="title">
        <h2 class="text-display-small title-wrap" :class="[nowrap ? 'text-nowrap' : 'title-wrap', titleSize]" v-if="priority">{{ title }}</h2>
        <h3 class="text-display-small title-wrap" :class="[nowrap ? 'text-nowrap' : 'title-wrap', titleSize]" v-else>{{ title }}</h3>
      </v-card-title>
      <v-card-subtitle v-if="subtitle">
        <h4 class="text-title-small" :class="nowrap ? 'text-nowrap' : 'title-wrap'" v-if="priority">{{ subtitle }}</h4>
        <h5 class="text-title-small" :class="nowrap ? 'text-nowrap' : 'title-wrap'" v-else>{{ subtitle }}</h5>
      </v-card-subtitle>
    </v-card-item>
    <template #actions v-if="primaryAction || secondaryAction">
      <v-btn variant="flat" color="primary" v-if="primaryAction">
        {{ primaryAction }}
      </v-btn>
      <v-btn variant="tonal" v-if="secondaryAction">
        {{ secondaryAction }}
      </v-btn>
    </template>
  </v-card>
</template>

<style scoped lang="scss">
  @use "@/scss/styles";

  .v-card-title, .v-card-subtitle {
    .title-wrap {
      @include styles.custom-wrap
    }
  }

  h3, h5 {
    margin-top: 10px;
    margin-bottom: 10px;
  }
</style>