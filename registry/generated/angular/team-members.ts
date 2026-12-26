// Generated from registry/team-members/team-members.spec.mjs: edit the spec, then run `pnpm generate`.
// The team as cards dealt in one after another; each flips over to say what the person does and where they are.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, signal } from '@angular/core'
import { createTeamMembers, type Person } from '@uispace/core/blocks/team-members'

@Component({
  selector: 'us-team-members',
  host: { style: 'display: contents' },
  template: `
    <section data-slot="team-members" data-block data-us [attr.data-visible]="state().visible ? '' : undefined" [attr.class]="hostClass()">
      <header data-slot="block-head">
        <h2>{{ state().heading }}</h2>
        <p>{{ state().subheading }}</p>
      </header>
      <ul data-slot="team-members-grid">
        @for (x of state().people; track x.id) {
          <li data-slot="team-members-card" [attr.data-flipped]="x.flipped ? '' : undefined" [style.--i]="x.i" [style.--hue]="x.hue">
            <button type="button" [attr.aria-pressed]="x.flipped ? 'true' : 'false'" (click)="controller.flip(x.id)">
              <span data-slot="team-members-front">
                <span data-slot="team-members-photo" aria-hidden="true">
                  <i></i>
                  <b>{{ x.initials }}</b>
                  @if (x.avatar) {
                    <img data-slot="team-members-image" alt draggable="false" decoding="async" [attr.src]="x.avatar" />
                  }
                </span>
                <b>{{ x.name }}</b>
                <small>{{ x.role }}</small>
              </span>
              <span data-slot="team-members-back">
                <b>{{ x.name }}</b>
                <span>{{ x.bio }}</span>
                @if (x.location) {
                  <small>📍 {{ x.location }}</small>
                }
              </span>
            </button>
          </li>
        }
      </ul>
    </section>
  `,
})
export class TeamMembers {
  readonly heading = input.required<string>()
  readonly subheading = input<string>()
  readonly people = input.required<Person[]>()

  /** The class on <us-team-members>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createTeamMembers({
    heading: undefined as unknown as string,
    subheading: undefined,
    people: [] as Person[],
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setHeading(this.heading()))
    effect(() => this.controller.setSubheading(this.subheading()))
    effect(() => this.controller.setPeople(this.people()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="team-members"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'team-members', controller: this.controller, agent: {'actions':{'flip':'Turn a person’s card over: pass their id.'}} })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
