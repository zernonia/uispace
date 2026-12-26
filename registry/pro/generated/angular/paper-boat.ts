// Generated from registry/pro/paper-boat/paper-boat.spec.mjs: edit the spec, then run `pnpm generate`.
// A folded paper boat bobbing on a rainy puddle with rings spreading where drops land; rain falls under the pointer and a click rocks the boat.
// Content: children of <us-paper-boat>
import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, signal } from '@angular/core'
import { createPaperBoat } from '@uispace/pro/paper-boat'

@Component({
  selector: 'us-paper-boat',
  host: { style: 'display: contents' },
  template: `
    <div data-slot="paper-boat" data-us [attr.class]="hostClass()">
      <canvas data-slot="paper-boat-canvas" aria-hidden="true"></canvas>
      <div data-slot="paper-boat-content">
        <ng-content>

        </ng-content>
      </div>
    </div>
  `,
})
export class PaperBoat {
  readonly colors = input<string[]>()
  readonly speed = input<number>()

  /** The class on <us-paper-boat>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createPaperBoat({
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
      const el = host.querySelector<HTMLElement>('[data-slot="paper-boat"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'paper-boat', controller: this.controller })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
