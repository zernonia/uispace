// Generated from registry/pro/dice-roll/dice-roll.spec.mjs: edit the spec, then run `pnpm generate`.
// Two dice on a felt tray; a click throws them tumbling across the felt to bounce off the rim and settle on a face.
// Content: children of <us-dice-roll>
import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, signal } from '@angular/core'
import { createDiceRoll } from '@uispace/pro/dice-roll'

@Component({
  selector: 'us-dice-roll',
  host: { style: 'display: contents' },
  template: `
    <div data-slot="dice-roll" data-us [attr.class]="hostClass()">
      <canvas data-slot="dice-roll-canvas" aria-hidden="true"></canvas>
      <div data-slot="dice-roll-content">
        <ng-content>

        </ng-content>
      </div>
    </div>
  `,
})
export class DiceRoll {
  readonly colors = input<string[]>()
  readonly speed = input<number>()

  /** The class on <us-dice-roll>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createDiceRoll({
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
      const el = host.querySelector<HTMLElement>('[data-slot="dice-roll"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'dice-roll', controller: this.controller })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
