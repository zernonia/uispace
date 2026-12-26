// Generated from registry/pro/code-rain/code-rain.spec.mjs: edit the spec, then run `pnpm generate`.
// Columns of flickering glyphs falling, each led by a bright head; columns near the pointer glow, holding floods it.
// Content: children of <us-code-rain>
import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, signal } from '@angular/core'
import { createCodeRain } from '@uispace/pro/code-rain'

@Component({
  selector: 'us-code-rain',
  host: { style: 'display: contents' },
  template: `
    <div data-slot="code-rain" data-us [attr.class]="hostClass()">
      <canvas data-slot="code-rain-canvas" aria-hidden="true"></canvas>
      <div data-slot="code-rain-content">
        <ng-content>

        </ng-content>
      </div>
    </div>
  `,
})
export class CodeRain {
  readonly colors = input<string[]>()
  readonly speed = input<number>()

  /** The class on <us-code-rain>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createCodeRain({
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
      const el = host.querySelector<HTMLElement>('[data-slot="code-rain"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'code-rain', controller: this.controller })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
