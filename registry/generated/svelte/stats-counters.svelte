<script lang="ts">
  // Generated from registry/stats-counters/stats-counters.spec.mjs: edit the spec, then run `pnpm generate`.
  // Big numbers that count up from zero when the section scrolls into view, each with a label.
  import { onMount, untrack } from 'svelte'
  import { createStatsCounters, type Stat } from '@uispace/core/blocks/stats-counters'

  let { heading, subtitle, items, class: className }: {
    heading?: string
    subtitle?: string
    items: Stat[]
    class?: string
  } = $props()

  const controller = createStatsCounters({
    heading: untrack(() => heading),
    subtitle: untrack(() => subtitle),
    items: untrack(() => items),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setHeading(heading))
  $effect(() => controller.setSubtitle(subtitle))
  $effect(() => controller.setItems(items))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'stats-counters', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<section data-slot="stats-counters" data-block="" data-us="" bind:this={root} class={className}>
  <header data-slot="block-head"><h2>{view.heading}</h2><p>{view.subtitle}</p></header>
  <dl data-slot="stats-counters-list">
    {#each view.items as s (s.id)}
      <div data-slot="stats-counters-item">
        <dt>{s.label}</dt>
        <dd>
          <span data-slot="sr-only">{s.final}</span>
          <span aria-hidden="true">{s.text}</span>
        </dd>
      </div>
    {/each}
  </dl>
</section>
