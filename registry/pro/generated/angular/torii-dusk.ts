// Generated from registry/pro/torii-dusk/torii-dusk.spec.mjs: edit the spec, then run `pnpm generate`.
// A vermilion shrine gate standing in still water at dusk, mist on the surface and lanterns drifting past; the pointer swings the view and a click brightens the lanterns.
// Content: children of <us-torii-dusk>
import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, signal } from '@angular/core'
import { createToriiDusk } from '@uispace/pro/torii-dusk'

@Component({
  selector: 'us-torii-dusk',
  host: { style: 'display: contents' },
  template: `
    <div data-slot="torii-dusk" data-us [attr.class]="hostClass()">
      <canvas data-slot="torii-dusk-canvas" aria-hidden="true"></canvas>
      <div data-slot="torii-dusk-content">
        <ng-content>

        </ng-content>
      </div>
    </div>
  `,
})
export class ToriiDusk {
  readonly colors = input<string[]>()
  readonly speed = input<number>()

  /** The class on <us-torii-dusk>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createToriiDusk({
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
      const el = host.querySelector<HTMLElement>('[data-slot="torii-dusk"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'torii-dusk', controller: this.controller })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
