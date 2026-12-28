<script setup lang="ts">
import { onMounted, ref } from 'vue'
import Kanban from '@registry/vue/kanban.vue'
import { add, load, move, save } from '../shared/board'

const columns = ref<ReturnType<typeof load>>([])
const title = ref('')
// Read after mounting: the server has no localStorage.
onMounted(() => (columns.value = load()))

function addCard() {
  if (title.value.trim()) columns.value = save(add(columns.value, title.value.trim()))
  title.value = ''
}
</script>

<template>
  <div class="board">
    <form class="board-add" @submit.prevent="addCard">
      <input v-model="title" data-slot="input" aria-label="New card" placeholder="Add a card" />
      <button type="submit" data-slot="button" data-variant="solid">Add</button>
    </form>
    <Kanban :columns="columns" @move="(e) => (columns = save(move(columns, e)))" />
  </div>
</template>
