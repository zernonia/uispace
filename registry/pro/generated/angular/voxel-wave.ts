// Generated from registry/pro/voxel-wave/voxel-wave.spec.mjs: edit the spec, then run `pnpm generate`.
// A field of little cubes rising and falling in a wave; cubes jump under the pointer and a click rolls a ripple outward.
// Content: children of <uv-voxel-wave>
import { afterNextRender, ChangeDetectorRef, Component, contentChild, DestroyRef, ElementRef, effect, inject, input, output, signal, TemplateRef } from '@angular/core'
import { NgTemplateOutlet } from '@angular/common'
import { createVoxelWave } from '@uiverse/pro/voxel-wave'

@Component({
  selector: 'uv-voxel-wave',
  imports: [NgTemplateOutlet],
  host: { style: 'display: contents' },
  template: `
    <div data-slot="voxel-wave">
      <canvas data-slot="voxel-wave-canvas" aria-hidden="true"></canvas>
      <div data-slot="voxel-wave-content">
        <ng-content>

        </ng-content>
      </div>
    </div>
  `,
})
export class VoxelWave {
  readonly colors = input<string[]>()
  readonly speed = input<number>()

  protected readonly controller = createVoxelWave({
    colors: undefined,
    speed: undefined,
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setColors(this.colors()))
    effect(() => this.controller.setSpeed(this.speed()))
    afterNextRender(() => this.controller.mount(host.querySelector<HTMLElement>('[data-slot="voxel-wave"]')!))
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
