// Generated from registry/pro/bird-flock/bird-flock.spec.mjs: edit the spec, then run `pnpm generate`.
// A murmuration of paper birds wheeling across a dusk sky; the flock chases the pointer and startles on a click.
// Content: children of <us-bird-flock>
import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, signal } from '@angular/core'
import { createBirdFlock } from '@uispace/pro/bird-flock'

@Component({
  selector: 'us-bird-flock',
  host: { style: 'display: contents' },
  template: `
    <div data-slot="bird-flock" data-us [attr.class]="hostClass()">
      <canvas data-slot="bird-flock-canvas" aria-hidden="true"></canvas>
      <div data-slot="bird-flock-content">
        <ng-content>

        </ng-content>
      </div>
    </div>
  `,
})
export class BirdFlock {
  readonly colors = input<string[]>()
  readonly speed = input<number>()

  /** The class on <us-bird-flock>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createBirdFlock({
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
      const el = host.querySelector<HTMLElement>('[data-slot="bird-flock"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'bird-flock', controller: this.controller })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
