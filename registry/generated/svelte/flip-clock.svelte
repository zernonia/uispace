<script lang="ts">
  // Generated from registry/flip-clock/flip-clock.spec.mjs: edit the spec, then run `pnpm generate`.
  // Split-flap digits for the time (or a countdown); each digit flips down when it changes.
  import { onMount, untrack } from 'svelte'
  import { createFlipClock } from '@uispace/core/flip-clock'

  let { to, class: className }: {
    to?: number
    class?: string
  } = $props()

  const controller = createFlipClock({
    to: untrack(() => to),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setTo(to))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'flip-clock', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<div data-slot="flip-clock" role="timer" data-us="" bind:this={root} aria-label={view.label} class={className}>
  {#each view.groups as group (group.key)}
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
