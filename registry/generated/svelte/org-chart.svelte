<script lang="ts">
  // Generated from registry/org-chart/org-chart.spec.mjs: edit the spec, then run `pnpm generate`.
  // Who reports to whom. Teams fold and unfold from the person who leads them; drag to look around, zoom, and walk it with the arrow keys.
  import { onMount, untrack } from 'svelte'
  import { createOrgChart, type OrgPerson } from '@uispace/core/org-chart'

  let { people, picked, label, onpick, class: className }: {
    people: OrgPerson[]
    picked?: string
    label?: string
    onpick?: (event: { person: OrgPerson }) => void
    class?: string
  } = $props()

  const controller = createOrgChart({
    people: untrack(() => people),
    picked: untrack(() => picked),
    label: untrack(() => label),
    onPick: (event) => onpick?.(event),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setPeople(people))
  $effect(() => controller.setPicked(picked))
  $effect(() => controller.setLabel(label))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'org-chart', controller: controller, agent: {'actions':{'find':'Unfold down to a person and bring them to the middle: pass their id.','fold':'Fold or unfold a person’s team: pass their id.','pick':'Pick a person: pass their id.','zoom':'Closer or further: pass 1 or -1.','fit':'Show the whole chart.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<section data-slot="org-chart" role="group" data-us="" bind:this={root} aria-label={view.label} class={className}>
  <div data-slot="org-chart-view" data-grabbing={view.grabbing ? '' : undefined}>
    <div data-slot="org-chart-sheet" style:--w={view.w} style:--h={view.h}>
      <svg data-slot="org-chart-lines" aria-hidden="true">
        {#each view.lines as l (l.id)}
          <path d={l.d} data-lit={l.lit ? '' : undefined}></path>
        {/each}
      </svg>
      {#each view.cards as c (c.id)}
        <div data-slot="org-chart-card" data-id={c.id} data-picked={c.picked ? '' : undefined} data-chain={c.chain ? '' : undefined} style:--c={c.color} style:--x={c.x} style:--y={c.y}>
          <button type="button" data-slot="org-chart-press" aria-label={c.aria} aria-pressed={c.picked ? 'true' : 'false'} onclick={() => controller.pick(c.id)}>
            {#if c.image}
              <img alt="" draggable="false" decoding="async" src={c.image} />
            {:else}
              <i>{c.initials}</i>
            {/if}
            <span><b>{c.name}</b><small>{c.role}</small></span>
          </button>
          {#if c.team}
            <button type="button" data-slot="org-chart-fold" aria-label={c.foldLabel} aria-expanded={c.open ? 'true' : 'false'} onclick={() => controller.fold(c.id)}>
              <span>{c.count}</span>
              <svg viewBox="0 0 16 16" aria-hidden="true"><path d="m4.5 6.5 3.500 3.500 3.500-3.500"></path></svg>
            </button>
          {/if}
        </div>
      {/each}
    </div>
  </div>
  <div data-slot="org-chart-tools" role="toolbar" aria-label="Zoom">
    <button type="button" data-slot="org-chart-tool" aria-label="Further away" onclick={() => controller.zoom(-1)}>
      <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3.500 8h9"></path></svg>
    </button>
    <span data-slot="org-chart-percent" aria-live="polite">{view.percent}</span>
    <button type="button" data-slot="org-chart-tool" aria-label="Closer" onclick={() => controller.zoom(1)}>
      <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3.500 8h9"></path><path d="M8 3.500v9"></path></svg>
    </button>
    <button type="button" data-slot="org-chart-tool" aria-label="Show everyone" onclick={() => controller.fit()}>
      <svg viewBox="0 0 16 16" aria-hidden="true">
        <path d="M2.500 6V3.500a1 1 0 0 1 1-1H6"></path>
        <path d="M10 2.500h2.500a1 1 0 0 1 1 1V6"></path>
        <path d="M13.500 10v2.500a1 1 0 0 1-1 1H10"></path>
        <path d="M6 13.500H3.500a1 1 0 0 1-1-1V10"></path>
      </svg>
    </button>
  </div>
</section>
