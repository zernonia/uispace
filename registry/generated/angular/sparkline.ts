// Generated from registry/sparkline/sparkline.spec.mjs: edit the spec, then run `pnpm generate`.
// A word-sized trend line for tables and stat cards: it draws itself in, ends on a dot that breathes, and colours itself by direction.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, signal } from '@angular/core'
import { createSparkline } from '@uispace/core/sparkline'

@Component({
  selector: 'us-sparkline',
  host: { style: 'display: contents' },
  template: `
    <span data-slot="sparkline" role="img" data-us [attr.aria-label]="state().aria" [attr.data-tone]="state().tone" [attr.class]="hostClass()">
      <svg data-slot="sparkline-svg" viewBox="0 0 100 32" preserveAspectRatio="none" aria-hidden="true">
        <path data-slot="sparkline-area" [attr.d]="state().area"></path>
        <path data-slot="sparkline-line" [attr.d]="state().line"></path>
      </svg>
      <span data-slot="sparkline-dot" aria-hidden="true" [style.--x]="state().dotX" [style.--y]="state().dotY"></span>
    </span>
  `,
})
export class Sparkline {
  readonly data = input.required<number[]>()
  readonly label = input<string>()
  readonly tone = input<'auto' | 'neutral' | 'up' | 'down'>()
  readonly format = input<Intl.NumberFormatOptions>()

  /** The class on <us-sparkline>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createSparkline({
    data: [] as number[],
    label: undefined,
    tone: undefined,
    format: undefined,
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setData(this.data()))
    effect(() => this.controller.setLabel(this.label()))
    effect(() => this.controller.setTone(this.tone()))
    effect(() => this.controller.setFormat(this.format()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="sparkline"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'sparkline', controller: this.controller })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
