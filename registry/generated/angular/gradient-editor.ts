// Generated from registry/gradient-editor/gradient-editor.spec.mjs: edit the spec, then run `pnpm generate`.
// Build a gradient by hand: press the strip for a new colour, slide the stops, turn the line on the picture itself, and copy the CSS.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, output, signal } from '@angular/core'
import { createGradientEditor, type GradientValue } from '@uispace/core/gradient-editor'
import { NumberScrubber } from './number-scrubber'
import { SegmentedControl, SegmentedControlIndicator, SegmentedControlItem } from '@ui-sdk/angular/segmented-control'

@Component({
  selector: 'us-gradient-editor',
  imports: [NumberScrubber, SegmentedControl, SegmentedControlIndicator, SegmentedControlItem],
  host: { style: 'display: contents' },
  template: `
    <section data-slot="gradient-editor" data-us [attr.aria-label]="state().label" [attr.data-kind]="state().kind" [attr.class]="hostClass()">
      <div data-slot="gradient-editor-view" [style.--paint]="state().css">
        @if (state().turns) {
          <button type="button" data-slot="gradient-editor-knob" role="slider" aria-label="Angle" aria-valuemin="0" aria-valuemax="359" [attr.aria-valuenow]="state().angle" [attr.aria-valuetext]="state().angle + ' degrees'" [style.--x]="state().kx" [style.--y]="state().ky"></button>
        }
      </div>
      <div data-slot="gradient-editor-strip" role="group" aria-label="Colours. Press between two to add one" [style.--paint]="state().strip">
        @for (x of state().stops; track x.id) {
          <button type="button" data-slot="gradient-editor-stop" role="slider" aria-label="Colour stop" aria-valuemin="0" aria-valuemax="100" [attr.data-stop]="x.id" [attr.aria-valuenow]="x.now" [attr.aria-valuetext]="x.said" [attr.data-picked]="x.picked ? '' : undefined" [attr.data-away]="x.away ? '' : undefined" [style.--x]="x.x" [style.--c]="x.color"></button>
        }
      </div>
      <div data-slot="gradient-editor-row">
        <span data-slot="gradient-editor-swatch">
          <input data-slot="gradient-editor-color" type="color" aria-label="Colour of this stop" />
          <input data-slot="gradient-editor-hex" type="text" aria-label="Hex" autocomplete="off" maxlength="7" />
        </span>
        <us-number-scrubber label="At" unit="%" [value]="state().at" [min]="0" [max]="100" (valueChange)="controller.place($event.value)"></us-number-scrubber>
        <button type="button" data-slot="button" data-variant="outline" data-size="sm" [disabled]="!state().canRemove" (click)="controller.remove()">Remove</button>
      </div>
      <div data-slot="gradient-editor-row">
        <div uiSegmentedControl [value]="state().kind" data-part="gradient-editor-kinds" aria-label="Kind of gradient" (valueChange)="controller.kind($any($event))">
          <span uiSegmentedControlIndicator></span>
          <button uiSegmentedControlItem value="linear">Linear</button>
          <button uiSegmentedControlItem value="radial">Radial</button>
          <button uiSegmentedControlItem value="conic">Conic</button>
        </div>
        @if (state().turns) {
          <us-number-scrubber label="Angle" unit="°" [value]="state().angle" [min]="0" [max]="360" (valueChange)="controller.turn($event.value)"></us-number-scrubber>
        }
      </div>
      <footer data-slot="gradient-editor-foot">
        <button type="button" data-slot="button" data-variant="outline" data-size="sm" (click)="controller.flip()">Flip</button>
        <button type="button" data-slot="button" data-variant="outline" data-size="sm" [attr.aria-pressed]="state().smooth ? 'true' : 'false'" (click)="controller.toggleSmooth()">Smooth</button>
        <button type="button" data-slot="button" data-variant="solid" data-size="sm" (click)="controller.copy()">{{ state().copyLabel }}</button>
      </footer>
    </section>
  `,
})
export class GradientEditor {
  readonly value = input<GradientValue>()
  readonly label = input<string>()
  readonly change = output<GradientValue & { css: string }>()
  /** The class on <us-gradient-editor>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createGradientEditor({
    value: undefined,
    label: undefined,
    onChange: (event) => this.change.emit(event),
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setValue(this.value()))
    effect(() => this.controller.setLabel(this.label()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="gradient-editor"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'gradient-editor', controller: this.controller, agent: {'actions':{'kind':'Pass \'linear\', \'radial\' or \'conic\'.','turn':'Set the angle in degrees.','flip':'Put the colours in the other order.','toggleSmooth':'Mix the colours in oklab, or plainly.','copy':'Copy the CSS.'}} })
      el.addEventListener('change', (e: Event) => { if (!(e instanceof CustomEvent)) e.stopPropagation() })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
