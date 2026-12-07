<script lang="ts">
  // Generated from registry/typewriter/typewriter.spec.mjs: edit the spec, then run `pnpm generate`.
  // Types a phrase, pauses, deletes it and types the next, with a blinking caret.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createTypewriter } from '@uiverse/core/typewriter'

  let { words }: {
    words: string[]
  } = $props()

  const controller = createTypewriter({
    words: untrack(() => words),
  })
  let state = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (state = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setWords(words))
  onMount(() => {
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<span data-slot="typewriter" bind:this={root} data-typing={state.typing ? '' : undefined}>
  <span data-slot="typewriter-text">{state.text}</span>
  <span data-slot="typewriter-caret" aria-hidden="true"></span>
</span>
