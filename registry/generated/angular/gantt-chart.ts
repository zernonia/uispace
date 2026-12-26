// Generated from registry/gantt-chart/gantt-chart.spec.mjs: edit the spec, then run `pnpm generate`.
// A plan as bars over time, tied together by arrows. Drag a bar to move it, an edge to stretch it, and whatever waits for it moves along.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, output, signal } from '@angular/core'
import { createGanttChart, type GanttTask, type GanttScale, type GanttEdit } from '@uispace/core/gantt-chart'

import { SegmentedControl, SegmentedControlIndicator, SegmentedControlItem } from '@ui-sdk/angular/segmented-control'

@Component({
  selector: 'us-gantt-chart',
  imports: [SegmentedControl, SegmentedControlIndicator, SegmentedControlItem],
  host: { style: 'display: contents' },
  template: `
    <section data-slot="gantt-chart" data-us [attr.aria-label]="state().label" [attr.data-dragging]="state().dragging" [attr.data-scale]="state().scale" [attr.class]="hostClass()">
      <header data-slot="gantt-chart-bar-top">
        <h3>{{ state().label }}</h3>
        <span>{{ state().range }}</span>
        <div uiSegmentedControl [value]="state().scale" data-part="gantt-chart-scales" aria-label="Scale" (valueChange)="controller.zoom($any($event))">
          <span uiSegmentedControlIndicator></span>
          @for (s of state().scales; track s.id) {
            <button uiSegmentedControlItem [value]="s.id">{{ s.label }}</button>
          }
        </div>
      </header>
      <div data-slot="gantt-chart-view" [style.--wide]="state().wide" [style.--tall]="state().tall" [style.--unit]="state().unit" [style.--rest]="state().weekend">
        <div data-slot="gantt-chart-corner" aria-hidden="true">Task</div>
        <div data-slot="gantt-chart-dates" aria-hidden="true">
          @for (m of state().months; track m.id) {
            <b [style.--x]="m.x" [style.--w]="m.w"><span>{{ m.label }}</span></b>
          }
          @for (t of state().ticks; track t.id) {
            <span data-slot="gantt-chart-date" [attr.data-rest]="t.rest ? '' : undefined" [attr.data-today]="t.today ? '' : undefined" [style.--x]="t.x" [style.--w]="t.w">
              @if (t.sub) {
                <small>{{ t.sub }}</small>
              }
              <i>{{ t.label }}</i>
            </span>
          }
        </div>
        <div data-slot="gantt-chart-names">
          @for (r of state().rows; track r.id) {
            <div data-slot="gantt-chart-name" [attr.data-group]="r.group ? '' : undefined" [attr.data-picked]="r.picked ? '' : undefined" [style.--y]="r.y" [style.--h]="r.h" [style.--c]="r.color">
              @if (r.group) {
                <button type="button" data-slot="gantt-chart-fold" [attr.aria-expanded]="r.open ? 'true' : 'false'" (click)="controller.fold(r.label)">
                  <svg viewBox="0 0 16 16" aria-hidden="true"><path d="m6 4 4 4-4 4"></path></svg>
                  <span>{{ r.label }}</span>
                  <small>{{ r.sub }}</small>
                </button>
              } @else {
                <button type="button" data-slot="gantt-chart-open" (click)="controller.pick(r.id)">
                  @if (r.image) {
                    <img alt decoding="async" [attr.src]="r.image" />
                  }
                  <span>{{ r.label }}</span>
                </button>
              }
            </div>
          }
        </div>
        <div data-slot="gantt-chart-plot">
          @if (state().today) {
            <span data-slot="gantt-chart-today" aria-hidden="true" [style.--x]="state().today"></span>
          }
          <svg data-slot="gantt-chart-links" aria-hidden="true">
            @for (l of state().links; track l.id) {
              <g [attr.data-lit]="l.lit ? '' : undefined" [attr.data-dim]="l.dim ? '' : undefined">
                <path [attr.d]="l.d"></path>
                <path data-tip [attr.d]="l.tip"></path>
              </g>
            }
            @if (state().wire) {
              <path data-wire [attr.d]="state().wire"></path>
            }
          </svg>
          @for (b of state().bars; track b.id) {
            <div data-slot="gantt-chart-bar" [attr.data-id]="b.id" [attr.data-picked]="b.picked ? '' : undefined" [attr.data-dragging]="b.dragging ? '' : undefined" [attr.data-aim]="b.aim ? '' : undefined" [attr.data-milestone]="b.milestone ? '' : undefined" [attr.data-inside]="b.inside ? '' : undefined" [style.--c]="b.color" [style.--x]="b.x" [style.--y]="b.y" [style.--w]="b.w" [style.--done]="b.done">
              <button type="button" data-slot="gantt-chart-press" [attr.aria-label]="b.aria" [attr.aria-pressed]="b.picked ? 'true' : 'false'">
                <span data-slot="gantt-chart-done" aria-hidden="true"></span>
                <span data-slot="gantt-chart-label">{{ b.label }}</span>
              </button>
              <span data-grab="start" aria-hidden="true"></span>
              <span data-grab="end" aria-hidden="true"></span>
              <span data-grab="link" aria-hidden="true"></span>
            </div>
          }
        </div>
      </div>
      <p data-slot="sr-only" aria-live="polite">{{ state().said }}</p>
    </section>
  `,
})
export class GanttChart {
  readonly tasks = input.required<GanttTask[]>()
  readonly scale = input<GanttScale>()
  readonly today = input<string>()
  readonly label = input<string>()
  readonly tasksChange = output<{ tasks: GanttTask[]; task: GanttTask; change: GanttEdit; moved: string[] }>()
  readonly pick = output<{ task: GanttTask }>()
  readonly scaleChange = output<{ scale: GanttScale }>()
  /** The class on <us-gantt-chart>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createGanttChart({
    tasks: [] as GanttTask[],
    scale: undefined,
    today: undefined,
    label: undefined,
    onTasksChange: (event) => this.tasksChange.emit(event),
    onPick: (event) => this.pick.emit(event),
    onScaleChange: (event) => this.scaleChange.emit(event),
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setTasks(this.tasks()))
    effect(() => this.controller.setScale(this.scale()))
    effect(() => this.controller.setToday(this.today()))
    effect(() => this.controller.setLabel(this.label()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="gantt-chart"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'gantt-chart', controller: this.controller, agent: {'actions':{'zoom':'Show days, weeks or months: pass \'day\', \'week\' or \'month\'.','pick':'Pick a task: pass its id.','fold':'Fold or unfold a group: pass its name.','moveBy':'Move a task: pass its id and a number of days. What waits for it moves along.','stretchBy':'Make a task longer or shorter: pass its id and a number of days.','tie':'Make a task wait for another, or stop waiting: pass its id and the other’s.'}} })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
