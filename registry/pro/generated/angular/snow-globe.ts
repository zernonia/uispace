// Generated from registry/pro/snow-globe/snow-globe.spec.mjs: edit the spec, then run `pnpm generate`.
// A glass globe around a tiny winter forest with snow drifting down; click to shake it and watch the snow settle.
// Content: children of <us-snow-globe>
import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, signal } from '@angular/core'
import { createSnowGlobe } from '@uispace/pro/snow-globe'

@Component({
  selector: 'us-snow-globe',
  host: { style: 'display: contents' },
  template: `
    <div data-slot="snow-globe" data-us [attr.class]="hostClass()">
      <canvas data-slot="snow-globe-canvas" aria-hidden="true"></canvas>
      <div data-slot="snow-globe-content">
        <ng-content>

        </ng-content>
      </div>
    </div>
  `,
})
export class SnowGlobe {
  readonly colors = input<string[]>()
  readonly speed = input<number>()

  /** The class on <us-snow-globe>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createSnowGlobe({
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
      const el = host.querySelector<HTMLElement>('[data-slot="snow-globe"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'snow-globe', controller: this.controller })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
