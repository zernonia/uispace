// Generated from registry/gantt-chart/gantt-chart.spec.mjs: edit the spec, then run `pnpm generate`.
// A plan as bars over time, tied together by arrows. Drag a bar to move it, an edge to stretch it, and whatever waits for it moves along.
import { createEffect, createSignal, For, onSettled, Show } from 'solid-js'
import { createGanttChart, type GanttTask, type GanttScale, type GanttEdit } from '@uispace/core/gantt-chart'

import { SegmentedControl, SegmentedControlIndicator, SegmentedControlItem } from '@ui-sdk/solid/segmented-control'

export interface GanttChartProps {
  tasks: GanttTask[]
  scale?: GanttScale
  today?: string
  label?: string
  onTasksChange?: (event: { tasks: GanttTask[]; task: GanttTask; change: GanttEdit; moved: string[] }) => void
  onPick?: (event: { task: GanttTask }) => void
  onScaleChange?: (event: { scale: GanttScale }) => void

  /** Added to the root element's classes. */
  class?: string
}

export function GanttChart(props: GanttChartProps) {
  const controller = createGanttChart({
    tasks: props.tasks,
    scale: props.scale,
    today: props.today,
    label: props.label,
    onTasksChange: (event) => props.onTasksChange?.(event),
    onPick: (event) => props.onPick?.(event),
    onScaleChange: (event) => props.onScaleChange?.(event),
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['section']

  createEffect(() => props.tasks, (value) => controller.setTasks(value))
  createEffect(() => props.scale, (value) => controller.setScale(value))
  createEffect(() => props.today, (value) => controller.setToday(value))
  createEffect(() => props.label, (value) => controller.setLabel(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'gantt-chart', controller: controller, agent: {'actions':{'zoom':'Show days, weeks or months: pass \'day\', \'week\' or \'month\'.','pick':'Pick a task: pass its id.','fold':'Fold or unfold a group: pass its name.','moveBy':'Move a task: pass its id and a number of days. What waits for it moves along.','stretchBy':'Make a task longer or shorter: pass its id and a number of days.','tie':'Make a task wait for another, or stop waiting: pass its id and the other’s.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <section data-slot="gantt-chart" data-us="" ref={root} aria-label={state().label} data-dragging={state().dragging} data-scale={state().scale} class={props.class}>
      <header data-slot="gantt-chart-bar-top">
        <h3>{state().label}</h3>
        <span>{state().range}</span>
        <SegmentedControl data-part="gantt-chart-scales" aria-label="Scale" value={state().scale} onValueChange={($value: any) => controller.zoom($value)}>
          <SegmentedControlIndicator></SegmentedControlIndicator>
          <For each={state().scales} keyed={(s: any) => s.id}>
            {(s$: () => any) => (
              <SegmentedControlItem value={s$().id}>{s$().label}</SegmentedControlItem>
            )}
          </For>
        </SegmentedControl>
      </header>
      <div data-slot="gantt-chart-view" style={{ '--wide': state().wide, '--tall': state().tall, '--unit': state().unit, '--rest': state().weekend }}>
        <div data-slot="gantt-chart-corner" aria-hidden="true">Task</div>
        <div data-slot="gantt-chart-dates" aria-hidden="true">
          <For each={state().months} keyed={(m: any) => m.id}>
            {(m$: () => any) => (
              <b style={{ '--x': m$().x, '--w': m$().w }}><span>{m$().label}</span></b>
            )}
          </For>
          <For each={state().ticks} keyed={(t: any) => t.id}>
            {(t$: () => any) => (
              <span data-slot="gantt-chart-date" data-rest={t$().rest ? '' : undefined} data-today={t$().today ? '' : undefined} style={{ '--x': t$().x, '--w': t$().w }}>
                <Show when={t$().sub}>
                  <small>{t$().sub}</small>
                </Show>
                <i>{t$().label}</i>
              </span>
            )}
          </For>
        </div>
        <div data-slot="gantt-chart-names">
          <For each={state().rows} keyed={(r: any) => r.id}>
            {(r$: () => any) => (
              <div data-slot="gantt-chart-name" data-group={r$().group ? '' : undefined} data-picked={r$().picked ? '' : undefined} style={{ '--y': r$().y, '--h': r$().h, '--c': r$().color }}>
                <Show when={r$().group} fallback={<button type="button" data-slot="gantt-chart-open" onClick={() => controller.pick(r$().id)}>
                  <Show when={r$().image}>
                    <img alt="" decoding="async" src={r$().image} />
                  </Show>
                  <span>{r$().label}</span>
                </button>}>
                  <button type="button" data-slot="gantt-chart-fold" aria-expanded={r$().open ? 'true' : 'false'} onClick={() => controller.fold(r$().label)}>
                    <svg viewBox="0 0 16 16" aria-hidden="true"><path d="m6 4 4 4-4 4"></path></svg>
                    <span>{r$().label}</span>
                    <small>{r$().sub}</small>
                  </button>
                </Show>
              </div>
            )}
          </For>
        </div>
        <div data-slot="gantt-chart-plot">
          <Show when={state().today}>
            <span data-slot="gantt-chart-today" aria-hidden="true" style={{ '--x': state().today }}></span>
          </Show>
          <svg data-slot="gantt-chart-links" aria-hidden="true">
            <For each={state().links} keyed={(l: any) => l.id}>
              {(l$: () => any) => (
                <g data-lit={l$().lit ? '' : undefined} data-dim={l$().dim ? '' : undefined}>
                  <path d={l$().d}></path>
                  <path data-tip="" d={l$().tip}></path>
                </g>
              )}
            </For>
            <Show when={state().wire}>
              <path data-wire="" d={state().wire}></path>
            </Show>
          </svg>
          <For each={state().bars} keyed={(b: any) => b.id}>
            {(b$: () => any) => (
              <div data-slot="gantt-chart-bar" data-id={b$().id} data-picked={b$().picked ? '' : undefined} data-dragging={b$().dragging ? '' : undefined} data-aim={b$().aim ? '' : undefined} data-milestone={b$().milestone ? '' : undefined} data-inside={b$().inside ? '' : undefined} style={{ '--c': b$().color, '--x': b$().x, '--y': b$().y, '--w': b$().w, '--done': b$().done }}>
                <button type="button" data-slot="gantt-chart-press" aria-label={b$().aria} aria-pressed={b$().picked ? 'true' : 'false'}>
                  <span data-slot="gantt-chart-done" aria-hidden="true"></span>
                  <span data-slot="gantt-chart-label">{b$().label}</span>
                </button>
                <span data-grab="start" aria-hidden="true"></span>
                <span data-grab="end" aria-hidden="true"></span>
                <span data-grab="link" aria-hidden="true"></span>
              </div>
            )}
          </For>
        </div>
      </div>
      <p data-slot="sr-only" aria-live="polite">{state().said}</p>
    </section>
  )
}
