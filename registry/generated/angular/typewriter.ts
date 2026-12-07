// Generated from registry/typewriter/typewriter.spec.mjs: edit the spec, then run `pnpm generate`.
// Types a phrase, pauses, deletes it and types the next, with a blinking caret.

import { afterNextRender, ChangeDetectorRef, Component, contentChild, DestroyRef, ElementRef, effect, inject, input, output, signal, TemplateRef } from '@angular/core'
import { NgTemplateOutlet } from '@angular/common'
import { createTypewriter } from '@uiverse/core/typewriter'

@Component({
  selector: 'uv-typewriter',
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
    afterNextRender(() => this.controller.mount(host.querySelector<HTMLElement>('[data-slot="typewriter"]')!))
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
