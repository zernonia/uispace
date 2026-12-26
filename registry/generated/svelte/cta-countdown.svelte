<script lang="ts">
  // Generated from registry/cta-countdown/cta-countdown.spec.mjs: edit the spec, then run `pnpm generate`.
  // A launch countdown whose digits roll as they change, with a button; when the time comes it turns into a "we’re live" line.
  import { onMount, untrack } from 'svelte'
  import { createCtaCountdown } from '@uispace/core/blocks/cta-countdown'

  let { title, subtitle, until, button, live, onaction, class: className }: {
    title: string
    subtitle?: string
    until: number | string
    button?: string
    live?: string
    onaction?: (event: { live: boolean }) => void
    class?: string
  } = $props()

  const controller = createCtaCountdown({
    title: untrack(() => title),
    subtitle: untrack(() => subtitle),
    until: untrack(() => until),
    button: untrack(() => button),
    live: untrack(() => live),
    onAction: (event) => onaction?.(event),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setTitle(title))
  $effect(() => controller.setSubtitle(subtitle))
  $effect(() => controller.setUntil(until))
  $effect(() => controller.setButton(button))
  $effect(() => controller.setLive(live))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'cta-countdown', controller: controller, agent: {'actions':{'act':'Follow the button.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<section data-slot="cta-countdown" data-block="" data-us="" bind:this={root} data-done={view.done ? '' : undefined} class={className}>
  <div data-slot="cta-countdown-panel">
    <h2>{view.title}</h2>
    <p>{view.subtitle}</p>
    {#if !view.done}
      <div data-slot="cta-countdown-clock">
        <p data-slot="sr-only">{'Starts in ' + view.spoken}</p>
        {#each view.units as u (u.id)}
          <div data-slot="cta-countdown-unit" aria-hidden="true">
            <span data-slot="cta-countdown-digits">
              {#each u.digits as d (d.id)}
                <span data-slot="cta-countdown-digit">{d.d}</span>
              {/each}
            </span>
            <span data-slot="cta-countdown-label">{u.label}</span>
          </div>
        {/each}
      </div>
    {:else}
      <p data-slot="cta-countdown-live" role="status">{view.live}</p>
    {/if}
    <button type="button" data-slot="button" data-variant="solid" onclick={() => controller.act()}>{view.button}</button>
  </div>
</section>
