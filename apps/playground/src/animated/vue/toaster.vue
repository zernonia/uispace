<script setup lang="ts">
import { createToastStore } from '@uiverse/core/toaster'
import Toaster from '@registry/vue/toaster.vue'
import { nextToast } from '../items'

const store = createToastStore()
</script>

<template>
  <div class="toast-demo">
    <div data-slot="controls"><button type="button" @click="store.toast(nextToast())">Show a toast</button></div>
    <Toaster :store="store" />
  </div>
</template>
