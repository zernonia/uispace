<script lang="ts">
  // Generated from registry/sparkline/sparkline.spec.mjs: edit the spec, then run `pnpm generate`.
  // A word-sized trend line for tables and stat cards: it draws itself in, ends on a dot that breathes, and colours itself by direction.
  import { onMount, untrack } from 'svelte'
  import { createSparkline } from '@uispace/core/sparkline'

  let { data, label, tone, format, class: className }: {
    data: number[]
    label?: string
    tone?: 'auto' | 'neutral' | 'up' | 'down'
    format?: Intl.NumberFormatOptions
    class?: string
  } = $props()

  const controller = createSparkline({
    data: untrack(() => data),
    label: untrack(() => label),
    tone: untrack(() => tone),
    format: untrack(() => format),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setData(data))
  $effect(() => controller.setLabel(label))
  $effect(() => controller.setTone(tone))
  $effect(() => controller.setFormat(format))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'sparkline', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<span data-slot="sparkline" role="img" data-us="" bind:this={root} aria-label={view.aria} data-tone={view.tone} class={className}>
  <svg data-slot="sparkline-svg" viewBox="0 0 100 32" preserveAspectRatio="none" aria-hidden="true">
    <path data-slot="sparkline-area" d={view.area}></path>
    <path data-slot="sparkline-line" d={view.line}></path>
  </svg>
  <span data-slot="sparkline-dot" aria-hidden="true" style:--x={view.dotX} style:--y={view.dotY}></span>
</span>
