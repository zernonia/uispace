// Generated from registry/team-grid/team-grid.spec.mjs: edit the spec, then run `pnpm generate`.
// The people behind the product, as cards that turn over on hover or focus to show a line about each person.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, signal } from '@angular/core'
import { createTeamGrid, type Member } from '@uispace/core/blocks/team-grid'

@Component({
  selector: 'us-team-grid',
  host: { style: 'display: contents' },
  template: `
    <section data-slot="team-grid" data-block data-us [attr.class]="hostClass()">
      <header data-slot="block-head"><h2>{{ state().title }}</h2><p>{{ state().subtitle }}</p></header>
      <ul data-slot="team-grid-list">
        @for (m of state().members; track m.id) {
          <li data-slot="team-grid-card" [style.--member-color]="m.color">
            <button type="button" data-slot="team-grid-inner">
              <div data-slot="team-grid-front">
                <span data-slot="team-grid-avatar" aria-hidden="true">
                  @if (m.avatar) {
                    <img data-slot="team-grid-image" alt draggable="false" decoding="async" [attr.src]="m.avatar" />
                  }
                  {{ m.initials }}
                </span>
                <b>{{ m.name }}</b>
                <small>{{ m.role }}</small>
              </div>
              <div data-slot="team-grid-back"><p>{{ m.bio }}</p></div>
            </button>
          </li>
        }
      </ul>
    </section>
  `,
})
export class TeamGrid {
  readonly title = input.required<string>()
  readonly subtitle = input<string>()
  readonly members = input.required<Member[]>()

  /** The class on <us-team-grid>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createTeamGrid({
    title: undefined as unknown as string,
    subtitle: undefined,
    members: [] as Member[],
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setTitle(this.title()))
    effect(() => this.controller.setSubtitle(this.subtitle()))
    effect(() => this.controller.setMembers(this.members()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="team-grid"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'team-grid', controller: this.controller })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
