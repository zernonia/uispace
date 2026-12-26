// Generated from registry/confetti/confetti.spec.mjs: edit the spec, then run `pnpm generate`.
// Wrap a button: clicking it bursts confetti from the click, tumbling and falling around it.
// Content: children of <us-confetti>
import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, signal } from '@angular/core'
import { createConfetti } from '@uispace/core/confetti'

@Component({
  selector: 'us-confetti',
  host: { style: 'display: contents' },
  template: `
    <span data-slot="confetti" data-us [attr.class]="hostClass()">
      <canvas data-slot="confetti-canvas" hidden aria-hidden="true"></canvas>
      <ng-content>

      </ng-content>
    </span>
  `,
})
export class Confetti {
  readonly colors = input<string[]>()

  /** The class on <us-confetti>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createConfetti({
    colors: undefined,
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setColors(this.colors()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="confetti"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'confetti', controller: this.controller, agent: {'actions':{'burst':'Fire a burst of confetti from the centre.'}} })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
