// Generated from registry/pro/dice-roll/dice-roll.spec.mjs: edit the spec, then run `pnpm generate`.
// Two dice on a felt tray; a click throws them tumbling across the felt to bounce off the rim and settle on a face.
// Content: children of <uv-dice-roll>
import { afterNextRender, ChangeDetectorRef, Component, contentChild, DestroyRef, ElementRef, effect, inject, input, output, signal, TemplateRef } from '@angular/core'
import { NgTemplateOutlet } from '@angular/common'
import { createDiceRoll } from '@uiverse/pro/dice-roll'

@Component({
  selector: 'uv-dice-roll',
  imports: [NgTemplateOutlet],
  host: { style: 'display: contents' },
  template: `
    <div data-slot="dice-roll">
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
    afterNextRender(() => this.controller.mount(host.querySelector<HTMLElement>('[data-slot="dice-roll"]')!))
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
