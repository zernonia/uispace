// Generated from registry/launch-countdown/launch-countdown.spec.mjs: edit the spec, then run `pnpm generate`.
// A launch countdown: a flip clock to the date, the people waiting, and an email form that adds you.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, output, signal } from '@angular/core'
import { createLaunchCountdown, type Avatar } from '@uispace/core/blocks/launch-countdown'
import { FlipClock } from './flip-clock'
import { AvatarStack } from './avatar-stack'

@Component({
  selector: 'us-launch-countdown',
  imports: [FlipClock, AvatarStack],
  host: { style: 'display: contents' },
  template: `
    <section data-slot="launch-countdown" data-block data-us [attr.data-visible]="state().visible ? '' : undefined" [attr.class]="hostClass()">
      @if (state().heading) {
        <header data-slot="block-head">
          <h2>{{ state().heading }}</h2>
          <p>{{ state().subheading }}</p>
        </header>
      }
      <us-flip-clock [to]="state().to"></us-flip-clock>
      @if (state().joined) {
        <p data-slot="launch-countdown-thanks" role="status">{{ state().thanks }}</p>
      } @else {
        <form data-slot="launch-countdown-form" novalidate>
          <input data-slot="input" type="email" name="email" placeholder="you@company.com" aria-label="Email" autocomplete="email" />
          <button type="submit" data-slot="button" data-variant="solid">{{ state().button }}</button>
        </form>
      }
      @if (state().error) {
        <p data-slot="launch-countdown-error" role="alert">{{ state().error }}</p>
      }
      <div data-slot="launch-countdown-people">
        <us-avatar-stack [items]="state().people" [max]="5"></us-avatar-stack>
        <small>{{ state().countText }}</small>
      </div>
    </section>
  `,
})
export class LaunchCountdown {
  readonly heading = input<string>()
  readonly subheading = input<string>()
  readonly to = input<number>()
  readonly days = input<number>()
  readonly people = input<Avatar[]>()
  readonly count = input<number>()
  readonly button = input<string>()
  readonly join = output<{ email: string }>()
  /** The class on <us-launch-countdown>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createLaunchCountdown({
    heading: undefined,
    subheading: undefined,
    to: undefined,
    days: undefined,
    people: undefined,
    count: undefined,
    button: undefined,
    onJoin: (event) => this.join.emit(event),
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setHeading(this.heading()))
    effect(() => this.controller.setSubheading(this.subheading()))
    effect(() => this.controller.setTo(this.to()))
    effect(() => this.controller.setDays(this.days()))
    effect(() => this.controller.setPeople(this.people()))
    effect(() => this.controller.setCount(this.count()))
    effect(() => this.controller.setButton(this.button()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="launch-countdown"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'launch-countdown', controller: this.controller, agent: {'actions':{'join':'Join the waitlist: pass the email address.'}} })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
