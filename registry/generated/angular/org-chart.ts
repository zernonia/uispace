// Generated from registry/org-chart/org-chart.spec.mjs: edit the spec, then run `pnpm generate`.
// Who reports to whom. Teams fold and unfold from the person who leads them; drag to look around, zoom, and walk it with the arrow keys.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, output, signal } from '@angular/core'
import { createOrgChart, type OrgPerson } from '@uispace/core/org-chart'

@Component({
  selector: 'us-org-chart',
  host: { style: 'display: contents' },
  template: `
    <section data-slot="org-chart" role="group" data-us [attr.aria-label]="state().label" [attr.class]="hostClass()">
      <div data-slot="org-chart-view" [attr.data-grabbing]="state().grabbing ? '' : undefined">
        <div data-slot="org-chart-sheet" [style.--w]="state().w" [style.--h]="state().h">
          <svg data-slot="org-chart-lines" aria-hidden="true">
            @for (l of state().lines; track l.id) {
              <path [attr.d]="l.d" [attr.data-lit]="l.lit ? '' : undefined"></path>
            }
          </svg>
          @for (c of state().cards; track c.id) {
            <div data-slot="org-chart-card" [attr.data-id]="c.id" [attr.data-picked]="c.picked ? '' : undefined" [attr.data-chain]="c.chain ? '' : undefined" [style.--c]="c.color" [style.--x]="c.x" [style.--y]="c.y">
              <button type="button" data-slot="org-chart-press" [attr.aria-label]="c.aria" [attr.aria-pressed]="c.picked ? 'true' : 'false'" (click)="controller.pick(c.id)">
                @if (c.image) {
                  <img alt draggable="false" decoding="async" [attr.src]="c.image" />
                } @else {
                  <i>{{ c.initials }}</i>
                }
                <span><b>{{ c.name }}</b><small>{{ c.role }}</small></span>
              </button>
              @if (c.team) {
                <button type="button" data-slot="org-chart-fold" [attr.aria-label]="c.foldLabel" [attr.aria-expanded]="c.open ? 'true' : 'false'" (click)="controller.fold(c.id)">
                  <span>{{ c.count }}</span>
                  <svg viewBox="0 0 16 16" aria-hidden="true"><path d="m4.5 6.5 3.500 3.500 3.500-3.500"></path></svg>
                </button>
              }
            </div>
          }
        </div>
      </div>
      <div data-slot="org-chart-tools" role="toolbar" aria-label="Zoom">
        <button type="button" data-slot="org-chart-tool" aria-label="Further away" (click)="controller.zoom(-1)">
          <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3.500 8h9"></path></svg>
        </button>
        <span data-slot="org-chart-percent" aria-live="polite">{{ state().percent }}</span>
        <button type="button" data-slot="org-chart-tool" aria-label="Closer" (click)="controller.zoom(1)">
          <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3.500 8h9"></path><path d="M8 3.500v9"></path></svg>
        </button>
        <button type="button" data-slot="org-chart-tool" aria-label="Show everyone" (click)="controller.fit()">
          <svg viewBox="0 0 16 16" aria-hidden="true">
            <path d="M2.500 6V3.500a1 1 0 0 1 1-1H6"></path>
            <path d="M10 2.500h2.500a1 1 0 0 1 1 1V6"></path>
            <path d="M13.500 10v2.500a1 1 0 0 1-1 1H10"></path>
            <path d="M6 13.500H3.500a1 1 0 0 1-1-1V10"></path>
          </svg>
        </button>
      </div>
    </section>
  `,
})
export class OrgChart {
  readonly people = input.required<OrgPerson[]>()
  readonly picked = input<string>()
  readonly label = input<string>()
  readonly pick = output<{ person: OrgPerson }>()
  /** The class on <us-org-chart>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createOrgChart({
    people: [] as OrgPerson[],
    picked: undefined,
    label: undefined,
    onPick: (event) => this.pick.emit(event),
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setPeople(this.people()))
    effect(() => this.controller.setPicked(this.picked()))
    effect(() => this.controller.setLabel(this.label()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="org-chart"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'org-chart', controller: this.controller, agent: {'actions':{'find':'Unfold down to a person and bring them to the middle: pass their id.','fold':'Fold or unfold a person’s team: pass their id.','pick':'Pick a person: pass their id.','zoom':'Closer or further: pass 1 or -1.','fit':'Show the whole chart.'}} })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
