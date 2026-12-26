// Generated from registry/logos-marquee/logos-marquee.spec.mjs: edit the spec, then run `pnpm generate`.
// Customer names in a strip that scrolls on its own, fading at both edges and pausing under the pointer.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, signal } from '@angular/core'
import { createLogosMarquee, type Logo } from '@uispace/core/blocks/logos-marquee'

@Component({
  selector: 'us-logos-marquee',
  host: { style: 'display: contents' },
  template: `
    <section data-slot="logos-marquee" data-block data-us [attr.class]="hostClass()" [style.--duration]="state().duration">
      @if (state().heading) {
        <p data-slot="logos-marquee-heading">{{ state().heading }}</p>
      }
      <div data-slot="logos-marquee-viewport">
        <ul data-slot="logos-marquee-track">
          @for (c of state().cells; track c.id) {
            <li data-slot="logos-marquee-logo" [attr.aria-hidden]="c.copy ? 'true' : undefined">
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
      </div>
    </section>
  `,
})
export class LogosMarquee {
  readonly heading = input<string>()
  readonly logos = input.required<Logo[]>()
  readonly duration = input<number>()

  /** The class on <us-logos-marquee>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createLogosMarquee({
    heading: undefined,
    logos: [] as Logo[],
    duration: undefined,
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setHeading(this.heading()))
    effect(() => this.controller.setLogos(this.logos()))
    effect(() => this.controller.setDuration(this.duration()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="logos-marquee"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'logos-marquee', controller: this.controller })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
