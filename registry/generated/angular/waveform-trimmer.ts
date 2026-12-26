// Generated from registry/waveform-trimmer/waveform-trimmer.spec.mjs: edit the spec, then run `pnpm generate`.
// Trim a sound on its own waveform: pull two handles, keep the piece or cut it out, hear exactly that on a loop, and take it as a file.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, output, signal } from '@angular/core'
import { createWaveformTrimmer, type TrimChange } from '@uispace/core/waveform-trimmer'

import { SegmentedControl, SegmentedControlIndicator, SegmentedControlItem } from '@ui-sdk/angular/segmented-control'

@Component({
  selector: 'us-waveform-trimmer',
  imports: [SegmentedControl, SegmentedControlIndicator, SegmentedControlItem],
  host: { style: 'display: contents' },
  template: `
    <section data-slot="waveform-trimmer" role="group" data-us [attr.aria-label]="state().summary" [attr.data-status]="state().status" [attr.data-cut]="state().cut ? '' : undefined" [attr.data-playing]="state().playing ? '' : undefined" [attr.data-holding]="state().holding !== '' ? '' : undefined" [attr.class]="hostClass()" [style.--a]="state().a" [style.--b]="state().b">
      <header data-slot="waveform-trimmer-head">
        <span><b>{{ state().name }}</b><small>{{ state().full }}</small></span>
        <div uiSegmentedControl [value]="state().mode" data-part="waveform-trimmer-modes" aria-label="What to do with the piece" (valueChange)="controller.mode($any($event))">
          <span uiSegmentedControlIndicator></span>
          <button uiSegmentedControlItem value="keep">Keep</button>
          <button uiSegmentedControlItem value="cut">Cut out</button>
        </div>
      </header>
      <div data-slot="waveform-trimmer-track">
        <svg data-slot="waveform-trimmer-wave" viewBox="0 0 96 100" preserveAspectRatio="none" aria-hidden="true"><path [attr.d]="state().path"></path></svg>
        <svg data-slot="waveform-trimmer-wave" data-in viewBox="0 0 96 100" preserveAspectRatio="none" aria-hidden="true"><path [attr.d]="state().path"></path></svg>
        <div data-slot="waveform-trimmer-piece" aria-hidden="true"></div>
        <div data-slot="waveform-trimmer-handle" data-handle="start" role="slider" tabindex="0" aria-label="Start" aria-orientation="horizontal" [attr.aria-valuenow]="state().startNow" [attr.aria-valuemin]="0" [attr.aria-valuemax]="state().startMax" [attr.aria-valuetext]="state().startText" [attr.data-held]="state().holding === 'start' ? '' : undefined">
          <i aria-hidden="true"></i>
          <span aria-hidden="true">{{ state().start }}</span>
        </div>
        <div data-slot="waveform-trimmer-handle" data-handle="end" role="slider" tabindex="0" aria-label="End" aria-orientation="horizontal" [attr.aria-valuenow]="state().endNow" [attr.aria-valuemin]="state().endMin" [attr.aria-valuemax]="state().max" [attr.aria-valuetext]="state().endText" [attr.data-held]="state().holding === 'end' ? '' : undefined">
          <i aria-hidden="true"></i>
          <span aria-hidden="true">{{ state().end }}</span>
        </div>
        <div data-slot="waveform-trimmer-playhead" aria-hidden="true"></div>
        @if (!state().ready) {
          <p data-slot="waveform-trimmer-wait" role="status">{{ state().message }}</p>
        }
      </div>
      <footer data-slot="waveform-trimmer-foot">
        <button type="button" data-slot="waveform-trimmer-play" [attr.aria-label]="state().playing ? 'Stop' : 'Play the result'" [disabled]="!state().ready" (click)="controller.toggle()">
          @if (state().playing) {
            <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4.500 4.500h7v7h-7z"></path></svg>
          } @else {
            <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M5 3.200v9.600L12.800 8Z"></path></svg>
          }
        </button>
        <button type="button" data-slot="waveform-trimmer-loop" aria-label="Loop" [attr.aria-pressed]="state().loop ? 'true' : 'false'" (click)="controller.toggleLoop()">
          <svg viewBox="0 0 16 16" aria-hidden="true">
            <path d="M3 8.500V7a3 3 0 0 1 3-3h6.500"></path>
            <path d="m10.500 2 2 2-2 2"></path>
            <path d="M13 7.500V9a3 3 0 0 1-3 3H3.500"></path>
            <path d="m5.500 14-2-2 2-2"></path>
          </svg>
        </button>
        <span data-slot="waveform-trimmer-length"><small>Result</small><b>{{ state().length }}</b></span>
        <button type="button" data-slot="button" data-variant="solid" [disabled]="!state().ready" (click)="controller.save()">Save clip</button>
      </footer>
    </section>
  `,
})
export class WaveformTrimmer {
  readonly src = input.required<string | Blob>()
  readonly name = input<string>()
  readonly start = input<number>()
  readonly end = input<number>()
  readonly cut = input<boolean>()
  readonly loop = input<boolean>()
  readonly minLength = input<number>()
  readonly change = output<TrimChange>()
  readonly save = output<TrimChange & { file: Blob; name: string }>()
  /** The class on <us-waveform-trimmer>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createWaveformTrimmer({
    src: undefined as unknown as string | Blob,
    name: undefined,
    start: undefined,
    end: undefined,
    cut: undefined,
    loop: undefined,
    minLength: undefined,
    onChange: (event) => this.change.emit(event),
    onSave: (event) => this.save.emit(event),
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setSrc(this.src()))
    effect(() => this.controller.setName(this.name()))
    effect(() => this.controller.setStart(this.start()))
    effect(() => this.controller.setEnd(this.end()))
    effect(() => this.controller.setCut(this.cut()))
    effect(() => this.controller.setLoop(this.loop()))
    effect(() => this.controller.setMinLength(this.minLength()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="waveform-trimmer"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'waveform-trimmer', controller: this.controller, agent: {'actions':{'trim':'Set both ends in seconds: pass the start and the end.','mode':'Pass \'keep\' to keep what is between the handles, or \'cut\' to take it out.','toggle':'Play or stop the result.','toggleLoop':'Loop the result, or play it once.','save':'Make the file: it arrives in the save event.'}} })
      el.addEventListener('change', (e: Event) => { if (!(e instanceof CustomEvent)) e.stopPropagation() })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
