// Generated from registry/pro/gear-train/gear-train.spec.mjs: edit the spec, then run `pnpm generate`.
// Brass and steel gears meshing on a dark plate, each turning at the speed its teeth demand; the pointer drives them and a click reverses the train.
// Content: children of <us-gear-train>
import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, signal } from '@angular/core'
import { createGearTrain } from '@uispace/pro/gear-train'

@Component({
  selector: 'us-gear-train',
  host: { style: 'display: contents' },
  template: `
    <div data-slot="gear-train" data-us [attr.class]="hostClass()">
      <canvas data-slot="gear-train-canvas" aria-hidden="true"></canvas>
      <div data-slot="gear-train-content">
        <ng-content>

        </ng-content>
      </div>
    </div>
  `,
})
export class GearTrain {
  readonly colors = input<string[]>()
  readonly speed = input<number>()

  /** The class on <us-gear-train>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createGearTrain({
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
      const el = host.querySelector<HTMLElement>('[data-slot="gear-train"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'gear-train', controller: this.controller })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
