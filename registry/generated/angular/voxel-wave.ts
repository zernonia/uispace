// Generated from registry/voxel-wave/voxel-wave.spec.mjs: edit the spec, then run `pnpm generate`.
// A field of little cubes rising and falling in a wave; cubes jump under the pointer and a click rolls a ripple outward.
// Content: children of <us-voxel-wave>
import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, signal } from '@angular/core'
import { createVoxelWave } from '@uispace/scenes/voxel-wave'

@Component({
  selector: 'us-voxel-wave',
  host: { style: 'display: contents' },
  template: `
    <div data-slot="voxel-wave" data-us [attr.class]="hostClass()">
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

  /** The class on <us-voxel-wave>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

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
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="voxel-wave"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'voxel-wave', controller: this.controller })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
