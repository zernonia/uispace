// Generated from registry/pro/plasma-ball/plasma-ball.spec.mjs: edit the spec, then run `pnpm generate`.
// A glass globe of lightning tendrils; one reaches for the pointer and holding makes them crackle.
// Content: children of <us-plasma-ball>
import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, signal } from '@angular/core'
import { createPlasmaBall } from '@uispace/pro/plasma-ball'

@Component({
  selector: 'us-plasma-ball',
  host: { style: 'display: contents' },
  template: `
    <div data-slot="plasma-ball" data-us [attr.class]="hostClass()">
      <canvas data-slot="plasma-ball-canvas" aria-hidden="true"></canvas>
      <div data-slot="plasma-ball-content">
        <ng-content>

        </ng-content>
      </div>
    </div>
  `,
})
export class PlasmaBall {
  readonly colors = input<string[]>()
  readonly speed = input<number>()

  /** The class on <us-plasma-ball>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createPlasmaBall({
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
      const el = host.querySelector<HTMLElement>('[data-slot="plasma-ball"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'plasma-ball', controller: this.controller })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
