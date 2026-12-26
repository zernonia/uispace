// Generated from registry/pro/point-wave/point-wave.spec.mjs: edit the spec, then run `pnpm generate`.
// A sea of glowing points rolling in waves; a swell rises under the pointer and each click drops a spreading ring.
// Content: children of <us-point-wave>
import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, signal } from '@angular/core'
import { createPointWave } from '@uispace/pro/point-wave'

@Component({
  selector: 'us-point-wave',
  host: { style: 'display: contents' },
  template: `
    <div data-slot="point-wave" data-us [attr.class]="hostClass()">
      <canvas data-slot="point-wave-canvas" aria-hidden="true"></canvas>
      <div data-slot="point-wave-content">
        <ng-content>

        </ng-content>
      </div>
    </div>
  `,
})
export class PointWave {
  readonly colors = input<string[]>()
  readonly speed = input<number>()

  /** The class on <us-point-wave>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createPointWave({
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
      const el = host.querySelector<HTMLElement>('[data-slot="point-wave"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'point-wave', controller: this.controller })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
