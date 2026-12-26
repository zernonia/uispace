// Generated from registry/pro/vinyl-player/vinyl-player.spec.mjs: edit the spec, then run `pnpm generate`.
// A turntable with grooves catching a moving sheen as the record spins; a click lifts or drops the tonearm and the platter spins up or winds down.
// Content: children of <us-vinyl-player>
import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, signal } from '@angular/core'
import { createVinylPlayer } from '@uispace/pro/vinyl-player'

@Component({
  selector: 'us-vinyl-player',
  host: { style: 'display: contents' },
  template: `
    <div data-slot="vinyl-player" data-us [attr.class]="hostClass()">
      <canvas data-slot="vinyl-player-canvas" aria-hidden="true"></canvas>
      <div data-slot="vinyl-player-content">
        <ng-content>

        </ng-content>
      </div>
    </div>
  `,
})
export class VinylPlayer {
  readonly colors = input<string[]>()
  readonly speed = input<number>()

  /** The class on <us-vinyl-player>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createVinylPlayer({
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
      const el = host.querySelector<HTMLElement>('[data-slot="vinyl-player"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'vinyl-player', controller: this.controller })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
