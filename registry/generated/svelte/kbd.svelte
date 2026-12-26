<script lang="ts">
  // Generated from registry/kbd/kbd.spec.mjs: edit the spec, then run `pnpm generate`.
  // A keyboard shortcut as keycaps ("mod+k" shows ⌘ K on a Mac); the keys press down when it is typed.
  import { onMount, untrack } from 'svelte'
  import { createKbd } from '@uispace/core/kbd'

  let { keys, class: className }: {
    keys: string[] | string
    class?: string
  } = $props()

  const controller = createKbd({
    keys: untrack(() => keys),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setKeys(keys))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'kbd', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<span data-slot="kbd-group" data-us="" bind:this={root} data-pressed={view.pressed ? '' : undefined} class={className}>
  {#each view.keys as key (key.id)}
    <kbd data-slot="kbd">{key.label}</kbd>
  {/each}
</span>
