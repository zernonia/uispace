// Generated from registry/pro/jellyfish/jellyfish.spec.mjs: edit the spec, then run `pnpm generate`.
// Translucent jellyfish pulsing through deep water with long tentacles trailing; they drift toward the pointer and all pulse at once on a click.
// Content: children of <us-jellyfish>
import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, signal } from '@angular/core'
import { createJellyfish } from '@uispace/pro/jellyfish'

@Component({
  selector: 'us-jellyfish',
  host: { style: 'display: contents' },
  template: `
    <div data-slot="jellyfish" data-us [attr.class]="hostClass()">
      <canvas data-slot="jellyfish-canvas" aria-hidden="true"></canvas>
      <div data-slot="jellyfish-content">
        <ng-content>

        </ng-content>
      </div>
    </div>
  `,
})
export class Jellyfish {
  readonly colors = input<string[]>()
  readonly speed = input<number>()

  /** The class on <us-jellyfish>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createJellyfish({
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
      const el = host.querySelector<HTMLElement>('[data-slot="jellyfish"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'jellyfish', controller: this.controller })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
