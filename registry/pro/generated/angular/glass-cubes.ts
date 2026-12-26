// Generated from registry/pro/glass-cubes/glass-cubes.spec.mjs: edit the spec, then run `pnpm generate`.
// Rounded glass cubes tumbling in studio light; they drift away from the pointer and scatter on a click.
// Content: children of <us-glass-cubes>
import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, signal } from '@angular/core'
import { createGlassCubes } from '@uispace/pro/glass-cubes'

@Component({
  selector: 'us-glass-cubes',
  host: { style: 'display: contents' },
  template: `
    <div data-slot="glass-cubes" data-us [attr.class]="hostClass()">
      <canvas data-slot="glass-cubes-canvas" aria-hidden="true"></canvas>
      <div data-slot="glass-cubes-content">
        <ng-content>

        </ng-content>
      </div>
    </div>
  `,
})
export class GlassCubes {
  readonly colors = input<string[]>()
  readonly speed = input<number>()

  /** The class on <us-glass-cubes>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createGlassCubes({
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
      const el = host.querySelector<HTMLElement>('[data-slot="glass-cubes"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'glass-cubes', controller: this.controller })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
