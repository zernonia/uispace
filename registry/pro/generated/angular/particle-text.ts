// Generated from registry/pro/particle-text/particle-text.spec.mjs: edit the spec, then run `pnpm generate`.
// A word drawn in WebGL particles that spring into place, scatter from the pointer, and fly into the next word when the text changes.

import { afterNextRender, ChangeDetectorRef, Component, contentChild, DestroyRef, ElementRef, effect, inject, input, output, signal, TemplateRef } from '@angular/core'
import { NgTemplateOutlet } from '@angular/common'
import { createParticleText } from '@uiverse/pro/particle-text'

@Component({
  selector: 'uv-particle-text',
  imports: [NgTemplateOutlet],
  host: { style: 'display: contents' },
  template: `
    <div data-slot="particle-text" role="img" [attr.aria-label]="state().text">
      <canvas data-slot="particle-text-canvas" aria-hidden="true"></canvas>
    </div>
  `,
})
export class ParticleText {
  readonly text = input.required<string>()
  readonly color = input<string>()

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
    afterNextRender(() => this.controller.mount(host.querySelector<HTMLElement>('[data-slot="particle-text"]')!))
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
