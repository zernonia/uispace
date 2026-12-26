// Generated from registry/hero-app/hero-app.spec.mjs: edit the spec, then run `pnpm generate`.
// A hero for a phone app: store buttons beside a phone whose screens slide by on their own, pausing under the pointer, with dots to choose one.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, output, signal } from '@angular/core'
import { createHeroApp, type PhoneScreen } from '@uispace/core/blocks/hero-app'

@Component({
  selector: 'us-hero-app',
  host: { style: 'display: contents' },
  template: `
    <section data-slot="hero-app" data-block data-us [attr.data-visible]="state().visible ? '' : undefined" [attr.class]="hostClass()">
      <div data-slot="hero-app-copy">
        <h1>{{ state().heading }}</h1>
        <p>{{ state().subheading }}</p>
        <div data-slot="hero-app-stores">
          <button type="button" data-slot="hero-app-store" data-store="apple" (click)="controller.store('apple')"><small>Download on the</small><b>App Store</b></button>
          <button type="button" data-slot="hero-app-store" data-store="google" (click)="controller.store('google')"><small>Get it on</small><b>Google Play</b></button>
        </div>
        @if (state().rating) {
          <p data-slot="hero-app-rating"><span aria-hidden="true">★★★★★</span>{{ state().rating }}</p>
        }
      </div>
      <div data-slot="hero-app-stage">
        <div data-slot="hero-app-phone" role="group" aria-roledescription="carousel" aria-label="App screens">
          <div data-slot="hero-app-strip" [style.--shift]="state().shift">
            @for (s of state().screens; track s.id) {
              <div data-slot="hero-app-screen" [attr.aria-hidden]="s.on ? undefined : 'true'" [style.--hue]="s.hue">
                <small>{{ s.title }}</small>
                <b>{{ s.stat }}</b>
                <span>{{ s.label }}</span>
                <div data-slot="hero-app-bars" aria-hidden="true">
                  @for (b of s.bars; track b.id) {
                    <i [style.--h]="b.h" [style.--j]="b.j"></i>
                  }
                </div>
                <div data-slot="hero-app-rows" aria-hidden="true"><i></i><i></i><i></i></div>
              </div>
            }
          </div>
        </div>
        <div data-slot="hero-app-dots">
          @for (d of state().dots; track d.id) {
            <button type="button" [attr.aria-label]="d.label" [attr.aria-current]="d.on ? 'true' : undefined" (click)="controller.show(d.i)"></button>
          }
        </div>
      </div>
    </section>
  `,
})
export class HeroApp {
  readonly heading = input.required<string>()
  readonly subheading = input<string>()
  readonly screens = input.required<PhoneScreen[]>()
  readonly rating = input<string>()
  readonly interval = input<number>()
  readonly store = output<{ store: 'apple' | 'google' }>()
  /** The class on <us-hero-app>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createHeroApp({
    heading: undefined as unknown as string,
    subheading: undefined,
    screens: [] as PhoneScreen[],
    rating: undefined,
    interval: undefined,
    onStore: (event) => this.store.emit(event),
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setHeading(this.heading()))
    effect(() => this.controller.setSubheading(this.subheading()))
    effect(() => this.controller.setScreens(this.screens()))
    effect(() => this.controller.setRating(this.rating()))
    effect(() => this.controller.setInterval(this.interval()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="hero-app"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'hero-app', controller: this.controller, agent: {'actions':{'show':'Show one phone screen by its index.','store':'Follow a store button: pass \'apple\' or \'google\'.'}} })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
