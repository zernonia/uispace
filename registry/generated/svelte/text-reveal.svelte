<script lang="ts">
  // Generated from registry/text-reveal/text-reveal.spec.mjs: edit the spec, then run `pnpm generate`.
  // Text that rises into place word by word (or letter by letter) when it scrolls into view, and again when it changes.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createTextReveal } from '@uiverse/core/text-reveal'

  let { text, by }: {
    text: string
    by?: 'word' | 'letter'
  } = $props()

  const controller = createTextReveal({
    text: untrack(() => text),
    by: untrack(() => by),
  })
  let state = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (state = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setText(text))
  $effect(() => controller.setBy(by))
  onMount(() => {
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<span data-slot="text-reveal" bind:this={root}>
  <span data-slot="sr-only">{state.text}</span>
  {#each state.parts as part (part.key)}
    <span data-slot="text-reveal-part" aria-hidden="true" style:--i={part.index}>{part.text}</span>
  {/each}
</span>
