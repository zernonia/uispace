// Generated from registry/pro/jelly-cube/jelly-cube.spec.mjs: edit the spec, then run `pnpm generate`.
// A translucent gummy cube that dents where pressed and jiggles back into shape when let go.
// Content: children of <us-jelly-cube>
import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, signal } from '@angular/core'
import { createJellyCube } from '@uispace/pro/jelly-cube'

@Component({
  selector: 'us-jelly-cube',
  host: { style: 'display: contents' },
  template: `
    <div data-slot="jelly-cube" data-us [attr.class]="hostClass()">
      <canvas data-slot="jelly-cube-canvas" aria-hidden="true"></canvas>
      <div data-slot="jelly-cube-content">
        <ng-content>

        </ng-content>
      </div>
    </div>
  `,
})
export class JellyCube {
  readonly colors = input<string[]>()
  readonly speed = input<number>()

  /** The class on <us-jelly-cube>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createJellyCube({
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
      const el = host.querySelector<HTMLElement>('[data-slot="jelly-cube"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'jelly-cube', controller: this.controller })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
