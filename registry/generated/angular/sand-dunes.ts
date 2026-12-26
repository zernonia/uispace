// Generated from registry/sand-dunes/sand-dunes.spec.mjs: edit the spec, then run `pnpm generate`.
// Rolling dunes at golden hour with sand streaming off the crests as the camera glides over them; the pointer steers and holding lifts the wind.
// Content: children of <us-sand-dunes>
import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, signal } from '@angular/core'
import { createSandDunes } from '@uispace/scenes/sand-dunes'

@Component({
  selector: 'us-sand-dunes',
  host: { style: 'display: contents' },
  template: `
    <div data-slot="sand-dunes" data-us [attr.class]="hostClass()">
      <canvas data-slot="sand-dunes-canvas" aria-hidden="true"></canvas>
      <div data-slot="sand-dunes-content">
        <ng-content>

        </ng-content>
      </div>
    </div>
  `,
})
export class SandDunes {
  readonly colors = input<string[]>()
  readonly speed = input<number>()

  /** The class on <us-sand-dunes>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createSandDunes({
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
      const el = host.querySelector<HTMLElement>('[data-slot="sand-dunes"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'sand-dunes', controller: this.controller })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
