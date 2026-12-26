<script lang="ts">
  // Generated from registry/stat-card/stat-card.spec.mjs: edit the spec, then run `pnpm generate`.
  // A stat card: a figure, its change against the last period coloured by whether up is good, and a sparkline that draws itself in.
  import { onMount, untrack } from 'svelte'
  import { createStatCard } from '@uispace/core/stat-card'

  let { label, value, previous, format, currency, points, better, period, class: className }: {
    label: string
    value: number
    previous?: number
    format?: 'number' | 'currency' | 'percent'
    currency?: string
    points?: number[]
    better?: 'up' | 'down'
    period?: string
    class?: string
  } = $props()

  const controller = createStatCard({
    label: untrack(() => label),
    value: untrack(() => value),
    previous: untrack(() => previous),
    format: untrack(() => format),
    currency: untrack(() => currency),
    points: untrack(() => points),
    better: untrack(() => better),
    period: untrack(() => period),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setLabel(label))
  $effect(() => controller.setValue(value))
  $effect(() => controller.setPrevious(previous))
  $effect(() => controller.setFormat(format))
  $effect(() => controller.setCurrency(currency))
  $effect(() => controller.setPoints(points))
  $effect(() => controller.setBetter(better))
  $effect(() => controller.setPeriod(period))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'stat-card', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<article data-slot="stat-card" data-us="" bind:this={root} data-visible={view.visible ? '' : undefined} data-tone={view.tone} class={className}>
  <p data-slot="stat-card-label">{view.label}</p>
  <p data-slot="stat-card-value">{view.display}</p>
  <p data-slot="stat-card-delta" data-dir={view.dir}>
    <b aria-hidden="true">{view.delta}</b>
    <span aria-hidden="true">{view.period}</span>
    <span data-slot="sr-only">{view.deltaText}</span>
  </p>
  <svg data-slot="stat-card-spark" viewBox="0 0 100 40" preserveAspectRatio="none" aria-hidden="true">
    <path data-slot="stat-card-area" d={view.area}></path>
    <path data-slot="stat-card-line" pathLength="1" d={view.line}></path>
  </svg>
</article>
