// Generated from registry/pro/synth-terrain/synth-terrain.spec.mjs: edit the spec, then run `pnpm generate`.
// An endless wireframe landscape rolling toward a striped sun; the pointer steers, holding speeds up.
// Content: children of <us-synth-terrain>
import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, signal } from '@angular/core'
import { createSynthTerrain } from '@uispace/pro/synth-terrain'

@Component({
  selector: 'us-synth-terrain',
  host: { style: 'display: contents' },
  template: `
    <div data-slot="synth-terrain" data-us [attr.class]="hostClass()">
      <canvas data-slot="synth-terrain-canvas" aria-hidden="true"></canvas>
      <div data-slot="synth-terrain-content">
        <ng-content>

        </ng-content>
      </div>
    </div>
  `,
})
export class SynthTerrain {
  readonly colors = input<string[]>()
  readonly speed = input<number>()

  /** The class on <us-synth-terrain>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createSynthTerrain({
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
      const el = host.querySelector<HTMLElement>('[data-slot="synth-terrain"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'synth-terrain', controller: this.controller })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
