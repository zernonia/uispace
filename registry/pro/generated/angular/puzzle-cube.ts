// Generated from registry/pro/puzzle-cube/puzzle-cube.spec.mjs: edit the spec, then run `pnpm generate`.
// A 3×3 twisty cube turning one layer at a time on its own; the pointer turns the cube and a click twists faster.
// Content: children of <us-puzzle-cube>
import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, signal } from '@angular/core'
import { createPuzzleCube } from '@uispace/pro/puzzle-cube'

@Component({
  selector: 'us-puzzle-cube',
  host: { style: 'display: contents' },
  template: `
    <div data-slot="puzzle-cube" data-us [attr.class]="hostClass()">
      <canvas data-slot="puzzle-cube-canvas" aria-hidden="true"></canvas>
      <div data-slot="puzzle-cube-content">
        <ng-content>

        </ng-content>
      </div>
    </div>
  `,
})
export class PuzzleCube {
  readonly colors = input<string[]>()
  readonly speed = input<number>()

  /** The class on <us-puzzle-cube>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createPuzzleCube({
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
      const el = host.querySelector<HTMLElement>('[data-slot="puzzle-cube"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'puzzle-cube', controller: this.controller })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
