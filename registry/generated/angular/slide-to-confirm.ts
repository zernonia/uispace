// Generated from registry/slide-to-confirm/slide-to-confirm.spec.mjs: edit the spec, then run `pnpm generate`.
// For payments, deletes and anything that can’t be taken back: slide the handle across, or hold until it fills. Let go early and it springs back.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, output, signal } from '@angular/core'
import { createSlideToConfirm, type ConfirmMode, type ConfirmStatus } from '@uispace/core/slide-to-confirm'

@Component({
  selector: 'us-slide-to-confirm',
  host: { style: 'display: contents' },
  template: `
    <div data-slot="slide-to-confirm" data-us [attr.data-mode]="state().mode" [attr.data-tone]="state().tone" [attr.data-status]="state().status" [attr.data-armed]="state().armed ? '' : undefined" [attr.data-disabled]="state().disabled ? '' : undefined" [attr.class]="hostClass()">
      <div data-slot="slide-to-confirm-track">
        <span data-slot="slide-to-confirm-label" aria-hidden="true">{{ state().armed ? state().hint : state().said }}</span>
        <span data-slot="slide-to-confirm-fill" aria-hidden="true">
          <span data-slot="slide-to-confirm-label">{{ state().armed ? state().hint : state().said }}</span>
        </span>
        <button type="button" data-slot="slide-to-confirm-thumb" [attr.aria-label]="state().label" [disabled]="state().disabled" [attr.aria-disabled]="state().busy ? 'true' : undefined">
          <svg viewBox="0 0 20 20" aria-hidden="true" data-icon="go">
            <path d="m5 4.500 5.500 5.500L5 15.500M10.500 4.500 16 10l-5.500 5.500"></path>
          </svg>
          <svg viewBox="0 0 20 20" aria-hidden="true" data-icon="wait"><path d="M10 3a7 7 0 1 0 7 7"></path></svg>
          <svg viewBox="0 0 20 20" aria-hidden="true" data-icon="done"><path d="m4.500 10.500 3.800 3.800 7.500-8.300"></path></svg>
          <svg viewBox="0 0 20 20" aria-hidden="true" data-icon="failed"><path d="m5.500 5.500 9 9M14.500 5.500l-9 9"></path></svg>
        </button>
      </div>
      <span data-slot="sr-only" role="status">{{ state().live }}</span>
    </div>
  `,
})
export class SlideToConfirm {
  readonly label = input<string>()
  readonly mode = input<ConfirmMode>()
  readonly tone = input<'primary' | 'danger'>()
  readonly status = input<ConfirmStatus>()
  readonly pendingLabel = input<string>()
  readonly doneLabel = input<string>()
  readonly failedLabel = input<string>()
  readonly holdFor = input<number>()
  readonly disabled = input<boolean>()
  readonly confirm = output<{ mode: ConfirmMode }>()
  /** The class on <us-slide-to-confirm>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createSlideToConfirm({
    label: undefined,
    mode: undefined,
    tone: undefined,
    status: undefined,
    pendingLabel: undefined,
    doneLabel: undefined,
    failedLabel: undefined,
    holdFor: undefined,
    disabled: undefined,
    onConfirm: (event) => this.confirm.emit(event),
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setLabel(this.label()))
    effect(() => this.controller.setMode(this.mode()))
    effect(() => this.controller.setTone(this.tone()))
    effect(() => this.controller.setStatus(this.status()))
    effect(() => this.controller.setPendingLabel(this.pendingLabel()))
    effect(() => this.controller.setDoneLabel(this.doneLabel()))
    effect(() => this.controller.setFailedLabel(this.failedLabel()))
    effect(() => this.controller.setHoldFor(this.holdFor()))
    effect(() => this.controller.setDisabled(this.disabled()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="slide-to-confirm"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'slide-to-confirm', controller: this.controller, agent: {'actions':{'reset':'Make it ready to be confirmed again.'}} })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
