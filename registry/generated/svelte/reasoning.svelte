<script lang="ts">
  // Generated from registry/reasoning/reasoning.spec.mjs: edit the spec, then run `pnpm generate`.
  // An AI model’s thinking, folded away: a shimmering “Thinking…” while it streams, then “Thought for 4 seconds” and it folds itself closed.
  import { onMount, untrack } from 'svelte'
  import { createReasoning } from '@uispace/core/reasoning'

  let { text, streaming, duration, class: className }: {
    text: string
    streaming?: boolean
    duration?: number
    class?: string
  } = $props()

  const controller = createReasoning({
    text: untrack(() => text),
    streaming: untrack(() => streaming),
    duration: untrack(() => duration),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setText(text))
  $effect(() => controller.setStreaming(streaming))
  $effect(() => controller.setDuration(duration))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'reasoning', controller: controller, agent: {'actions':{'toggle':'Unfold the thinking, or fold it away.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<div data-slot="reasoning" data-us="" bind:this={root} data-open={view.open ? '' : undefined} data-streaming={view.streaming ? '' : undefined} class={className}>
  <button type="button" data-slot="reasoning-trigger" aria-expanded={view.open ? 'true' : 'false'} onclick={() => controller.toggle()}>
    <span data-slot="reasoning-icon" aria-hidden="true"></span>
    <span data-slot="reasoning-label">{view.label}</span>
    <span data-slot="reasoning-caret" aria-hidden="true"></span>
  </button>
  <div data-slot="reasoning-panel">
    <div data-slot="reasoning-content"><p>{view.text}</p></div>
  </div>
</div>
