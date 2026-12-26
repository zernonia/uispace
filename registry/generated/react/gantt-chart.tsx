'use client'
// Generated from registry/gantt-chart/gantt-chart.spec.mjs: edit the spec, then run `pnpm generate`.
// A plan as bars over time, tied together by arrows. Drag a bar to move it, an edge to stretch it, and whatever waits for it moves along.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from 'react'
import { createGanttChart, type GanttTask, type GanttScale, type GanttEdit } from '@uispace/core/gantt-chart'

import { SegmentedControl, SegmentedControlIndicator, SegmentedControlItem } from '@ui-sdk/react/segmented-control'

export interface GanttChartProps {
  tasks: GanttTask[]
  scale?: GanttScale
  today?: string
  label?: string
  onTasksChange?: (event: { tasks: GanttTask[]; task: GanttTask; change: GanttEdit; moved: string[] }) => void
  onPick?: (event: { task: GanttTask }) => void
  onScaleChange?: (event: { scale: GanttScale }) => void

  /** Added to the root element's classes. */
  className?: string
}

export function GanttChart(props: GanttChartProps) {
  const [controller] = useState(() => createGanttChart({ tasks: props.tasks, scale: props.scale, today: props.today, label: props.label }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['section']>(null)

  // Latest handlers on every render, so callers can pass inline functions.
  useEffect(() => {
    controller.setOptions({ onTasksChange: props.onTasksChange, onPick: props.onPick, onScaleChange: props.onScaleChange })
  })
  useEffect(() => controller.setTasks(props.tasks), [controller, props.tasks])
  useEffect(() => controller.setScale(props.scale), [controller, props.scale])
  useEffect(() => controller.setToday(props.today), [controller, props.today])
  useEffect(() => controller.setLabel(props.label), [controller, props.label])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'gantt-chart', controller: controller, agent: {'actions':{'zoom':'Show days, weeks or months: pass \'day\', \'week\' or \'month\'.','pick':'Pick a task: pass its id.','fold':'Fold or unfold a group: pass its name.','moveBy':'Move a task: pass its id and a number of days. What waits for it moves along.','stretchBy':'Make a task longer or shorter: pass its id and a number of days.','tie':'Make a task wait for another, or stop waiting: pass its id and the other’s.'}} })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <section data-slot="gantt-chart" data-us="" ref={root} aria-label={state.label} data-dragging={state.dragging} data-scale={state.scale} className={props.className}>
      <header data-slot="gantt-chart-bar-top">
        <h3>{state.label}</h3>
        <span>{state.range}</span>
        <SegmentedControl data-part="gantt-chart-scales" aria-label="Scale" value={state.scale} onValueChange={($value: any) => controller.zoom($value)}>
          <SegmentedControlIndicator></SegmentedControlIndicator>
          {state.scales.map((s) => (
            <SegmentedControlItem key={s.id} value={s.id}>{s.label}</SegmentedControlItem>
          ))}
        </SegmentedControl>
      </header>
      <div data-slot="gantt-chart-view" style={{ '--wide': state.wide, '--tall': state.tall, '--unit': state.unit, '--rest': state.weekend } as CSSProperties}>
        <div data-slot="gantt-chart-corner" aria-hidden="true">Task</div>
        <div data-slot="gantt-chart-dates" aria-hidden="true">
          {state.months.map((m) => (
            <b key={m.id} style={{ '--x': m.x, '--w': m.w } as CSSProperties}><span>{m.label}</span></b>
          ))}
          {state.ticks.map((t) => (
            <span key={t.id} data-slot="gantt-chart-date" data-rest={t.rest ? '' : undefined} data-today={t.today ? '' : undefined} style={{ '--x': t.x, '--w': t.w } as CSSProperties}>
              {t.sub ? (
                <small>{t.sub}</small>
              ) : null}
              <i>{t.label}</i>
            </span>
          ))}
        </div>
        <div data-slot="gantt-chart-names">
          {state.rows.map((r) => (
            <div key={r.id} data-slot="gantt-chart-name" data-group={r.group ? '' : undefined} data-picked={r.picked ? '' : undefined} style={{ '--y': r.y, '--h': r.h, '--c': r.color } as CSSProperties}>
              {r.group ? (
                <button type="button" data-slot="gantt-chart-fold" aria-expanded={r.open ? 'true' : 'false'} onClick={() => controller.fold(r.label)}>
                  <svg viewBox="0 0 16 16" aria-hidden="true"><path d="m6 4 4 4-4 4"></path></svg>
                  <span>{r.label}</span>
                  <small>{r.sub}</small>
                </button>
              ) : (
                <button type="button" data-slot="gantt-chart-open" onClick={() => controller.pick(r.id)}>
                  {r.image ? (
                    <img alt="" decoding="async" src={r.image} />
                  ) : null}
                  <span>{r.label}</span>
                </button>
              )}
            </div>
          ))}
        </div>
        <div data-slot="gantt-chart-plot">
          {state.today ? (
            <span data-slot="gantt-chart-today" aria-hidden="true" style={{ '--x': state.today } as CSSProperties}></span>
          ) : null}
          <svg data-slot="gantt-chart-links" aria-hidden="true">
            {state.links.map((l) => (
              <g key={l.id} data-lit={l.lit ? '' : undefined} data-dim={l.dim ? '' : undefined}><path d={l.d}></path><path data-tip="" d={l.tip}></path></g>
            ))}
            {state.wire ? (
              <path data-wire="" d={state.wire}></path>
            ) : null}
          </svg>
          {state.bars.map((b) => (
            <div key={b.id} data-slot="gantt-chart-bar" data-id={b.id} data-picked={b.picked ? '' : undefined} data-dragging={b.dragging ? '' : undefined} data-aim={b.aim ? '' : undefined} data-milestone={b.milestone ? '' : undefined} data-inside={b.inside ? '' : undefined} style={{ '--c': b.color, '--x': b.x, '--y': b.y, '--w': b.w, '--done': b.done } as CSSProperties}>
              <button type="button" data-slot="gantt-chart-press" aria-label={b.aria} aria-pressed={b.picked ? 'true' : 'false'}>
                <span data-slot="gantt-chart-done" aria-hidden="true"></span>
                <span data-slot="gantt-chart-label">{b.label}</span>
              </button>
              <span data-grab="start" aria-hidden="true"></span>
              <span data-grab="end" aria-hidden="true"></span>
              <span data-grab="link" aria-hidden="true"></span>
            </div>
          ))}
        </div>
      </div>
      <p data-slot="sr-only" aria-live="polite">{state.said}</p>
    </section>
  )
}
