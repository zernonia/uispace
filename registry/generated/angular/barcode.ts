// Generated from registry/barcode/barcode.spec.mjs: edit the spec, then run `pnpm generate`.
// Barcodes that scan: Code 128, EAN-13, UPC-A and Code 39 as crisp SVG, with the check digit worked out for you. The bars grow in when the value changes.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, signal } from '@angular/core'
import { createBarcode, type BarcodeFormat } from '@uispace/core/barcode'

@Component({
  selector: 'us-barcode',
  host: { style: 'display: contents' },
  template: `
    <figure data-slot="barcode" data-us [attr.data-invalid]="state().ok ? undefined : ''" [attr.class]="hostClass()">
      @if (state().ok) {
        <svg data-slot="barcode-bars" preserveAspectRatio="none" role="img" [attr.viewBox]="state().box" [attr.aria-label]="state().label" [style.--w]="state().width">
          @for (b of state().bars; track b.id) {
            <rect y="0" height="60" [attr.x]="b.x" [attr.width]="b.w" [style.--d]="b.d"></rect>
          }
        </svg>
      } @else {
        <p data-slot="barcode-error" role="alert">{{ state().label }}</p>
      }
      @if (state().text) {
        <figcaption data-slot="barcode-text" aria-hidden="true">{{ state().text }}</figcaption>
      }
    </figure>
  `,
})
export class Barcode {
  readonly value = input.required<string>()
  readonly format = input<BarcodeFormat>()
  readonly showText = input<boolean>()
  readonly label = input<string>()

  /** The class on <us-barcode>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createBarcode({
    value: undefined as unknown as string,
    format: undefined,
    showText: undefined,
    label: undefined,
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setValue(this.value()))
    effect(() => this.controller.setFormat(this.format()))
    effect(() => this.controller.setShowText(this.showText()))
    effect(() => this.controller.setLabel(this.label()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="barcode"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'barcode', controller: this.controller })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
