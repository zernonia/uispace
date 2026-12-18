<script lang="ts">
  // Generated from registry/logos-cycle/logos-cycle.spec.mjs: edit the spec, then run `pnpm generate`.
  // A wall of customer names where, every few seconds, one tile flips over to a name that wasn’t showing.
  import { onMount, untrack } from 'svelte'
  import { createLogosCycle } from '@uispace/core/blocks/logos-cycle'

  let { heading, logos, visible, class: className }: {
    heading?: string
    logos: string[]
    visible?: number
    class?: string
  } = $props()

  const controller = createLogosCycle({
    heading: untrack(() => heading),
    logos: untrack(() => logos),
    visible: untrack(() => visible),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setHeading(heading))
  $effect(() => controller.setLogos(logos))
  $effect(() => controller.setVisible(visible))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'logos-cycle', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<section data-slot="logos-cycle" data-block="" bind:this={root} class={className}>
  <p data-slot="logos-cycle-title">{view.heading}</p>
  <ul data-slot="logos-cycle-grid">
    {#each view.cells as c (c.key)}
      <li data-slot="logos-cycle-cell"><span>{c.name}</span></li>
    {/each}
  </ul>
</section>
