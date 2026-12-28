// Generated from registry/curve-editor/curve-editor.spec.mjs: edit the spec, then run `pnpm generate`.
// Draw an easing or shape a spring by hand, see it move the moment you let go, and copy the CSS.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, output, signal } from '@angular/core'
import { createCurveEditor, type Bezier, type CurveMode, type CurveValue } from '@uispace/core/curve-editor'
import { NumberScrubber } from './number-scrubber'
import { SegmentedControl, SegmentedControlIndicator, SegmentedControlItem } from '@ui-sdk/angular/segmented-control'
import { Radio, RadioGroup } from '@ui-sdk/angular/radio'

@Component({
  selector: 'us-curve-editor',
  imports: [NumberScrubber, SegmentedControl, SegmentedControlIndicator, SegmentedControlItem, Radio, RadioGroup],
  host: { style: 'display: contents' },
  template: `
    <section data-slot="curve-editor" data-us [attr.aria-label]="state().label" [attr.data-mode]="state().mode" [attr.class]="hostClass()">
      <header data-slot="curve-editor-head">
        <b>{{ state().label }}</b>
        <div uiSegmentedControl [value]="state().mode" data-part="curve-editor-modes" aria-label="Kind of curve" (valueChange)="controller.mode($any($event))">
          <span uiSegmentedControlIndicator></span>
          <button uiSegmentedControlItem value="bezier">Bezier</button>
          <button uiSegmentedControlItem value="spring">Spring</button>
        </div>
      </header>
      <div data-slot="curve-editor-graph">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          <path data-line="edge" [attr.d]="'M0 ' + state().zero + 'H100M0 ' + state().one + 'H100'"></path>
          @if (!state().spring) {
            <path data-line="arm" [attr.d]="state().arm1 + state().arm2"></path>
          }
          <path data-line="curve" [attr.d]="state().path"></path>
        </svg>
        <i data-slot="curve-editor-dot" aria-hidden="true"></i>
        @if (!state().spring) {
          <button type="button" data-slot="curve-editor-handle" data-handle="a" role="slider" aria-label="Start handle" aria-valuenow="0" [attr.aria-valuetext]="state().aText" [style.--x]="state().ax" [style.--y]="state().ay"></button>
        }
        @if (!state().spring) {
          <button type="button" data-slot="curve-editor-handle" data-handle="b" role="slider" aria-label="End handle" aria-valuenow="0" [attr.aria-valuetext]="state().bText" [style.--x]="state().bx" [style.--y]="state().by"></button>
        }
        @if (state().spring) {
          <button type="button" data-slot="curve-editor-handle" data-handle="s" role="slider" aria-label="Spring" aria-valuenow="0" [attr.aria-valuetext]="state().sText" [style.--x]="state().sx" [style.--y]="state().sy"></button>
        }
      </div>
      <button type="button" data-slot="curve-editor-stage" aria-label="Play it again" (click)="controller.play()">
        <i data-slot="curve-editor-ball"></i>
        <i data-slot="curve-editor-tile"></i>
        <i data-slot="curve-editor-turn"></i>
      </button>
      <div uiRadioGroup [value]="state().preset" data-part="curve-editor-presets" data-variant="tiles" aria-label="Ready-made curves" (valueChange)="controller.preset($any($event))">
        @for (p of state().presets; track p.id) {
          <button uiRadio [value]="p.id">
            <svg viewBox="-1 -6 26 32" aria-hidden="true"><path [attr.d]="p.path"></path></svg>
            <span>{{ p.label }}</span>
          </button>
        }
      </div>
      <div data-slot="curve-editor-numbers">
        <us-number-scrubber label="Duration" unit="ms" [value]="state().duration" [min]="100" [max]="3000" [step]="10" (valueChange)="controller.time($event.value)"></us-number-scrubber>
        @if (state().spring) {
          <us-number-scrubber label="Bounce" unit="%" [value]="state().bounce" [min]="0" [max]="85" (valueChange)="controller.bounciness($event.value)"></us-number-scrubber>
        }
      </div>
      <div data-slot="curve-editor-css">
        <code>{{ state().css }}</code>
        <button type="button" data-slot="button" data-variant="solid" data-size="sm" (click)="controller.copy()">{{ state().copyLabel }}</button>
      </div>
    </section>
  `,
})
export class CurveEditor {
  readonly mode = input<CurveMode>()
  readonly bezier = input<Bezier>()
  readonly bounce = input<number>()
  readonly duration = input<number>()
  readonly label = input<string>()
  readonly change = output<CurveValue>()
  /** The class on <us-curve-editor>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createCurveEditor({
    mode: undefined,
    bezier: undefined,
    bounce: undefined,
    duration: undefined,
    label: undefined,
    onChange: (event) => this.change.emit(event),
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setMode(this.mode()))
    effect(() => this.controller.setBezier(this.bezier()))
    effect(() => this.controller.setBounce(this.bounce()))
    effect(() => this.controller.setDuration(this.duration()))
    effect(() => this.controller.setLabel(this.label()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="curve-editor"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'curve-editor', controller: this.controller, agent: {'actions':{'mode':'Pass \'bezier\' or \'spring\'.','preset':'Take a ready-made curve: \'out\', \'in-out\', \'over\', \'wind-up\' or \'in\' for a bezier; \'smooth\', \'snappy\', \'bouncy\' or \'wobbly\' for a spring.','time':'Set how long it takes, in milliseconds.','bounciness':'Set a spring’s bounce, 0 to 85.','play':'Play it.','copy':'Copy the CSS.'}} })
      el.addEventListener('change', (e: Event) => { if (!(e instanceof CustomEvent)) e.stopPropagation() })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
