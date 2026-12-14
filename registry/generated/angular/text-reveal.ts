// Generated from registry/text-reveal/text-reveal.spec.mjs: edit the spec, then run `pnpm generate`.
// Text that rises into place word by word (or letter by letter) when it scrolls into view, and again when it changes.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, signal } from '@angular/core'
import { NgTemplateOutlet } from '@angular/common'
import { createTextReveal } from '@uispace/core/text-reveal'

@Component({
  selector: 'us-text-reveal',
  imports: [NgTemplateOutlet],
  host: { style: 'display: contents' },
  template: `
    <span data-slot="text-reveal">
      <span data-slot="sr-only">{{ state().text }}</span>
      @for (part of state().parts; track part.key) {
        <span data-slot="text-reveal-part" aria-hidden="true" [style.--i]="part.index">{{ part.text }}</span>
      }
    </span>
  `,
})
export class TextReveal {
  readonly text = input.required<string>()
  readonly by = input<'word' | 'letter'>()

  protected readonly controller = createTextReveal({
    text: undefined as unknown as string,
    by: undefined,
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setText(this.text()))
    effect(() => this.controller.setBy(this.by()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="text-reveal"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'text-reveal', controller: this.controller })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
