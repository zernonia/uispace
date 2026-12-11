<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import FocusSession from '@registry/vue/focus-session.vue'
import { useLog } from '../../components/vue/log'
import { todos } from '../items'

const log = useLog()

</script>

<template>
  <FocusSession :heading="'Deep work'" :subheading="'One timer, one list.'" :tasks="todos" :minutes="25" @session="(e) => log(`${e.sessions} sessions`)" />
</template>
