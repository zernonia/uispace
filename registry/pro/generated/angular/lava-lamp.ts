// Generated from registry/pro/lava-lamp/lava-lamp.spec.mjs: edit the spec, then run `pnpm generate`.
// A retro lava lamp whose glowing wax rises, stretches and sinks inside the glass; the pointer warms it and a click sends up a big blob.
// Content: children of <us-lava-lamp>
import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, signal } from '@angular/core'
import { createLavaLamp } from '@uispace/pro/lava-lamp'

@Component({
  selector: 'us-lava-lamp',
  host: { style: 'display: contents' },
  template: `
    <div data-slot="lava-lamp" data-us [attr.class]="hostClass()">
      <canvas data-slot="lava-lamp-canvas" aria-hidden="true"></canvas>
      <div data-slot="lava-lamp-content">
        <ng-content>

        </ng-content>
      </div>
    </div>
  `,
})
export class LavaLamp {
  readonly colors = input<string[]>()
  readonly speed = input<number>()

  /** The class on <us-lava-lamp>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createLavaLamp({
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
      const el = host.querySelector<HTMLElement>('[data-slot="lava-lamp"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'lava-lamp', controller: this.controller })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
