// Generated from registry/usage-meter/usage-meter.spec.mjs: edit the spec, then run `pnpm generate`.
// Plan usage: a meter per limit that fills as it scrolls in, turning amber near the limit and red past it, with what is left and when it resets.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, output, signal } from '@angular/core'
import { createUsageMeter, type Usage } from '@uispace/core/usage-meter'

@Component({
  selector: 'us-usage-meter',
  host: { style: 'display: contents' },
  template: `
    <section data-slot="usage-meter" data-us [attr.data-visible]="state().visible ? '' : undefined" [attr.class]="hostClass()">
      <header data-slot="usage-meter-head">
        <div>
          <h3>{{ state().plan }}</h3>
          @if (state().resets) {
            <small>{{ state().resets }}</small>
          }
        </div>
        @if (state().warn) {
          <button type="button" data-slot="button" data-variant="solid" data-size="sm" (click)="controller.upgrade()">Upgrade</button>
        }
      </header>
      <ul>
        @for (u of state().items; track u.id) {
          <li data-slot="usage-meter-item" [attr.data-level]="u.level" [style.--pct]="u.pct" [style.--i]="u.i">
            <div data-slot="usage-meter-row"><b>{{ u.label }}</b><span>{{ u.text }}</span></div>
            <div data-slot="usage-meter-track" role="meter" aria-valuemin="0" [attr.aria-valuemax]="u.limit" [attr.aria-valuenow]="u.used" [attr.aria-label]="u.label"><span data-slot="usage-meter-fill"></span></div>
            <small>{{ u.left }}</small>
          </li>
        }
      </ul>
    </section>
  `,
})
export class UsageMeter {
  readonly items = input.required<Usage[]>()
  readonly plan = input<string>()
  readonly resets = input<string>()
  readonly upgrade = output<Record<string, never>>()
  /** The class on <us-usage-meter>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createUsageMeter({
    items: [] as Usage[],
    plan: undefined,
    resets: undefined,
    onUpgrade: (event) => this.upgrade.emit(event),
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setItems(this.items()))
    effect(() => this.controller.setPlan(this.plan()))
    effect(() => this.controller.setResets(this.resets()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="usage-meter"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'usage-meter', controller: this.controller, agent: {'actions':{'upgrade':'Follow the Upgrade button.'}} })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
