// Generated from registry/pro/particle-text/particle-text.spec.mjs: edit the spec, then run `pnpm generate`.
// A word drawn in WebGL particles that spring into place, scatter from the pointer, and fly into the next word when the text changes.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, signal } from '@angular/core'
import { createParticleText } from '@uispace/pro/particle-text'

@Component({
  selector: 'us-particle-text',
  host: { style: 'display: contents' },
  template: `
    <div data-slot="particle-text" role="img" data-us [attr.aria-label]="state().text" [attr.class]="hostClass()">
      <canvas data-slot="particle-text-canvas" aria-hidden="true"></canvas>
    </div>
  `,
})
export class ParticleText {
  readonly text = input.required<string>()
  readonly color = input<string>()

  /** The class on <us-particle-text>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createParticleText({
    text: undefined as unknown as string,
    color: undefined,
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setText(this.text()))
    effect(() => this.controller.setColor(this.color()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="particle-text"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'particle-text', controller: this.controller })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
