<script lang="ts">
  // Generated from registry/kbd/kbd.spec.mjs: edit the spec, then run `pnpm generate`.
  // A keyboard shortcut as keycaps ("mod+k" shows ⌘ K on a Mac); the keys press down when it is typed.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createKbd } from '@uiverse/core/kbd'

  let { keys }: {
    keys: string[] | string
  } = $props()

  const controller = createKbd({
    keys: untrack(() => keys),
  })
  let state = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (state = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setKeys(keys))
  onMount(() => {
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<span data-slot="kbd-group" bind:this={root} data-pressed={state.pressed ? '' : undefined}>
  {#each state.keys as key (key.id)}
    <kbd data-slot="kbd">{key.label}</kbd>
  {/each}
</span>
