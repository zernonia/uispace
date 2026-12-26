// Generated from registry/galaxy/galaxy.spec.mjs: edit the spec, then run `pnpm generate`.
// A spiral galaxy of glowing stars, inner ones orbiting faster; the pointer tilts the disc.
// Content: children of <us-galaxy>
import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, signal } from '@angular/core'
import { createGalaxy } from '@uispace/scenes/galaxy'

@Component({
  selector: 'us-galaxy',
  host: { style: 'display: contents' },
  template: `
    <div data-slot="galaxy" data-us [attr.class]="hostClass()">
      <canvas data-slot="galaxy-canvas" aria-hidden="true"></canvas>
      <div data-slot="galaxy-content">
        <ng-content>

        </ng-content>
      </div>
    </div>
  `,
})
export class Galaxy {
  readonly colors = input<string[]>()
  readonly speed = input<number>()

  /** The class on <us-galaxy>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createGalaxy({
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
      const el = host.querySelector<HTMLElement>('[data-slot="galaxy"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'galaxy', controller: this.controller })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
