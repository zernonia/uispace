<script lang="ts">
  // Generated from registry/magnetic/magnetic.spec.mjs: edit the spec, then run `pnpm generate`.
  // Whatever you put inside leans toward a nearby pointer and springs back when it leaves.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createMagnetic } from '@uispace/core/magnetic'

  let { strength, children, class: className }: {
    strength?: number
    children?: Snippet
    class?: string
  } = $props()

  const controller = createMagnetic({
    strength: untrack(() => strength),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setStrength(strength))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'magnetic', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<span data-slot="magnetic" data-us="" bind:this={root} class={className}>
  <span data-slot="magnetic-content">{@render children?.()}</span>
</span>
