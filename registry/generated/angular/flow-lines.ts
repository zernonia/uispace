// Generated from registry/flow-lines/flow-lines.spec.mjs: edit the spec, then run `pnpm generate`.
// Fine streaks combed along a slowly turning current; the pointer stirs a vortex into the flow.
// Content: children of <us-flow-lines>
import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, signal } from '@angular/core'
import { createFlowLines } from '@uispace/scenes/flow-lines'

@Component({
  selector: 'us-flow-lines',
  host: { style: 'display: contents' },
  template: `
    <div data-slot="flow-lines" data-us [attr.class]="hostClass()">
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

  /** The class on <us-flow-lines>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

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
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="flow-lines"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'flow-lines', controller: this.controller })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
