// Generated from registry/pro/flow-lines/flow-lines.spec.mjs: edit the spec, then run `pnpm generate`.
// Fine streaks combed along a slowly turning current; the pointer stirs a vortex into the flow.
// Content: children of <uv-flow-lines>
import { afterNextRender, ChangeDetectorRef, Component, contentChild, DestroyRef, ElementRef, effect, inject, input, output, signal, TemplateRef } from '@angular/core'
import { NgTemplateOutlet } from '@angular/common'
import { createFlowLines } from '@uiverse/pro/flow-lines'

@Component({
  selector: 'uv-flow-lines',
  imports: [NgTemplateOutlet],
  host: { style: 'display: contents' },
  template: `
    <div data-slot="flow-lines">
      <canvas data-slot="flow-lines-canvas" aria-hidden="true"></canvas>
      <div data-slot="flow-lines-content">
        <ng-content>

        </ng-content>
      </div>
    </div>
  `,
})
export class FlowLines {
  readonly colors = input<string[]>()
  readonly speed = input<number>()

  protected readonly controller = createFlowLines({
    colors: undefined,
    speed: undefined,
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setColors(this.colors()))
    effect(() => this.controller.setSpeed(this.speed()))
    afterNextRender(() => this.controller.mount(host.querySelector<HTMLElement>('[data-slot="flow-lines"]')!))
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
