<script lang="ts">
  // Generated from registry/cta-countdown/cta-countdown.spec.mjs: edit the spec, then run `pnpm generate`.
  // A launch countdown whose digits roll as they change, with a button; when the time comes it turns into a "we’re live" line.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createCtaCountdown } from '@uiverse/core/blocks/cta-countdown'

  let { title, subtitle, until, button, live, onaction }: {
    title: string
    subtitle?: string
    until: number | string
    button?: string
    live?: string
    onaction?: (event: { live: boolean }) => void
  } = $props()

  const controller = createCtaCountdown({
    title: untrack(() => title),
    subtitle: untrack(() => subtitle),
    until: untrack(() => until),
    button: untrack(() => button),
    live: untrack(() => live),
    onAction: (event) => onaction?.(event),
  })
  let state = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (state = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setTitle(title))
  $effect(() => controller.setSubtitle(subtitle))
  $effect(() => controller.setUntil(until))
  $effect(() => controller.setButton(button))
  $effect(() => controller.setLive(live))
  onMount(() => {
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<section data-slot="cta-countdown" data-block bind:this={root} data-done={state.done ? '' : undefined}>
  <div data-slot="cta-countdown-panel">
    <h2>{state.title}</h2>
    <p>{state.subtitle}</p>
    {#if !state.done}
      <div data-slot="cta-countdown-clock">
        <p data-slot="sr-only">{'Starts in ' + state.spoken}</p>
        {#each state.units as u (u.id)}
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
      <p data-slot="cta-countdown-live" role="status">{state.live}</p>
    {/if}
    <button type="button" data-slot="button" data-variant="solid" onclick={() => controller.act()}>{state.button}</button>
  </div>
</section>
