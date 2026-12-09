<script lang="ts">
  // Generated from registry/reaction-bar/reaction-bar.spec.mjs: edit the spec, then run `pnpm generate`.
  // Emoji reactions: pills with counts that pop when you add yours, and a picker that springs open to add a new one.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createReactionBar, type Reaction } from '@uiverse/core/reaction-bar'

  let { reactions, palette, onreact }: {
    reactions: Reaction[]
    palette?: { emoji: string; label: string }[]
    onreact?: (event: { emoji: string; on: boolean }) => void
  } = $props()

  const controller = createReactionBar({
    reactions: untrack(() => reactions),
    palette: untrack(() => palette),
    onReact: (event) => onreact?.(event),
  })
  let state = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (state = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setReactions(reactions))
  $effect(() => controller.setPalette(palette))
  onMount(() => {
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<div data-slot="reaction-bar" role="group" aria-label="Reactions" bind:this={root}>
  {#each state.pills as r (r.emoji)}
    <button type="button" data-slot="reaction-bar-pill" aria-pressed={r.on ? 'true' : 'false'} aria-label={r.aria} data-bump={r.bump ? '' : undefined} onclick={() => controller.toggle(r.emoji)}>
      <span aria-hidden="true">{r.emoji}</span>
      <b aria-hidden="true">{r.count}</b>
    </button>
  {/each}
  <span data-slot="reaction-bar-add">
    <button type="button" data-slot="reaction-bar-more" aria-label="Add a reaction" aria-expanded={state.open ? 'true' : 'false'} onclick={() => controller.picker()}>+</button>
    {#if state.open}
      <span data-slot="reaction-bar-picker" role="group" aria-label="Pick a reaction">
        {#each state.palette as x (x.emoji)}
          <button type="button" aria-label={x.label} onclick={() => controller.pick(x.emoji, x.label)} style:--i={x.i}>{x.emoji}</button>
        {/each}
      </span>
    {/if}
  </span>
</div>
