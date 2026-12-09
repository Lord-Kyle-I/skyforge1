<script>
import Build from "@/models/Build.js";
import Item from "@/models/Item.js";

export default {
  name: "ItemSearch",


  props: {
    title: {type: String},
    items: {type: Array, required: true},
    variant: {required: false},
    index: {type: Number, required: true},
    build: {type: Build, required: true}
  },

  methods: {
    addItem(item) {
      this.$emit('itemSelect', item.raw, this.index)
    },
    deleteItem() {
      this.$emit('itemUnselect', this.index)
    }
  },

  computed: {
    searchValue: {
      get() {
        if(this.build.inventory.items[this.index] instanceof Item) {
          return this.build.inventory.items[this.index].name
        }
        return ''
      }
    }
  }
}
</script>

<template>
  <v-row>
    <v-col>
      <h5 class="text-label-medium" v-if="title">{{ title }}</h5>
      <v-select v-slot:menu-header="{ search }" ref="select"
                :items="items"
                item-title="name"
                item-value="name"
                :model-value="searchValue"
                @item:added="addItem"
                @item:removed="deleteItem"
      >
        <v-text-field
            class="pa-2 text-accent"
            prepend-inner-icon="$search"
            v-model="search.value"
            hint="Search for an item"
        ></v-text-field>
      </v-select>
    </v-col>
  </v-row>

</template>

<style scoped>

</style>