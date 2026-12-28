<script setup lang="ts">
import { ref, shallowRef } from 'vue'
import StoreLocator from '@registry/vue/store-locator.vue'
import { nearest, stores, whereAmI } from '../shared/stores'

const list = shallowRef(stores)
const note = ref('')

async function sortByDistance() {
  try {
    list.value = nearest(stores, await whereAmI())
    note.value = 'Nearest first.'
  } catch {
    note.value = 'Your location is off. Search by street instead.'
  }
}
</script>

<template>
  <div class="find-us">
    <p>
      <button type="button" data-slot="button" @click="sortByDistance">Nearest to me</button>
      <span role="status">{{ note }}</span>
    </p>
    <StoreLocator :stores="list" />
  </div>
</template>
