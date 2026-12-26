// Generated from registry/pro/pendulum-wave/pendulum-wave.spec.mjs: edit the spec, then run `pnpm generate`.
// A row of pendulums of slightly different lengths drifting in and out of step into snakes, waves and chaos; a click lets them all go again.
// Content: children of <us-pendulum-wave>
import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, signal } from '@angular/core'
import { createPendulumWave } from '@uispace/pro/pendulum-wave'

@Component({
  selector: 'us-pendulum-wave',
  host: { style: 'display: contents' },
  template: `
    <div data-slot="pendulum-wave" data-us [attr.class]="hostClass()">
      <canvas data-slot="pendulum-wave-canvas" aria-hidden="true"></canvas>
      <div data-slot="pendulum-wave-content">
        <ng-content>

        </ng-content>
      </div>
    </div>
  `,
})
export class PendulumWave {
  readonly colors = input<string[]>()
  readonly speed = input<number>()

  /** The class on <us-pendulum-wave>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createPendulumWave({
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
      const el = host.querySelector<HTMLElement>('[data-slot="pendulum-wave"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'pendulum-wave', controller: this.controller })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
