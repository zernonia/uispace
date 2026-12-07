<script lang="ts">
  // Generated from registry/magnetic/magnetic.spec.mjs: edit the spec, then run `pnpm generate`.
  // Whatever you put inside leans toward a nearby pointer and springs back when it leaves.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createMagnetic } from '@uiverse/core/magnetic'

  let { strength, children }: {
    strength?: number
    children?: Snippet
  } = $props()

  const controller = createMagnetic({
    strength: untrack(() => strength),
  })
  let state = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (state = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setStrength(strength))
  onMount(() => {
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<span data-slot="magnetic" bind:this={root}>
  <span data-slot="magnetic-content">{@render children?.()}</span>
</span>
