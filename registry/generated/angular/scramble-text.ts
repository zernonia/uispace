// Generated from registry/scramble-text/scramble-text.spec.mjs: edit the spec, then run `pnpm generate`.
// Letters churn through random glyphs and settle into the text, on show, on change and on hover.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, signal } from '@angular/core'
import { createScrambleText } from '@uispace/core/scramble-text'

@Component({
  selector: 'us-scramble-text',
  host: { style: 'display: contents' },
  template: `
    <span data-slot="scramble-text" data-us [attr.class]="hostClass()">
      <span data-slot="sr-only">{{ state().text }}</span>
      @for (char of state().chars; track char.key) {
        <span data-slot="scramble-text-char" aria-hidden="true" [attr.data-settled]="char.settled ? '' : undefined">{{ char.char }}</span>
      }
    </span>
  `,
})
export class ScrambleText {
  readonly text = input.required<string>()

  /** The class on <us-scramble-text>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createScrambleText({
    text: undefined as unknown as string,
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setText(this.text()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="scramble-text"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'scramble-text', controller: this.controller })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
