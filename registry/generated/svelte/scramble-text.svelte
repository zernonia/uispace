<script lang="ts">
  // Generated from registry/scramble-text/scramble-text.spec.mjs: edit the spec, then run `pnpm generate`.
  // Letters churn through random glyphs and settle into the text, on show, on change and on hover.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createScrambleText } from '@uiverse/core/scramble-text'

  let { text }: {
    text: string
  } = $props()

  const controller = createScrambleText({
    text: untrack(() => text),
  })
  let state = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (state = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setText(text))
  onMount(() => {
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<span data-slot="scramble-text" bind:this={root}>
  <span data-slot="sr-only">{state.text}</span>
  {#each state.chars as char (char.key)}
    <span data-slot="scramble-text-char" aria-hidden="true" data-settled={char.settled ? '' : undefined}>{char.char}</span>
  {/each}
</span>
