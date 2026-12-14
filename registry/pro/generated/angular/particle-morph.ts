// Generated from registry/pro/particle-morph/particle-morph.spec.mjs: edit the spec, then run `pnpm generate`.
// Thousands of particles flowing between a sphere, torus, helix and cube; click for the next shape.
// Content: children of <us-particle-morph>
import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, signal } from '@angular/core'
import { NgTemplateOutlet } from '@angular/common'
import { createParticleMorph } from '@uispace/pro/particle-morph'

@Component({
  selector: 'us-particle-morph',
  imports: [NgTemplateOutlet],
  host: { style: 'display: contents' },
  template: `
    <div data-slot="particle-morph">
      <canvas data-slot="particle-morph-canvas" aria-hidden="true"></canvas>
      <div data-slot="particle-morph-content">
        <ng-content>

        </ng-content>
      </div>
    </div>
  `,
})
export class ParticleMorph {
  readonly colors = input<string[]>()
  readonly speed = input<number>()

  protected readonly controller = createParticleMorph({
    colors: undefined,
    speed: undefined,
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setColors(this.colors()))
    effect(() => this.controller.setSpeed(this.speed()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="particle-morph"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'particle-morph', controller: this.controller })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
