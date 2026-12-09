// Generated from registry/pro/gear-train/gear-train.spec.mjs: edit the spec, then run `pnpm generate`.
// Brass and steel gears meshing on a dark plate, each turning at the speed its teeth demand; the pointer drives them and a click reverses the train.
// Content: children of <uv-gear-train>
import { afterNextRender, ChangeDetectorRef, Component, contentChild, DestroyRef, ElementRef, effect, inject, input, output, signal, TemplateRef } from '@angular/core'
import { NgTemplateOutlet } from '@angular/common'
import { createGearTrain } from '@uiverse/pro/gear-train'

@Component({
  selector: 'uv-gear-train',
  imports: [NgTemplateOutlet],
  host: { style: 'display: contents' },
  template: `
    <div data-slot="gear-train">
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
    afterNextRender(() => this.controller.mount(host.querySelector<HTMLElement>('[data-slot="gear-train"]')!))
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
