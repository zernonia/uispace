// Generated from registry/logos-cycle/logos-cycle.spec.mjs: edit the spec, then run `pnpm generate`.
// A wall of customer names where, every few seconds, one tile flips over to a name that wasn’t showing.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, signal } from '@angular/core'
import { createLogosCycle, type Logo } from '@uispace/core/blocks/logos-cycle'

@Component({
  selector: 'us-logos-cycle',
  host: { style: 'display: contents' },
  template: `
    <section data-slot="logos-cycle" data-block data-us [attr.class]="hostClass()">
      <p data-slot="logos-cycle-title">{{ state().heading }}</p>
      <ul data-slot="logos-cycle-grid">
        @for (c of state().cells; track c.key) {
          <li data-slot="logos-cycle-cell">
            @if (c.src) {
              <img data-slot="logo-image" draggable="false" decoding="async" [attr.src]="c.src" [attr.alt]="c.name" />
            } @else {
              <span data-slot="logo-mark">
                <svg viewBox="0 0 24 24" aria-hidden="true"><path fill-rule="evenodd" [attr.d]="c.mark"></path></svg>
                {{ c.name }}
              </span>
            }
          </li>
        }
      </ul>
    </section>
  `,
})
export class LogosCycle {
  readonly heading = input<string>()
  readonly logos = input.required<Logo[]>()
  readonly visible = input<number>()

  /** The class on <us-logos-cycle>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createLogosCycle({
    heading: undefined,
    logos: [] as Logo[],
    visible: undefined,
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setHeading(this.heading()))
    effect(() => this.controller.setLogos(this.logos()))
    effect(() => this.controller.setVisible(this.visible()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="logos-cycle"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'logos-cycle', controller: this.controller })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
