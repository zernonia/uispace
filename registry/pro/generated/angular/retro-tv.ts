// Generated from registry/pro/retro-tv/retro-tv.spec.mjs: edit the spec, then run `pnpm generate`.
// A chunky old television on a side table, its curved screen flickering with colour bars and scanlines; a click changes the channel through static.
// Content: children of <us-retro-tv>
import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, signal } from '@angular/core'
import { createRetroTv } from '@uispace/pro/retro-tv'

@Component({
  selector: 'us-retro-tv',
  host: { style: 'display: contents' },
  template: `
    <div data-slot="retro-tv" data-us [attr.class]="hostClass()">
      <canvas data-slot="retro-tv-canvas" aria-hidden="true"></canvas>
      <div data-slot="retro-tv-content">
        <ng-content>

        </ng-content>
      </div>
    </div>
  `,
})
export class RetroTv {
  readonly colors = input<string[]>()
  readonly speed = input<number>()

  /** The class on <us-retro-tv>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createRetroTv({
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
      const el = host.querySelector<HTMLElement>('[data-slot="retro-tv"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'retro-tv', controller: this.controller })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
