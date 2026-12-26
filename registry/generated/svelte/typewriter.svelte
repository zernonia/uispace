<script lang="ts">
  // Generated from registry/typewriter/typewriter.spec.mjs: edit the spec, then run `pnpm generate`.
  // Types a phrase, pauses, deletes it and types the next, with a blinking caret.
  import { onMount, untrack } from 'svelte'
  import { createTypewriter } from '@uispace/core/typewriter'

  let { words, class: className }: {
    words: string[]
    class?: string
  } = $props()

  const controller = createTypewriter({
    words: untrack(() => words),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setWords(words))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'typewriter', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<span data-slot="typewriter" data-us="" bind:this={root} data-typing={view.typing ? '' : undefined} class={className}>
  <span data-slot="typewriter-text">{view.text}</span>
  <span data-slot="typewriter-caret" aria-hidden="true"></span>
</span>
