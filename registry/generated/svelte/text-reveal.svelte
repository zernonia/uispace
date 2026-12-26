<script lang="ts">
  // Generated from registry/text-reveal/text-reveal.spec.mjs: edit the spec, then run `pnpm generate`.
  // Text that rises into place word by word (or letter by letter) when it scrolls into view, and again when it changes.
  import { onMount, untrack } from 'svelte'
  import { createTextReveal } from '@uispace/core/text-reveal'

  let { text, by, class: className }: {
    text: string
    by?: 'word' | 'letter'
    class?: string
  } = $props()

  const controller = createTextReveal({
    text: untrack(() => text),
    by: untrack(() => by),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setText(text))
  $effect(() => controller.setBy(by))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'text-reveal', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<span data-slot="text-reveal" data-us="" bind:this={root} class={className}>
  <span data-slot="sr-only">{view.text}</span>
  {#each view.parts as part (part.key)}
    <span data-slot="text-reveal-part" aria-hidden="true" data-space={part.space ? '' : undefined} style:--i={part.index}>{part.text}</span>
  {/each}
</span>
