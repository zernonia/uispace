<script lang="ts">
  // Generated from registry/flip-clock/flip-clock.spec.mjs: edit the spec, then run `pnpm generate`.
  // Split-flap digits for the time (or a countdown); each digit flips down when it changes.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createFlipClock } from '@uiverse/core/flip-clock'

  let { to }: {
    to?: number
  } = $props()

  const controller = createFlipClock({
    to: untrack(() => to),
  })
  let state = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (state = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setTo(to))
  onMount(() => {
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<div data-slot="flip-clock" role="timer" bind:this={root} aria-label={state.label}>
  {#each state.groups as group (group.key)}
    <span data-slot="flip-clock-group" aria-hidden="true">
      {#each group.digits as d (d.key)}
        <span data-slot="flip-clock-digit">
          <span data-slot="flip-clock-top">{d.digit}</span>
          <span data-slot="flip-clock-bottom">{d.previous}</span>
          <span data-slot="flip-clock-flap-top">{d.previous}</span>
          <span data-slot="flip-clock-flap-bottom">{d.digit}</span>
        </span>
      {/each}
    </span>
  {/each}
</div>
