<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import AvatarStack from '@registry/vue/avatar-stack.vue'
import { people } from '../items'


</script>

<template>
  <AvatarStack :items="people" :max="3" />
</template>
