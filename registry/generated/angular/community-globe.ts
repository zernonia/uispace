// Generated from registry/community-globe/community-globe.spec.mjs: edit the spec, then run `pnpm generate`.
// Where the members of a community are, on a turning globe, beside a list with each one’s local time; “Awake now” keeps only those in daytime, and choosing a member turns the globe to them.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, output, signal } from '@angular/core'
import { createCommunityGlobe, type GeoInput, type CommunityMember } from '@uispace/maps/blocks/community-globe'
import { GlobeMap } from './globe-map'

@Component({
  selector: 'us-community-globe',
  imports: [GlobeMap],
  host: { style: 'display: contents' },
  template: `
    <section data-slot="community-globe" data-block data-us [attr.data-visible]="state().visible ? '' : undefined" [attr.class]="hostClass()">
      @if (state().heading) {
        <header data-slot="block-head">
          <h2>{{ state().heading }}</h2>
          <p>{{ state().subheading }}</p>
        </header>
      }
      <div data-slot="community-globe-grid">
        <div data-slot="community-globe-stage">
          <us-globe-map [geo]="state().geo" [markers]="state().markers" [selected]="state().selected" [still]="state().still" [list]="false" (select)="controller.select($event.id)"></us-globe-map>
        </div>
        <article data-slot="block-panel" data-panel="members">
          <header data-slot="block-panel-head">
            <h3>Members</h3>
            <button type="button" data-slot="community-globe-awake" [attr.aria-pressed]="state().awakeOnly ? 'true' : 'false'" (click)="controller.toggleAwake()">Awake now</button>
          </header>
          <ul data-slot="community-globe-list">
            @for (m of state().members; track m.id) {
              <li>
                <button type="button" [attr.aria-pressed]="m.on ? 'true' : 'false'" (click)="controller.select(m.id)">
                  <span data-slot="community-globe-avatar" aria-hidden="true">
                    @if (m.photo) {
                      <img alt decoding="async" [attr.src]="m.photo" />
                    }
                    {{ m.initials }}
                  </span>
                  <span aria-hidden="true">
                    <b>{{ m.name }}</b>
                    <small>{{ m.city }} · {{ m.role }}</small>
                  </span>
                  <span data-slot="community-globe-time" aria-hidden="true" [attr.data-awake]="m.awake ? '' : undefined"><b>{{ m.time }}</b><small>{{ m.state }}</small></span>
                  <span data-slot="sr-only">{{ m.label }}</span>
                </button>
              </li>
            }
          </ul>
        </article>
      </div>
      <p data-slot="block-note" data-bar>{{ state().count }} · {{ state().awakeCount }}</p>
    </section>
  `,
})
export class CommunityGlobe {
  readonly heading = input<string>()
  readonly subheading = input<string>()
  readonly geo = input.required<GeoInput>()
  readonly members = input.required<CommunityMember[]>()
  readonly awakeOnly = input<boolean>()
  readonly select = output<{ id: string }>()
  /** The class on <us-community-globe>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createCommunityGlobe({
    heading: undefined,
    subheading: undefined,
    geo: undefined as unknown as GeoInput,
    members: [] as CommunityMember[],
    awakeOnly: undefined,
    onSelect: (event) => this.select.emit(event),
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setHeading(this.heading()))
    effect(() => this.controller.setSubheading(this.subheading()))
    effect(() => this.controller.setGeo(this.geo()))
    effect(() => this.controller.setMembers(this.members()))
    effect(() => this.controller.setAwakeOnly(this.awakeOnly()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="community-globe"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'community-globe', controller: this.controller, agent: {'actions':{'select':'Turn the globe to a member: pass their id.','toggleAwake':'Keep only members in daytime, or show everyone again.'}} })
      el.addEventListener('select', (e: Event) => { if (!(e instanceof CustomEvent)) e.stopPropagation() })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
