<script>
import Build from "@/models/Build.js";

export default {
  name: "NavButton",

  data() {
    return {
      test: Build.createBuild()
    }
  }
}
</script>

<template>
  <v-btn>
      This is a button
  </v-btn>
</template>

<style>

</style>