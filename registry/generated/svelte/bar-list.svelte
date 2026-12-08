<script lang="ts">
  // Generated from registry/bar-list/bar-list.spec.mjs: edit the spec, then run `pnpm generate`.
  // Ranked rows (pages, sources, countries) with a bar behind each label: bars grow in one after another and ease to new widths, with a button for the rest.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createBarList, type BarListItem } from '@uiverse/core/bar-list'

  let { data, limit, valueLabel, format }: {
    data: BarListItem[]
    limit?: number
    valueLabel?: string
    format?: Intl.NumberFormatOptions
  } = $props()

  const controller = createBarList({
    data: untrack(() => data),
    limit: untrack(() => limit),
    valueLabel: untrack(() => valueLabel),
    format: untrack(() => format),
  })
  let state = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (state = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setData(data))
  $effect(() => controller.setLimit(limit))
  $effect(() => controller.setValueLabel(valueLabel))
  $effect(() => controller.setFormat(format))
  onMount(() => {
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<figure data-slot="bar-list" bind:this={root}>
  <ol data-slot="bar-list-rows" aria-label={'Ranked by ' + state.valueLabel}>
    {#each state.rows as r (r.id)}
      <li data-slot="bar-list-row" style:--w={r.width} style:--i={r.index}>
        <span data-slot="bar-list-bar" aria-hidden="true"></span>
        <span data-slot="bar-list-label">
          {r.label}
          {#if r.detail}
            <small>{r.detail}</small>
          {/if}
        </span>
        <span data-slot="bar-list-value">{r.value}<small>{r.share}</small></span>
      </li>
    {/each}
  </ol>
  {#if state.more}
    <button type="button" data-slot="bar-list-more" onclick={() => controller.showAll()}>{state.rest}</button>
  {/if}
</figure>
