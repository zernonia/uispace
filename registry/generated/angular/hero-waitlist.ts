// Generated from registry/hero-waitlist/hero-waitlist.spec.mjs: edit the spec, then run `pnpm generate`.
// A waitlist hero: the email field shakes on a bad address and turns into your place in the queue, counted up, beside the people who joined before you.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, output, signal } from '@angular/core'
import { createHeroWaitlist } from '@uispace/core/blocks/hero-waitlist'

@Component({
  selector: 'us-hero-waitlist',
  host: { style: 'display: contents' },
  template: `
    <section data-slot="hero-waitlist" data-block data-us [attr.data-visible]="state().visible ? '' : undefined" [attr.data-joined]="state().joined ? '' : undefined" [attr.class]="hostClass()">
      <div data-slot="hero-waitlist-inner">
        @if (state().badge) {
          <p data-slot="hero-waitlist-badge"><i aria-hidden="true"></i>{{ state().badge }}</p>
        }
        <h1>{{ state().heading }}</h1>
        <p data-slot="hero-waitlist-sub">{{ state().subheading }}</p>
        @if (!state().joined) {
          <form data-slot="hero-waitlist-form" novalidate>
            <input type="email" name="email" autocomplete="email" placeholder="you@company.com" aria-label="Email address" [attr.aria-invalid]="state().error ? 'true' : undefined" />
            <button type="submit" data-slot="button" data-variant="solid">{{ state().button }}</button>
          </form>
        } @else {
          <div data-slot="hero-waitlist-place" role="status">
            <span>You’re in. Your place in line</span>
            <b>{{ state().position }}</b>
            <small>We’ll write to {{ state().email }} when it’s your turn.</small>
            <button type="button" data-slot="hero-waitlist-undo" (click)="controller.reset()">Use another email</button>
          </div>
        }
        <p data-slot="hero-waitlist-error" aria-live="polite">{{ state().error }}</p>
        <div data-slot="hero-waitlist-people">
          <span data-slot="hero-waitlist-avatars" aria-hidden="true">
            @for (a of state().avatars; track a.id) {
              <i [style.--i]="a.i" [style.--hue]="a.hue">
                @if (a.img) {
                  <img data-slot="hero-waitlist-image" alt draggable="false" decoding="async" [attr.src]="a.img" />
                }
                {{ a.text }}
              </i>
            }
          </span>
          <small>{{ state().people }}</small>
        </div>
      </div>
    </section>
  `,
})
export class HeroWaitlist {
  readonly heading = input.required<string>()
  readonly subheading = input<string>()
  readonly badge = input<string>()
  readonly count = input<number>()
  readonly avatars = input<string[]>()
  readonly button = input<string>()
  readonly join = output<{ email: string; position: number }>()
  /** The class on <us-hero-waitlist>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createHeroWaitlist({
    heading: undefined as unknown as string,
    subheading: undefined,
    badge: undefined,
    count: undefined,
    avatars: undefined,
    button: undefined,
    onJoin: (event) => this.join.emit(event),
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setHeading(this.heading()))
    effect(() => this.controller.setSubheading(this.subheading()))
    effect(() => this.controller.setBadge(this.badge()))
    effect(() => this.controller.setCount(this.count()))
    effect(() => this.controller.setAvatars(this.avatars()))
    effect(() => this.controller.setButton(this.button()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="hero-waitlist"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'hero-waitlist', controller: this.controller, agent: {'actions':{'reset':'Clear the form to enter another address.'}} })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
