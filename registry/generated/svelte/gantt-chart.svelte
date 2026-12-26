<script lang="ts">
  // Generated from registry/gantt-chart/gantt-chart.spec.mjs: edit the spec, then run `pnpm generate`.
  // A plan as bars over time, tied together by arrows. Drag a bar to move it, an edge to stretch it, and whatever waits for it moves along.
  import { onMount, untrack } from 'svelte'
  import { createGanttChart, type GanttTask, type GanttScale, type GanttEdit } from '@uispace/core/gantt-chart'

  import { SegmentedControl, SegmentedControlIndicator, SegmentedControlItem } from '@ui-sdk/svelte/segmented-control'

  let { tasks, scale, today, label, ontaskschange, onpick, onscalechange, class: className }: {
    tasks: GanttTask[]
    scale?: GanttScale
    today?: string
    label?: string
    ontaskschange?: (event: { tasks: GanttTask[]; task: GanttTask; change: GanttEdit; moved: string[] }) => void
    onpick?: (event: { task: GanttTask }) => void
    onscalechange?: (event: { scale: GanttScale }) => void
    class?: string
  } = $props()

  const controller = createGanttChart({
    tasks: untrack(() => tasks),
    scale: untrack(() => scale),
    today: untrack(() => today),
    label: untrack(() => label),
    onTasksChange: (event) => ontaskschange?.(event),
    onPick: (event) => onpick?.(event),
    onScaleChange: (event) => onscalechange?.(event),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setTasks(tasks))
  $effect(() => controller.setScale(scale))
  $effect(() => controller.setToday(today))
  $effect(() => controller.setLabel(label))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'gantt-chart', controller: controller, agent: {'actions':{'zoom':'Show days, weeks or months: pass \'day\', \'week\' or \'month\'.','pick':'Pick a task: pass its id.','fold':'Fold or unfold a group: pass its name.','moveBy':'Move a task: pass its id and a number of days. What waits for it moves along.','stretchBy':'Make a task longer or shorter: pass its id and a number of days.','tie':'Make a task wait for another, or stop waiting: pass its id and the other’s.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<section data-slot="gantt-chart" data-us="" bind:this={root} aria-label={view.label} data-dragging={view.dragging} data-scale={view.scale} class={className}>
  <header data-slot="gantt-chart-bar-top">
    <h3>{view.label}</h3>
    <span>{view.range}</span>
    <SegmentedControl data-part="gantt-chart-scales" aria-label="Scale" value={view.scale} onValueChange={($value: any) => controller.zoom($value)}>
      <SegmentedControlIndicator></SegmentedControlIndicator>
      {#each view.scales as s (s.id)}
        <SegmentedControlItem value={s.id}>{s.label}</SegmentedControlItem>
      {/each}
    </SegmentedControl>
  </header>
  <div data-slot="gantt-chart-view" style:--wide={view.wide} style:--tall={view.tall} style:--unit={view.unit} style:--rest={view.weekend}>
    <div data-slot="gantt-chart-corner" aria-hidden="true">Task</div>
    <div data-slot="gantt-chart-dates" aria-hidden="true">
      {#each view.months as m (m.id)}
        <b style:--x={m.x} style:--w={m.w}><span>{m.label}</span></b>
      {/each}
      {#each view.ticks as t (t.id)}
        <span data-slot="gantt-chart-date" data-rest={t.rest ? '' : undefined} data-today={t.today ? '' : undefined} style:--x={t.x} style:--w={t.w}>
          {#if t.sub}
            <small>{t.sub}</small>
          {/if}
          <i>{t.label}</i>
        </span>
      {/each}
    </div>
    <div data-slot="gantt-chart-names">
      {#each view.rows as r (r.id)}
        <div data-slot="gantt-chart-name" data-group={r.group ? '' : undefined} data-picked={r.picked ? '' : undefined} style:--y={r.y} style:--h={r.h} style:--c={r.color}>
          {#if r.group}
            <button type="button" data-slot="gantt-chart-fold" aria-expanded={r.open ? 'true' : 'false'} onclick={() => controller.fold(r.label)}>
              <svg viewBox="0 0 16 16" aria-hidden="true"><path d="m6 4 4 4-4 4"></path></svg>
              <span>{r.label}</span>
              <small>{r.sub}</small>
            </button>
          {:else}
            <button type="button" data-slot="gantt-chart-open" onclick={() => controller.pick(r.id)}>
              {#if r.image}
                <img alt="" decoding="async" src={r.image} />
              {/if}
              <span>{r.label}</span>
            </button>
          {/if}
        </div>
      {/each}
    </div>
    <div data-slot="gantt-chart-plot">
      {#if view.today}
        <span data-slot="gantt-chart-today" aria-hidden="true" style:--x={view.today}></span>
      {/if}
      <svg data-slot="gantt-chart-links" aria-hidden="true">
        {#each view.links as l (l.id)}
          <g data-lit={l.lit ? '' : undefined} data-dim={l.dim ? '' : undefined}><path d={l.d}></path><path data-tip="" d={l.tip}></path></g>
        {/each}
        {#if view.wire}
          <path data-wire="" d={view.wire}></path>
        {/if}
      </svg>
      {#each view.bars as b (b.id)}
        <div data-slot="gantt-chart-bar" data-id={b.id} data-picked={b.picked ? '' : undefined} data-dragging={b.dragging ? '' : undefined} data-aim={b.aim ? '' : undefined} data-milestone={b.milestone ? '' : undefined} data-inside={b.inside ? '' : undefined} style:--c={b.color} style:--x={b.x} style:--y={b.y} style:--w={b.w} style:--done={b.done}>
          <button type="button" data-slot="gantt-chart-press" aria-label={b.aria} aria-pressed={b.picked ? 'true' : 'false'}>
            <span data-slot="gantt-chart-done" aria-hidden="true"></span>
            <span data-slot="gantt-chart-label">{b.label}</span>
          </button>
          <span data-grab="start" aria-hidden="true"></span>
          <span data-grab="end" aria-hidden="true"></span>
          <span data-grab="link" aria-hidden="true"></span>
        </div>
      {/each}
    </div>
  </div>
  <p data-slot="sr-only" aria-live="polite">{view.said}</p>
</section>
