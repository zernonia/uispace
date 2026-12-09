// Generated from registry/pro/voxel-text/voxel-text.spec.mjs: edit the spec, then run `pnpm generate`.
// Your word built from glossy blocks that tumble in and lock into place; the pointer pushes blocks aside and a click blows the word apart.
// Content: children of <uv-voxel-text>
import { afterNextRender, ChangeDetectorRef, Component, contentChild, DestroyRef, ElementRef, effect, inject, input, output, signal, TemplateRef } from '@angular/core'
import { NgTemplateOutlet } from '@angular/common'
import { createVoxelText } from '@uiverse/pro/voxel-text'

@Component({
  selector: 'uv-voxel-text',
  imports: [NgTemplateOutlet],
  host: { style: 'display: contents' },
  template: `
    <div data-slot="voxel-text">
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
    afterNextRender(() => this.controller.mount(host.querySelector<HTMLElement>('[data-slot="voxel-text"]')!))
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
