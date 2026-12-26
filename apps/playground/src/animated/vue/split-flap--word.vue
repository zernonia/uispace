<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { ref } from 'vue'
import SplitFlap from '@registry/vue/split-flap.vue'
import { boards, boardHello } from '../items'

const at = ref(0)
</script>

<template>
  <SplitFlap :lines="boardHello" :label="'Greeting'" />
</template>
