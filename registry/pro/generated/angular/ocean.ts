// Generated from registry/pro/ocean/ocean.spec.mjs: edit the spec, then run `pnpm generate`.
// Open water at dusk with long swells and foam under a low sun; the pointer moves the sun, holding whips up the sea.
// Content: children of <us-ocean>
import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, signal } from '@angular/core'
import { createOcean } from '@uispace/pro/ocean'

@Component({
  selector: 'us-ocean',
  host: { style: 'display: contents' },
  template: `
    <div data-slot="ocean" data-us [attr.class]="hostClass()">
      <canvas data-slot="ocean-canvas" aria-hidden="true"></canvas>
      <div data-slot="ocean-content">
        <ng-content>

        </ng-content>
      </div>
    </div>
  `,
})
export class Ocean {
  readonly colors = input<string[]>()
  readonly speed = input<number>()

  /** The class on <us-ocean>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createOcean({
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
      const el = host.querySelector<HTMLElement>('[data-slot="ocean"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'ocean', controller: this.controller })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
