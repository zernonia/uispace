<script lang="ts">
  // Generated from registry/flip-counter/flip-counter.spec.mjs: edit the spec, then run `pnpm generate`.
  // A number on split-flap cards. Change it and every digit falls through the ones in between, several cards in the air at once. Or give it a date, and it counts down the days.
  import { onMount, untrack } from 'svelte'
  import { createFlipCounter, type FlipUnits } from '@uispace/core/flip-counter'

  let { value, from, to, since, offset, digits, decimals, leading, trailing, separator, duration, units, label, ondone, class: className }: {
    value?: number
    from?: number
    to?: number
    since?: number
    offset?: number
    digits?: number
    decimals?: number
    leading?: string
    trailing?: string
    separator?: string
    duration?: number
    units?: FlipUnits
    label?: string
    ondone?: (event: { value: number }) => void
    class?: string
  } = $props()

  const controller = createFlipCounter({
    value: untrack(() => value),
    from: untrack(() => from),
    to: untrack(() => to),
    since: untrack(() => since),
    offset: untrack(() => offset),
    digits: untrack(() => digits),
    decimals: untrack(() => decimals),
    leading: untrack(() => leading),
    trailing: untrack(() => trailing),
    separator: untrack(() => separator),
    duration: untrack(() => duration),
    units: untrack(() => units),
    label: untrack(() => label),
    onDone: (event) => ondone?.(event),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setValue(value))
  $effect(() => controller.setFrom(from))
  $effect(() => controller.setTo(to))
  $effect(() => controller.setSince(since))
  $effect(() => controller.setOffset(offset))
  $effect(() => controller.setDigits(digits))
  $effect(() => controller.setDecimals(decimals))
  $effect(() => controller.setLeading(leading))
  $effect(() => controller.setTrailing(trailing))
  $effect(() => controller.setSeparator(separator))
  $effect(() => controller.setDuration(duration))
  $effect(() => controller.setUnits(units))
  $effect(() => controller.setLabel(label))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'flip-counter', controller: controller, agent: {'actions':[]} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<div data-slot="flip-counter" data-us="" bind:this={root} role={view.timer ? 'timer' : undefined} data-timer={view.timer ? '' : undefined} class={className}>
  <span data-slot="sr-only">{view.said}</span>
  {#if view.leading}
    <span data-slot="flip-counter-affix" aria-hidden="true">{view.leading}</span>
  {/if}
  {#each view.groups as g (g.key)}
    <span data-slot="flip-counter-group" aria-hidden="true">
      <span data-slot="flip-counter-cells">
        {#each g.cells as c (c.key)}
          <span data-slot="flip-counter-place" data-idle={c.idle ? '' : undefined} data-digit={c.digit ? '' : undefined}>
            {#if c.digit}
              <span data-slot="flip-counter-cell" data-cell={c.id}>
                <span data-slot="flip-counter-top" data-char={c.first}></span>
                <span data-slot="flip-counter-bottom" data-char={c.first}></span>
                <span data-slot="flip-counter-leaf">
                  <span data-slot="flip-counter-front"></span>
                  <span data-slot="flip-counter-back"></span>
                </span>
                <span data-slot="flip-counter-leaf">
                  <span data-slot="flip-counter-front"></span>
                  <span data-slot="flip-counter-back"></span>
                </span>
                <span data-slot="flip-counter-leaf">
                  <span data-slot="flip-counter-front"></span>
                  <span data-slot="flip-counter-back"></span>
                </span>
              </span>
            {/if}
            {#if !c.digit}
              <span data-slot="flip-counter-sign">{c.char}</span>
            {/if}
          </span>
        {/each}
      </span>
      {#if g.label}
        <small data-slot="flip-counter-label">{g.label}</small>
      {/if}
    </span>
  {/each}
  {#if view.trailing}
    <span data-slot="flip-counter-affix" aria-hidden="true">{view.trailing}</span>
  {/if}
</div>
