// Generated from registry/kbd/kbd.spec.mjs: edit the spec, then run `pnpm generate`.
// A keyboard shortcut as keycaps ("mod+k" shows ⌘ K on a Mac); the keys press down when it is typed.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, signal } from '@angular/core'
import { NgTemplateOutlet } from '@angular/common'
import { createKbd } from '@uispace/core/kbd'

@Component({
  selector: 'us-kbd',
  imports: [NgTemplateOutlet],
  host: { style: 'display: contents' },
  template: `
    <span data-slot="kbd-group" [attr.data-pressed]="state().pressed ? '' : undefined">
      @for (key of state().keys; track key.id) {
        <kbd data-slot="kbd">{{ key.label }}</kbd>
      }
    </span>
  `,
})
export class Kbd {
  readonly keys = input.required<string[] | string>()

  protected readonly controller = createKbd({
    keys: undefined as unknown as string[] | string,
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setKeys(this.keys()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="kbd-group"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'kbd', controller: this.controller })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
