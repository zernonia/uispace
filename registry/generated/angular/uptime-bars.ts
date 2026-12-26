// Generated from registry/uptime-bars/uptime-bars.spec.mjs: edit the spec, then run `pnpm generate`.
// A status page’s uptime: a bar per day per service that rises in one after another and tells its day and state on hover or focus.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, signal } from '@angular/core'
import { createUptimeBars, type Service } from '@uispace/core/uptime-bars'

@Component({
  selector: 'us-uptime-bars',
  host: { style: 'display: contents' },
  template: `
    <section data-slot="uptime-bars" data-us [attr.data-visible]="state().visible ? '' : undefined" [attr.data-warm]="state().warm ? '' : undefined" [attr.class]="hostClass()">
      <header data-slot="uptime-bars-head" [attr.data-ok]="state().ok ? '' : undefined"><span aria-hidden="true"></span><b>{{ state().all }}</b></header>
      @for (s of state().services; track s.id) {
        <div data-slot="uptime-bars-service">
          <p data-slot="uptime-bars-name">
            <b>{{ s.name }}</b>
            <span [attr.data-state]="s.state">{{ s.stateText }}</span>
          </p>
          <ol data-slot="uptime-bars-days" [attr.aria-label]="s.name + ', ' + s.uptime">
            @for (d of s.days; track d.id) {
              <li data-slot="uptime-bars-day" tabindex="0" [attr.data-day]="d.d" [attr.aria-label]="d.tip" (pointerenter)="controller.hover(d.key)" (focus)="controller.hover(d.key)" (pointerleave)="controller.leave()" (blur)="controller.leave()" [style.--i]="d.i">
                @if (d.on) {
                  <span data-slot="uptime-bars-tip" role="tooltip">{{ d.tip }}</span>
                }
              </li>
            }
          </ol>
          <p data-slot="uptime-bars-foot">
            <small>{{ s.span }}</small>
            <small>{{ s.uptime }}</small>
            <small>Today</small>
          </p>
        </div>
      }
    </section>
  `,
})
export class UptimeBars {
  readonly services = input.required<Service[]>()
  readonly label = input<string>()

  /** The class on <us-uptime-bars>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createUptimeBars({
    services: [] as Service[],
    label: undefined,
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setServices(this.services()))
    effect(() => this.controller.setLabel(this.label()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="uptime-bars"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'uptime-bars', controller: this.controller, agent: {'actions':[]} })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
