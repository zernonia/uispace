<script lang="ts">
  import { onMount } from 'svelte'
  import Kanban from '@registry/svelte/kanban.svelte'
  import { add, load, move, save } from '../shared/board'

  let columns = $state.raw<ReturnType<typeof load>>([])
  let title = $state('')
  // Read after mounting: the server has no localStorage.
  onMount(() => { columns = load() })

  function addCard(event: SubmitEvent) {
    event.preventDefault()
    if (title.trim()) columns = save(add(columns, title.trim()))
    title = ''
  }
</script>

<div class="board">
  <form class="board-add" onsubmit={addCard}>
    <input bind:value={title} data-slot="input" aria-label="New card" placeholder="Add a card" />
    <button type="submit" data-slot="button" data-variant="solid">Add</button>
  </form>
  <Kanban {columns} onmove={(e) => (columns = save(move(columns, e)))} />
</div>
