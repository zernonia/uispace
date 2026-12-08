// Generated from registry/qr-code/qr-code.spec.mjs: edit the spec, then run `pnpm generate`.
// Any text or link as a scannable QR code, crisp at any size and in the theme colour; it ripples in on change.

import { afterNextRender, ChangeDetectorRef, Component, contentChild, DestroyRef, ElementRef, effect, inject, input, output, signal, TemplateRef } from '@angular/core'
import { NgTemplateOutlet } from '@angular/common'
import { createQrCode, type QrLevel } from '@uiverse/core/qr-code'

@Component({
  selector: 'uv-qr-code',
  imports: [NgTemplateOutlet],
  host: { style: 'display: contents' },
  template: `
    <div data-slot="qr-code">
      <canvas data-slot="qr-code-canvas" role="img" [attr.aria-label]="state().label"></canvas>
    </div>
  `,
})
export class QrCode {
  readonly value = input.required<string>()
  readonly level = input<QrLevel>()
  readonly label = input<string>()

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
    afterNextRender(() => this.controller.mount(host.querySelector<HTMLElement>('[data-slot="qr-code"]')!))
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
