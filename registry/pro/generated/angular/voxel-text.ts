// Generated from registry/pro/voxel-text/voxel-text.spec.mjs: edit the spec, then run `pnpm generate`.
// Your word built from glossy blocks that tumble in and lock into place; the pointer pushes blocks aside and a click blows the word apart.
// Content: children of <us-voxel-text>
import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, signal } from '@angular/core'
import { createVoxelText } from '@uispace/pro/voxel-text'

@Component({
  selector: 'us-voxel-text',
  host: { style: 'display: contents' },
  template: `
    <div data-slot="voxel-text" data-us [attr.class]="hostClass()">
      <canvas data-slot="voxel-text-canvas" aria-hidden="true"></canvas>
      <div data-slot="voxel-text-content">
        <ng-content>

        </ng-content>
      </div>
    </div>
  `,
})
export class VoxelText {
  readonly colors = input<string[]>()
  readonly speed = input<number>()
  readonly text = input<string>()

  /** The class on <us-voxel-text>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createVoxelText({
    colors: undefined,
    speed: undefined,
    text: undefined,
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setColors(this.colors()))
    effect(() => this.controller.setSpeed(this.speed()))
    effect(() => this.controller.setText(this.text()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="voxel-text"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'voxel-text', controller: this.controller })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
