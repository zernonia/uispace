// Generated from registry/schedule-editor/schedule-editor.spec.mjs: edit the spec, then run `pnpm generate`.
// Pick when something repeats in plain choices, read it back as a sentence, and get the cron rule. Shows the next runs too.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, output, signal } from '@angular/core'
import { createScheduleEditor } from '@uispace/core/schedule-editor'

import { SegmentedControl, SegmentedControlIndicator, SegmentedControlItem } from '@ui-sdk/angular/segmented-control'

@Component({
  selector: 'us-schedule-editor',
  imports: [SegmentedControl, SegmentedControlIndicator, SegmentedControlItem],
  host: { style: 'display: contents' },
  template: `
    <section data-slot="schedule-editor" role="group" data-us [attr.aria-label]="state().label" [attr.class]="hostClass()">
      <div data-slot="schedule-editor-row">
        <span data-slot="schedule-editor-label">Every</span>
        <div uiSegmentedControl [value]="state().every" data-part="schedule-editor-every" aria-label="Repeat every" (valueChange)="controller.repeat($any($event))">
          <span uiSegmentedControlIndicator></span>
          @for (x of state().choices; track x.id) {
            <button uiSegmentedControlItem [value]="x.id">{{ x.label }}</button>
          }
        </div>
      </div>
      @if (state().showDays) {
        <div data-slot="schedule-editor-row">
          <span data-slot="schedule-editor-label">On</span>
          <div data-slot="schedule-editor-days" role="group" aria-label="Days">
            @for (d of state().days; track d.id) {
              <button type="button" data-slot="schedule-editor-day" [attr.aria-label]="d.name" [attr.aria-pressed]="d.on ? 'true' : 'false'" (click)="controller.day(d.id)">{{ d.short }}</button>
            }
          </div>
        </div>
      }
      @if (state().showDate) {
        <div data-slot="schedule-editor-row">
          <span data-slot="schedule-editor-label">On day</span>
          <input data-slot="schedule-editor-field" data-field="date" type="number" min="1" max="31" aria-label="Day of the month" />
          @if (state().late) {
            <small>Shorter months are skipped.</small>
          }
        </div>
      }
      @if (state().showTime) {
        <div data-slot="schedule-editor-row">
          <span data-slot="schedule-editor-label">At</span>
          <input data-slot="schedule-editor-field" data-field="time" type="time" aria-label="Time" />
        </div>
      }
      @if (state().showMinute) {
        <div data-slot="schedule-editor-row">
          <span data-slot="schedule-editor-label">At</span>
          <input data-slot="schedule-editor-field" data-field="minute" type="number" min="0" max="59" aria-label="Minutes past the hour" />
          <small>minutes past the hour</small>
        </div>
      }
      <footer data-slot="schedule-editor-foot">
        <p data-slot="schedule-editor-text" aria-live="polite">{{ state().text }}</p>
        <code data-slot="schedule-editor-rule">{{ state().rule }}</code>
        <ol data-slot="schedule-editor-runs" aria-label="Next runs">
          @for (r of state().runs; track r.id) {
            <li [style.--i]="r.i"><span>{{ r.day }}</span><b>{{ r.time }}</b></li>
          }
        </ol>
      </footer>
    </section>
  `,
})
export class ScheduleEditor {
  readonly value = input<string>()
  readonly label = input<string>()
  readonly runs = input<number>()
  readonly from = input<string>()
  readonly valueChange = output<{ value: string; text: string }>()
  /** The class on <us-schedule-editor>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createScheduleEditor({
    value: undefined,
    label: undefined,
    runs: undefined,
    from: undefined,
    onValueChange: (event) => this.valueChange.emit(event),
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setValue(this.value()))
    effect(() => this.controller.setLabel(this.label()))
    effect(() => this.controller.setRuns(this.runs()))
    effect(() => this.controller.setFrom(this.from()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="schedule-editor"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'schedule-editor', controller: this.controller, agent: {'actions':{'repeat':'How often it runs: pass \'hour\', \'day\', \'week\' or \'month\'.','day':'Add or drop a weekday: pass 0 (Sunday) to 6 (Saturday).','at':'The time of day: pass \'HH:MM\'.','minutePast':'For hourly runs, the minute past the hour: pass 0 to 59.','onDate':'For monthly runs, the day of the month: pass 1 to 31.'}} })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
