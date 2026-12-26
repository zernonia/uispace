// Generated from registry/qr-code/qr-code.spec.mjs: edit the spec, then run `pnpm generate`.
// Any text or link as a scannable QR code, crisp at any size and in the theme colour; it ripples in on change.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, signal } from '@angular/core'
import { createQrCode, type QrLevel } from '@uispace/core/qr-code'

@Component({
  selector: 'us-qr-code',
  host: { style: 'display: contents' },
  template: `
    <div data-slot="qr-code" role="img" data-us [attr.aria-label]="state().label" [attr.class]="hostClass()">
      <canvas data-slot="qr-code-canvas" aria-hidden="true"></canvas>
    </div>
  `,
})
export class QrCode {
  readonly value = input.required<string>()
  readonly level = input<QrLevel>()
  readonly label = input<string>()

  /** The class on <us-qr-code>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createQrCode({
    value: undefined as unknown as string,
    level: undefined,
    label: undefined,
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setValue(this.value()))
    effect(() => this.controller.setLevel(this.level()))
    effect(() => this.controller.setLabel(this.label()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="qr-code"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'qr-code', controller: this.controller })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
