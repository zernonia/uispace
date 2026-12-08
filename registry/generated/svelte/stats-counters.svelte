<script lang="ts">
  // Generated from registry/stats-counters/stats-counters.spec.mjs: edit the spec, then run `pnpm generate`.
  // Big numbers that count up from zero when the section scrolls into view, each with a label.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createStatsCounters, type Stat } from '@uiverse/core/blocks/stats-counters'

  let { heading, subtitle, items }: {
    heading?: string
    subtitle?: string
    items: Stat[]
  } = $props()

  const controller = createStatsCounters({
    heading: untrack(() => heading),
    subtitle: untrack(() => subtitle),
    items: untrack(() => items),
  })
  let state = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (state = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setHeading(heading))
  $effect(() => controller.setSubtitle(subtitle))
  $effect(() => controller.setItems(items))
  onMount(() => {
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<section data-slot="stats-counters" data-block bind:this={root}>
  <header data-slot="block-head"><h2>{state.heading}</h2><p>{state.subtitle}</p></header>
  <dl data-slot="stats-counters-list">
    {#each state.items as s (s.id)}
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
