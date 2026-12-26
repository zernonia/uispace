// Generated from registry/cta-countdown/cta-countdown.spec.mjs: edit the spec, then run `pnpm generate`.
// A launch countdown whose digits roll as they change, with a button; when the time comes it turns into a "we’re live" line.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, output, signal } from '@angular/core'
import { createCtaCountdown } from '@uispace/core/blocks/cta-countdown'

@Component({
  selector: 'us-cta-countdown',
  host: { style: 'display: contents' },
  template: `
    <section data-slot="cta-countdown" data-block data-us [attr.data-done]="state().done ? '' : undefined" [attr.class]="hostClass()">
      <div data-slot="cta-countdown-panel">
        <h2>{{ state().title }}</h2>
        <p>{{ state().subtitle }}</p>
        @if (!state().done) {
          <div data-slot="cta-countdown-clock">
            <p data-slot="sr-only">{{ 'Starts in ' + state().spoken }}</p>
            @for (u of state().units; track u.id) {
              <div data-slot="cta-countdown-unit" aria-hidden="true">
                <span data-slot="cta-countdown-digits">
                  @for (d of u.digits; track d.id) {
                    <span data-slot="cta-countdown-digit">{{ d.d }}</span>
                  }
                </span>
                <span data-slot="cta-countdown-label">{{ u.label }}</span>
              </div>
            }
          </div>
        } @else {
          <p data-slot="cta-countdown-live" role="status">{{ state().live }}</p>
        }
        <button type="button" data-slot="button" data-variant="solid" (click)="controller.act()">{{ state().button }}</button>
      </div>
    </section>
  `,
})
export class CtaCountdown {
  readonly title = input.required<string>()
  readonly subtitle = input<string>()
  readonly until = input.required<number | string>()
  readonly button = input<string>()
  readonly live = input<string>()
  readonly action = output<{ live: boolean }>()
  /** The class on <us-cta-countdown>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createCtaCountdown({
    title: undefined as unknown as string,
    subtitle: undefined,
    until: undefined as unknown as number | string,
    button: undefined,
    live: undefined,
    onAction: (event) => this.action.emit(event),
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setTitle(this.title()))
    effect(() => this.controller.setSubtitle(this.subtitle()))
    effect(() => this.controller.setUntil(this.until()))
    effect(() => this.controller.setButton(this.button()))
    effect(() => this.controller.setLive(this.live()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="cta-countdown"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'cta-countdown', controller: this.controller, agent: {'actions':{'act':'Follow the button.'}} })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
