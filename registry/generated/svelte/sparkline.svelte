<script lang="ts">
  // Generated from registry/sparkline/sparkline.spec.mjs: edit the spec, then run `pnpm generate`.
  // A word-sized trend line for tables and stat cards: it draws itself in, ends on a dot that breathes, and colours itself by direction.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createSparkline } from '@uiverse/core/sparkline'

  let { data, label, tone, format }: {
    data: number[]
    label?: string
    tone?: 'auto' | 'neutral' | 'up' | 'down'
    format?: Intl.NumberFormatOptions
  } = $props()

  const controller = createSparkline({
    data: untrack(() => data),
    label: untrack(() => label),
    tone: untrack(() => tone),
    format: untrack(() => format),
  })
  let state = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (state = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setData(data))
  $effect(() => controller.setLabel(label))
  $effect(() => controller.setTone(tone))
  $effect(() => controller.setFormat(format))
  onMount(() => {
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<span data-slot="sparkline" role="img" bind:this={root} aria-label={state.aria} data-tone={state.tone}>
  <svg data-slot="sparkline-svg" viewBox="0 0 100 32" preserveAspectRatio="none" aria-hidden="true">
    <path data-slot="sparkline-area" d={state.area}></path>
    <path data-slot="sparkline-line" d={state.line}></path>
  </svg>
  <span data-slot="sparkline-dot" aria-hidden="true" style:--x={state.dotX} style:--y={state.dotY}></span>
</span>
