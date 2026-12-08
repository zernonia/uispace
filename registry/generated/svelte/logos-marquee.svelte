<script lang="ts">
  // Generated from registry/logos-marquee/logos-marquee.spec.mjs: edit the spec, then run `pnpm generate`.
  // Customer names in a strip that scrolls on its own, fading at both edges and pausing under the pointer.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createLogosMarquee } from '@uiverse/core/blocks/logos-marquee'

  let { heading, logos, duration }: {
    heading?: string
    logos: string[]
    duration?: number
  } = $props()

  const controller = createLogosMarquee({
    heading: untrack(() => heading),
    logos: untrack(() => logos),
    duration: untrack(() => duration),
  })
  let state = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (state = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setHeading(heading))
  $effect(() => controller.setLogos(logos))
  $effect(() => controller.setDuration(duration))
  onMount(() => {
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<section data-slot="logos-marquee" data-block bind:this={root} style:--duration={state.duration}>
  {#if state.heading}
    <p data-slot="logos-marquee-heading">{state.heading}</p>
  {/if}
  <div data-slot="logos-marquee-viewport">
    <ul data-slot="logos-marquee-track">
      {#each state.cells as c (c.id)}
        <li data-slot="logos-marquee-logo" aria-hidden={c.copy ? 'true' : undefined}>{c.name}</li>
      {/each}
    </ul>
  </div>
</section>
