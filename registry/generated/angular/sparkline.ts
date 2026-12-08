// Generated from registry/sparkline/sparkline.spec.mjs: edit the spec, then run `pnpm generate`.
// A word-sized trend line for tables and stat cards: it draws itself in, ends on a dot that breathes, and colours itself by direction.

import { afterNextRender, ChangeDetectorRef, Component, contentChild, DestroyRef, ElementRef, effect, inject, input, output, signal, TemplateRef } from '@angular/core'
import { NgTemplateOutlet } from '@angular/common'
import { createSparkline } from '@uiverse/core/sparkline'

@Component({
  selector: 'uv-sparkline',
  imports: [NgTemplateOutlet],
  host: { style: 'display: contents' },
  template: `
    <span data-slot="sparkline" role="img" [attr.aria-label]="state().aria" [attr.data-tone]="state().tone">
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
    afterNextRender(() => this.controller.mount(host.querySelector<HTMLElement>('[data-slot="sparkline"]')!))
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
