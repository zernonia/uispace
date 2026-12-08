<script lang="ts">
  // Generated from registry/logos-cycle/logos-cycle.spec.mjs: edit the spec, then run `pnpm generate`.
  // A wall of customer names where, every few seconds, one tile flips over to a name that wasn’t showing.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createLogosCycle } from '@uiverse/core/blocks/logos-cycle'

  let { heading, logos, visible }: {
    heading?: string
    logos: string[]
    visible?: number
  } = $props()

  const controller = createLogosCycle({
    heading: untrack(() => heading),
    logos: untrack(() => logos),
    visible: untrack(() => visible),
  })
  let state = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (state = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setHeading(heading))
  $effect(() => controller.setLogos(logos))
  $effect(() => controller.setVisible(visible))
  onMount(() => {
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<section data-slot="logos-cycle" data-block bind:this={root}>
  <p data-slot="logos-cycle-title">{state.heading}</p>
  <ul data-slot="logos-cycle-grid">
    {#each state.cells as c (c.key)}
      <li data-slot="logos-cycle-cell"><span>{c.name}</span></li>
    {/each}
  </ul>
</section>
