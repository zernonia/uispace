<script lang="ts">
  // Generated from registry/seat-picker/seat-picker.spec.mjs: edit the spec, then run `pnpm generate`.
  // Pick seats in a room drawn from a few lines of text. Prices show as you point, one press finds the best seats left side by side, and the total rolls along.
  import { onMount, untrack } from 'svelte'
  import { createSeatPicker, type SeatRow, type SeatKind, type SeatPick } from '@uispace/core/blocks/seat-picker'
  import NumberTicker from './number-ticker.svelte'

  let { heading, subheading, rows, kinds, taken, picked, max, curve, currency, stage, bestLabel, emptyLabel, takenLabel, totalLabel, cta, onchange, onbook, class: className }: {
    heading?: string
    subheading?: string
    rows: SeatRow[]
    kinds: SeatKind[]
    taken?: string[]
    picked?: string[]
    max?: number
    curve?: number
    currency?: string
    stage?: string
    bestLabel?: string
    emptyLabel?: string
    takenLabel?: string
    totalLabel?: string
    cta?: string
    onchange?: (event: SeatPick) => void
    onbook?: (event: SeatPick) => void
    class?: string
  } = $props()

  const controller = createSeatPicker({
    heading: untrack(() => heading),
    subheading: untrack(() => subheading),
    rows: untrack(() => rows),
    kinds: untrack(() => kinds),
    taken: untrack(() => taken),
    picked: untrack(() => picked),
    max: untrack(() => max),
    curve: untrack(() => curve),
    currency: untrack(() => currency),
    stage: untrack(() => stage),
    bestLabel: untrack(() => bestLabel),
    emptyLabel: untrack(() => emptyLabel),
    takenLabel: untrack(() => takenLabel),
    totalLabel: untrack(() => totalLabel),
    cta: untrack(() => cta),
    onChange: (event) => onchange?.(event),
    onBook: (event) => onbook?.(event),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setHeading(heading))
  $effect(() => controller.setSubheading(subheading))
  $effect(() => controller.setRows(rows))
  $effect(() => controller.setKinds(kinds))
  $effect(() => controller.setTaken(taken))
  $effect(() => controller.setPicked(picked))
  $effect(() => controller.setMax(max))
  $effect(() => controller.setCurve(curve))
  $effect(() => controller.setCurrency(currency))
  $effect(() => controller.setStage(stage))
  $effect(() => controller.setBestLabel(bestLabel))
  $effect(() => controller.setEmptyLabel(emptyLabel))
  $effect(() => controller.setTakenLabel(takenLabel))
  $effect(() => controller.setTotalLabel(totalLabel))
  $effect(() => controller.setCta(cta))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'seat-picker', controller: controller, agent: {'actions':{'pick':'Take a seat, or give it back: pass its id, such as \'C7\'.','best':'Pick the best seats left, side by side: pass how many.','book':'Book the seats picked.'},'confirm':{'book':'Book these seats.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<section data-slot="seat-picker" data-block="" data-us="" bind:this={root} data-visible={view.visible ? '' : undefined} class={className}>
  {#if view.heading}
    <header data-slot="block-head"><h2>{view.heading}</h2><p>{view.subheading}</p></header>
  {/if}
  <div data-slot="seat-picker-card">
    <div data-slot="seat-picker-hall">
      <p data-slot="seat-picker-stage">{view.stage}</p>
      <div data-slot="seat-picker-room" role="group" aria-label="Seats" style:--ratio={view.ratio} style:--cell={view.cell}>
        {#each view.seats as s (s.id)}
          <button type="button" data-slot="seat-picker-seat" data-id={s.id} aria-label={s.aria} aria-pressed={s.on ? 'true' : 'false'} aria-disabled={s.taken ? 'true' : undefined} tabindex={s.tab} onclick={() => controller.pick(s.id)} style:--x={s.x} style:--y={s.y} style:--turn={s.turn} style:--c={s.color} style:--late={s.late}>
            <svg viewBox="0 0 12 12" aria-hidden="true"><path d="m2.800 6.300 2.200 2.200 4.200-4.700"></path></svg>
          </button>
        {/each}
        {#if view.tip}
          <div data-slot="seat-picker-tip" aria-hidden="true" style:--x={view.tip?.x} style:--y={view.tip?.y} style:--c={view.tip?.color}>
            <small>{view.tip?.seat}</small>
            <b>{view.tip?.price}</b>
            <small>{view.tip?.kind}</small>
          </div>
        {/if}
      </div>
      <ul data-slot="seat-picker-key">
        {#each view.kinds as k (k.id)}
          <li style:--c={k.color}>
            <i aria-hidden="true"></i>
            <span>{k.label}</span>
            <b>{k.price}</b>
          </li>
        {/each}
        <li data-taken=""><i aria-hidden="true"></i><span>{view.takenLabel}</span></li>
      </ul>
    </div>
    <aside data-slot="seat-picker-side">
      <div data-slot="seat-picker-best" role="group" aria-label={view.bestLabel}>
        <span>{view.bestLabel}</span>
        {#each view.counts as c (c.n)}
          <button type="button" data-slot="seat-picker-count" aria-label={view.bestLabel + ' ' + c.n} onclick={() => controller.best(c.n)}>{c.n}</button>
        {/each}
      </div>
      {#if view.none}
        <p data-slot="seat-picker-empty">{view.emptyLabel}</p>
      {:else}
        <ul data-slot="seat-picker-list">
          {#each view.chosen as t (t.id)}
            <li style:--c={t.color}>
              <i aria-hidden="true"></i>
              <span>{t.label}</span>
              <b>{t.price}</b>
              <button type="button" aria-label={t.drop} onclick={() => controller.pick(t.id)}>
                <svg viewBox="0 0 12 12" aria-hidden="true"><path d="m3 3 6 6"></path><path d="m9 3-6 6"></path></svg>
              </button>
            </li>
          {/each}
        </ul>
      {/if}
      <p data-slot="seat-picker-total">
        <small>{view.totalLabel}</small>
        <NumberTicker value={view.total} format={view.format} />
      </p>
      <button type="button" data-slot="button" data-variant="solid" data-agent-confirm="Book these seats." disabled={view.none} onclick={() => controller.book()}>{view.cta}</button>
      <span data-slot="sr-only" role="status">{view.said}</span>
    </aside>
  </div>
</section>
