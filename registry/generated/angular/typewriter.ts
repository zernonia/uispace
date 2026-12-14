// Generated from registry/typewriter/typewriter.spec.mjs: edit the spec, then run `pnpm generate`.
// Types a phrase, pauses, deletes it and types the next, with a blinking caret.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, signal } from '@angular/core'
import { NgTemplateOutlet } from '@angular/common'
import { createTypewriter } from '@uispace/core/typewriter'

@Component({
  selector: 'us-typewriter',
  imports: [NgTemplateOutlet],
  host: { style: 'display: contents' },
  template: `
    <span data-slot="typewriter" [attr.data-typing]="state().typing ? '' : undefined">
      <span data-slot="typewriter-text">{{ state().text }}</span>
      <span data-slot="typewriter-caret" aria-hidden="true"></span>
    </span>
  `,
})
export class Typewriter {
  readonly words = input.required<string[]>()

  protected readonly controller = createTypewriter({
    words: [] as string[],
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setWords(this.words()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="typewriter"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'typewriter', controller: this.controller })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
