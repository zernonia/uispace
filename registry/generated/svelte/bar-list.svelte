<script lang="ts">
  // Generated from registry/bar-list/bar-list.spec.mjs: edit the spec, then run `pnpm generate`.
  // Ranked rows (pages, sources, countries) with a bar behind each label: bars grow in one after another and ease to new widths, with a button for the rest.
  import { onMount, untrack } from 'svelte'
  import { createBarList, type BarListItem } from '@uispace/core/bar-list'

  let { data, limit, valueLabel, format, class: className }: {
    data: BarListItem[]
    limit?: number
    valueLabel?: string
    format?: Intl.NumberFormatOptions
    class?: string
  } = $props()

  const controller = createBarList({
    data: untrack(() => data),
    limit: untrack(() => limit),
    valueLabel: untrack(() => valueLabel),
    format: untrack(() => format),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setData(data))
  $effect(() => controller.setLimit(limit))
  $effect(() => controller.setValueLabel(valueLabel))
  $effect(() => controller.setFormat(format))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'bar-list', controller: controller, agent: {'actions':{'showAll':'Show the rows that are folded away.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<figure data-slot="bar-list" data-us="" bind:this={root} class={className}>
  <ol data-slot="bar-list-rows" aria-label={'Ranked by ' + view.valueLabel}>
    {#each view.rows as r (r.id)}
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
  {#if view.more}
    <button type="button" data-slot="bar-list-more" onclick={() => controller.showAll()}>{view.rest}</button>
  {/if}
</figure>
