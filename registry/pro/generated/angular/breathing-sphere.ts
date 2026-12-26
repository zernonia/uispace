// Generated from registry/pro/breathing-sphere/breathing-sphere.spec.mjs: edit the spec, then run `pnpm generate`.
// A sphere of dots that slowly breathes; dots rise toward the pointer, holding makes it hold its breath.
// Content: children of <us-breathing-sphere>
import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, signal } from '@angular/core'
import { createBreathingSphere } from '@uispace/pro/breathing-sphere'

@Component({
  selector: 'us-breathing-sphere',
  host: { style: 'display: contents' },
  template: `
    <div data-slot="breathing-sphere" data-us [attr.class]="hostClass()">
      <canvas data-slot="breathing-sphere-canvas" aria-hidden="true"></canvas>
      <div data-slot="breathing-sphere-content">
        <ng-content>

        </ng-content>
      </div>
    </div>
  `,
})
export class BreathingSphere {
  readonly colors = input<string[]>()
  readonly speed = input<number>()

  /** The class on <us-breathing-sphere>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createBreathingSphere({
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
      const el = host.querySelector<HTMLElement>('[data-slot="breathing-sphere"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'breathing-sphere', controller: this.controller })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
