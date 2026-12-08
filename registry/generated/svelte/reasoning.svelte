<script lang="ts">
  // Generated from registry/reasoning/reasoning.spec.mjs: edit the spec, then run `pnpm generate`.
  // An AI model’s thinking, folded away: a shimmering “Thinking…” while it streams, then “Thought for 4 seconds” and it folds itself closed.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createReasoning } from '@uiverse/core/reasoning'

  let { text, streaming, duration }: {
    text: string
    streaming?: boolean
    duration?: number
  } = $props()

  const controller = createReasoning({
    text: untrack(() => text),
    streaming: untrack(() => streaming),
    duration: untrack(() => duration),
  })
  let state = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (state = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setText(text))
  $effect(() => controller.setStreaming(streaming))
  $effect(() => controller.setDuration(duration))
  onMount(() => {
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<div data-slot="reasoning" bind:this={root} data-open={state.open ? '' : undefined} data-streaming={state.streaming ? '' : undefined}>
  <button type="button" data-slot="reasoning-trigger" aria-expanded={state.open ? 'true' : 'false'} onclick={() => controller.toggle()}>
    <span data-slot="reasoning-icon" aria-hidden="true"></span>
    <span data-slot="reasoning-label">{state.label}</span>
    <span data-slot="reasoning-caret" aria-hidden="true"></span>
  </button>
  <div data-slot="reasoning-panel">
    <div data-slot="reasoning-content"><p>{state.text}</p></div>
  </div>
</div>
