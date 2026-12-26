// Generated from registry/typewriter/typewriter.spec.mjs: edit the spec, then run `pnpm generate`.
// Types a phrase, pauses, deletes it and types the next, with a blinking caret.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, signal } from '@angular/core'
import { createTypewriter } from '@uispace/core/typewriter'

@Component({
  selector: 'us-typewriter',
  host: { style: 'display: contents' },
  template: `
    <span data-slot="typewriter" data-us [attr.data-typing]="state().typing ? '' : undefined" [attr.class]="hostClass()">
      <span data-slot="typewriter-text">{{ state().text }}</span>
      <span data-slot="typewriter-caret" aria-hidden="true"></span>
    </span>
  `,
})
export class Typewriter {
  readonly words = input.required<string[]>()

  /** The class on <us-typewriter>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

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
