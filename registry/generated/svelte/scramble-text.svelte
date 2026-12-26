<script lang="ts">
  // Generated from registry/scramble-text/scramble-text.spec.mjs: edit the spec, then run `pnpm generate`.
  // Letters churn through random glyphs and settle into the text, on show, on change and on hover.
  import { onMount, untrack } from 'svelte'
  import { createScrambleText } from '@uispace/core/scramble-text'

  let { text, class: className }: {
    text: string
    class?: string
  } = $props()

  const controller = createScrambleText({
    text: untrack(() => text),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setText(text))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'scramble-text', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<span data-slot="scramble-text" data-us="" bind:this={root} class={className}>
  <span data-slot="sr-only">{view.text}</span>
  {#each view.chars as char (char.key)}
    <span data-slot="scramble-text-char" aria-hidden="true" data-settled={char.settled ? '' : undefined}>{char.char}</span>
  {/each}
</span>
