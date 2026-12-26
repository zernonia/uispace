// Generated from registry/testimonials-marquee/testimonials-marquee.spec.mjs: edit the spec, then run `pnpm generate`.
// Testimonials in two rows drifting in opposite directions; hovering a row eases it to a stop so a quote can be read.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, signal } from '@angular/core'
import { createTestimonialsMarquee, type Testimonial } from '@uispace/core/blocks/testimonials-marquee'

@Component({
  selector: 'us-testimonials-marquee',
  host: { style: 'display: contents' },
  template: `
    <section data-slot="testimonials-marquee" data-block data-us [attr.class]="hostClass()">
      <header data-slot="block-head"><h2>{{ state().title }}</h2></header>
      @for (row of state().rows; track row.id) {
        <div data-slot="testimonials-marquee-row" [attr.data-row]="row.id">
          <ul data-slot="testimonials-marquee-track">
            @for (t of row.cards; track t.key) {
              <li data-slot="testimonials-marquee-card" [attr.aria-hidden]="t.copy ? 'true' : undefined">
                <blockquote>{{ t.quote }}</blockquote>
                <footer>
                  <span data-slot="testimonials-marquee-avatar" aria-hidden="true">
                    @if (t.avatar) {
                      <img data-slot="testimonials-marquee-image" alt draggable="false" decoding="async" [attr.src]="t.avatar" />
                    }
                    {{ t.initials }}
                  </span>
                  <span><b>{{ t.name }}</b><small>{{ t.role }}</small></span>
                </footer>
              </li>
            }
          </ul>
        </div>
      }
    </section>
  `,
})
export class TestimonialsMarquee {
  readonly title = input.required<string>()
  readonly items = input.required<Testimonial[]>()

  /** The class on <us-testimonials-marquee>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createTestimonialsMarquee({
    title: undefined as unknown as string,
    items: [] as Testimonial[],
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setTitle(this.title()))
    effect(() => this.controller.setItems(this.items()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="testimonials-marquee"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'testimonials-marquee', controller: this.controller })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
