<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import TodoCheck from '@registry/vue/todo-check.vue'
import { useLog } from '../../components/vue/log'
import { todos, todosDone } from '../items'

const log = useLog()

</script>

<template>
  <TodoCheck :items="todosDone" @toggle="(e) => log(`${e.item.label}: ${e.done ? 'done' : 'to do'}`)" />
</template>
