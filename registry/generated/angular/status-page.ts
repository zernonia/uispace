// Generated from registry/status-page/status-page.spec.mjs: edit the spec, then run `pnpm generate`.
// A public status page: the overall state, each component with uptime bars that rise in, and incidents whose earlier updates unfold as a timeline.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, output, signal } from '@angular/core'
import { createStatusPage, type StatusComponent, type Incident } from '@uispace/core/blocks/status-page'

@Component({
  selector: 'us-status-page',
  host: { style: 'display: contents' },
  template: `
    <section data-slot="status-page" data-block data-us [attr.data-visible]="state().visible ? '' : undefined" [attr.class]="hostClass()">
      <header data-slot="status-page-head">
        <b>{{ state().brand }} status</b>
        <button type="button" data-slot="button" data-variant="outline" data-size="sm" [disabled]="state().subscribed" (click)="controller.follow()">
          @if (state().subscribed) {
            <span>✓ Subscribed</span>
          } @else {
            <span>Subscribe to updates</span>
          }
        </button>
      </header>
      <p data-slot="status-page-banner" role="status" [attr.data-state]="state().state"><i aria-hidden="true"></i>{{ state().headline }}</p>
      <ul data-slot="status-page-components">
        @for (c of state().components; track c.id) {
          <li [style.--i]="c.i">
            <p>
              <b>{{ c.name }}</b>
              <span data-slot="status-page-state" [attr.data-state]="c.state">{{ c.word }}</span>
            </p>
            <ol data-slot="status-page-days" aria-hidden="true">
              @for (d of c.days; track d.id) {
                <li [attr.data-day]="d.d" [style.--j]="d.j"></li>
              }
            </ol>
            <small><span>90 days ago</span>{{ c.uptime }}<span>Today</span></small>
          </li>
        }
      </ul>
      <div data-slot="status-page-incidents">
        <h3>Past incidents</h3>
        @if (state().quiet) {
          <p data-slot="status-page-quiet">No incidents in the last 90 days.</p>
        }
        @for (x of state().incidents; track x.id) {
          <article data-slot="status-page-incident" [style.--i]="x.i">
            <p data-slot="status-page-when">{{ x.date }}</p>
            <h4>{{ x.title }}</h4>
            <p>
              <span data-slot="status-page-step" [attr.data-step]="x.latestState">{{ x.latest }}</span>

              {{ x.summary }}
            </p>
            @if (x.more) {
              <button type="button" data-slot="status-page-more" [attr.aria-expanded]="x.open ? 'true' : 'false'" (click)="controller.toggle(x.id)">{{ x.more }}</button>
            }
            @if (x.open) {
              <ol data-slot="status-page-updates">
                @for (u of x.earlier; track u.id) {
                  <li [style.--j]="u.j">
                    <span data-slot="status-page-step" [attr.data-step]="u.state">{{ u.word }}</span>
                    <small>{{ u.time }}</small>
                    <p>{{ u.text }}</p>
                  </li>
                }
              </ol>
            }
          </article>
        }
      </div>
    </section>
  `,
})
export class StatusPage {
  readonly brand = input.required<string>()
  readonly components = input.required<StatusComponent[]>()
  readonly incidents = input<Incident[]>()
  readonly subscribe = output<Record<string, never>>()
  /** The class on <us-status-page>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createStatusPage({
    brand: undefined as unknown as string,
    components: [] as StatusComponent[],
    incidents: undefined,
    onSubscribe: (event) => this.subscribe.emit(event),
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setBrand(this.brand()))
    effect(() => this.controller.setComponents(this.components()))
    effect(() => this.controller.setIncidents(this.incidents()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="status-page"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'status-page', controller: this.controller, agent: {'actions':{'toggle':'Unfold or fold an incident’s earlier updates: pass its id.','follow':'Subscribe to status updates.'}} })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
