// Generated from registry/dashboard-uptime/dashboard-uptime.spec.mjs: edit the spec, then run `pnpm generate`.
// Uptime at a glance: the overall status and figures, bars per service and a response-time chart.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, signal } from '@angular/core'
import { createDashboardUptime, type Service, type ChartDatum, type StatusKind } from '@uispace/core/blocks/dashboard-uptime'
import { Status } from './status'
import { UptimeBars } from './uptime-bars'
import { LineChart } from './line-chart'

@Component({
  selector: 'us-dashboard-uptime',
  imports: [Status, UptimeBars, LineChart],
  host: { style: 'display: contents' },
  template: `
    <section data-slot="dashboard-uptime" data-block data-us [attr.data-visible]="state().visible ? '' : undefined" [attr.class]="hostClass()">
      @if (state().heading) {
        <header data-slot="block-head">
          <h2>{{ state().heading }}</h2>
          <p>{{ state().subheading }}</p>
        </header>
      }
      <div data-slot="dashboard-uptime-top">
        <us-status [status]="state().status" [label]="state().label"></us-status>
        <dl data-slot="block-figures">
          @for (f of state().figures; track f.id) {
            <div><dt>{{ f.label }}</dt><dd>{{ f.value }}</dd></div>
          }
        </dl>
      </div>
      <div data-slot="dashboard-uptime-grid">
        <us-uptime-bars [services]="state().services"></us-uptime-bars>
        <article data-slot="block-panel" data-panel="latency">
          <header data-slot="block-panel-head"><h3>Response time (ms)</h3></header>
          <us-line-chart [data]="state().latency"></us-line-chart>
        </article>
      </div>
    </section>
  `,
})
export class DashboardUptime {
  readonly heading = input<string>()
  readonly subheading = input<string>()
  readonly services = input.required<Service[]>()
  readonly latency = input.required<ChartDatum[]>()
  readonly status = input<StatusKind>()
  readonly label = input<string>()

  /** The class on <us-dashboard-uptime>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createDashboardUptime({
    heading: undefined,
    subheading: undefined,
    services: [] as Service[],
    latency: [] as ChartDatum[],
    status: undefined,
    label: undefined,
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setHeading(this.heading()))
    effect(() => this.controller.setSubheading(this.subheading()))
    effect(() => this.controller.setServices(this.services()))
    effect(() => this.controller.setLatency(this.latency()))
    effect(() => this.controller.setStatus(this.status()))
    effect(() => this.controller.setLabel(this.label()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="dashboard-uptime"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'dashboard-uptime', controller: this.controller })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
