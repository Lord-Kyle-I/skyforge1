<script>
import FullLayout from "@/components/layouts/FullLayout.vue";
import BuildStep from "@/components/utils/BuildStep.vue";
import DataCard from "@/components/utils/DataCard.vue";
import {useGoTo} from "vuetify/dist/vuetify.js";
import {nextTick} from "vue";

export default {
  name: "BuilderView",
  components: {DataCard, BuildStep, FullLayout},


  async created() {
    nextTick().then(() => {
      setTimeout(() => {
        this.panel = 0
      }, 100)
    })
  },

  methods: {
    scrollTo(event, index) {
      nextTick().then(() => {
        if(index !== this.panel) {
          event.target.scrollIntoView({behavior:'smooth', block:'center'})
        }
      })
    }
  },


  data () {
    return {
      panel: null,
    }
  },
}
</script>

<template>
  <full-layout id="page">
    <template #banner>
      <div>
        <v-banner
            :sticky="true"
            lines="one"
        >
          <template v-slot:text>
            <span class="text-info">
              Explore items to incorporate in your build with our item library.
            </span>
          </template>

          <template v-slot:actions>

            <v-btn nav :to="{name: 'items'}" class="me-5">
              Go to library
            </v-btn>


            <v-icon-btn icon="$close">
              <v-icon></v-icon>
            </v-icon-btn>
          </template>
        </v-banner>
      </div>
    </template>
    <div id="#test">
      <v-expansion-panels variant="popout" v-model="panel">
        <build-step
            card-title="hello1"
            card-subtitle="hello2"
            expansion-title="hello3"
            info="hello4"
            :index = 0
            :panel = panel
        ></build-step>
        <build-step
            card-title="hello1"
            card-subtitle="hello2"
            expansion-title="hello3"
            info="hello4"
            :index = 1
            :panel = panel
        ></build-step>
        <build-step
            card-title="hello1"
            card-subtitle="hello2"
            expansion-title="hello3"
            info="hello4"
            :index = 2
            :panel = panel
        ></build-step>
        <build-step
            card-title="hello1"
            card-subtitle="hello2"
            expansion-title="hello3"
            info="hello4"
            :index = 1
            :panel = panel
        ></build-step>
        <build-step
            card-title="hello1"
            card-subtitle="hello2"
            expansion-title="hello3"
            info="hello4"
            :index = 2
            :panel = panel
        ></build-step>
        <build-step
            card-title="click me click me!"
            card-subtitle="hello2"
            expansion-title="click me click me!"
            info="hello4"
            :index = 1
            :panel = panel
            @check-scroll="scrollTo"
        ></build-step>
        <build-step
            card-title="hello1"
            card-subtitle="hello2"
            expansion-title="hello3"
            info="hello4"
            :index = 2
            :panel = panel
        ></build-step>
        <build-step
            card-title="hello1"
            card-subtitle="hello2"
            expansion-title="hello3"
            info="hello4"
            :panel = panel
        ></build-step>
        <build-step
            card-title="hello1"
            card-subtitle="hello2"
            expansion-title="hello3"
            info="hello4"
            :index = 1
            :panel = panel
        ></build-step>
        <build-step
            card-title="hello1"
            card-subtitle="hello2"
            expansion-title="hello3"
            info="hello4"
            :index = 2
            :panel = panel
        ></build-step>
        <build-step
            card-title="hello1"
            card-subtitle="hello2"
            expansion-title="hello3"
            info="hello4"
            :index = 1
            :panel = panel
        ></build-step>
        <build-step
            card-title="hello1"
            card-subtitle="hello2"
            expansion-title="hello3"
            info="hello4"
            :index = 2
            :panel = panel
        ></build-step><build-step
          card-title="hello1"
          card-subtitle="hello2"
          expansion-title="hello3"
          info="hello4"
          :index = 1
          :panel = panel
      ></build-step>
        <build-step
            card-title="hello1"
            card-subtitle="hello2"
            expansion-title="hello3"
            info="hello4"
            :index = 2
            :panel = panel
        ></build-step><build-step
          card-title="hello1"
          card-subtitle="hello2"
          expansion-title="hello3"
          info="hello4"
          :index = 1
          :panel = panel
      ></build-step>
        <build-step
            card-title="hello1"
            card-subtitle="hello2"
            expansion-title="hello3"
            info="hello4"
            :index = 2
            :panel = panel
        ></build-step><build-step
          card-title="hello1"
          card-subtitle="hello2"
          expansion-title="hello3"
          info="hello4"
          :index = 1
          :panel = panel
      ></build-step>
        <build-step
            card-title="hello1"
            card-subtitle="hello2"
            expansion-title="hello3"
            info="hello4"
            :index = 2
            :panel = panel
        ></build-step><build-step
          card-title="hello1"
          card-subtitle="hello2"
          expansion-title="hello3"
          info="hello4"
          :index = 1
          :panel = panel
      ></build-step>
        <build-step
            card-title="hello1"
            card-subtitle="hello2"
            expansion-title="hello3"
            info="hello4"
            :index = 2
            :panel = panel
        ></build-step><build-step
          card-title="hello1"
          card-subtitle="hello2"
          expansion-title="hello3"
          info="hello4"
          :index = 1
          :panel = panel
      ></build-step>
        <build-step
            card-title="hello1"
            card-subtitle="hello2"
            expansion-title="hello3"
            info="hello4"
            :index = 2
            :panel = panel
        ></build-step>
      </v-expansion-panels>
    </div>
  </full-layout>
</template>

<style scoped>

</style>