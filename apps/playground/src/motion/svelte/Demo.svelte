<script lang="ts">
  import { onMount, tick } from 'svelte'
  import { motion, motionExit } from '@uiverse/svelte'
  import { createLayoutGroup, type LayoutGroup } from '@uiverse/core/layout'
  import { cards, notesFactory, basics, noteMotion } from '../../shared/data'
  const { make: makeNote, initial: initialNotes } = notesFactory()

  let rotated = $state(false)
  let replay = $state(0)
  let notes = $state(initialNotes())
  let selected = $state<string | null>(null)
  let root: HTMLElement
  let group: LayoutGroup

  onMount(() => {
    group = createLayoutGroup(root, tick)
    return () => group.destroy()
  })

  const add = () => notes.unshift(makeNote())
  const drop = (id: number) => (notes = notes.filter((n) => n.id !== id))
  const open = (id: string) => group.run(() => (selected = id))
  const close = () => group.run(() => (selected = null))
  const card = (id: string | null) => cards.find((c) => c.id === id)!
</script>

<div class="col">
  <section class="panel">
    <h3>Gestures and springs</h3>
    <div class="stage">
      {#key replay}
        <div class="blob" {@attach motion(() => basics(rotated))}></div>
      {/key}
    </div>
    <div class="row">
      <button onclick={() => (rotated = !rotated)}>Rotate</button>
      <button onclick={() => replay++}>Replay</button>
    </div>
  </section>

  <section class="panel">
    <h3>Exit animations</h3>
    <ul class="notes">
      {#each notes as n (n.id)}
        <li class="note" {@attach motion(() => noteMotion)} out:motionExit>
          <span>{n.text}</span>
          <button class="x" aria-label="Dismiss" onclick={() => drop(n.id)}>×</button>
        </li>
      {/each}
    </ul>
    <div class="row"><button onclick={add}>Add notification</button></div>
  </section>

  <section bind:this={root} class="panel shared">
    <h3>Shared layout</h3>
    <div class="cards">
      {#each cards as c (c.id)}
        <div class="slot">
          {#if selected !== c.id}
            <button class="card" data-layout-id={c.id} style:background={c.color} onclick={() => open(c.id)}>{c.title}</button>
          {/if}
        </div>
      {/each}
    </div>
    {#if selected}
      <div class="sheet" data-layout-id={selected} style:background={card(selected).color}>
        <strong>{card(selected).title}</strong>
        <small>{card(selected).tag}</small>
        <p>{card(selected).body}</p>
        <button class="close" onclick={close}>Close</button>
      </div>
    {/if}
  </section>
</div>
