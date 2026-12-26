// Generated from registry/team-skills/team-skills.spec.mjs: edit the spec, then run `pnpm generate`.
// Team skills: pick a person and the radar compares them with the team average.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, output, signal } from '@angular/core'
import { createTeamSkills, type SkillPerson } from '@uispace/core/blocks/team-skills'
import { RadarChart } from './radar-chart'

@Component({
  selector: 'us-team-skills',
  imports: [RadarChart],
  host: { style: 'display: contents' },
  template: `
    <section data-slot="team-skills" data-block data-us [attr.data-visible]="state().visible ? '' : undefined" [attr.class]="hostClass()">
      @if (state().heading) {
        <header data-slot="block-head">
          <h2>{{ state().heading }}</h2>
          <p>{{ state().subheading }}</p>
        </header>
      }
      <div data-slot="team-skills-grid">
        <ul data-slot="team-skills-people">
          @for (x of state().list; track x.id) {
            <li>
              <button type="button" [attr.aria-pressed]="x.on ? 'true' : 'false'" (click)="controller.pick(x.id)">
                <span data-slot="social-post-avatar" aria-hidden="true">
                  @if (x.avatar) {
                    <img alt decoding="async" [attr.src]="x.avatar" />
                  }
                  {{ x.initials }}
                </span>
                <span><b>{{ x.name }}</b><small>{{ x.role }}</small></span>
              </button>
            </li>
          }
        </ul>
        <article data-slot="block-panel" data-panel="radar">
          <header data-slot="block-panel-head">
            <h3>{{ state().name }}</h3>
            <span data-slot="block-note">{{ state().role }}</span>
          </header>
          <us-radar-chart [series]="state().series" [data]="state().rows" [max]="100"></us-radar-chart>
          <p data-slot="block-note" aria-live="polite">{{ state().best }}</p>
        </article>
      </div>
    </section>
  `,
})
export class TeamSkills {
  readonly heading = input<string>()
  readonly subheading = input<string>()
  readonly people = input.required<SkillPerson[]>()
  readonly skills = input.required<string[]>()
  readonly person = input<string>()
  readonly pick = output<{ id: string }>()
  /** The class on <us-team-skills>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createTeamSkills({
    heading: undefined,
    subheading: undefined,
    people: [] as SkillPerson[],
    skills: [] as string[],
    person: undefined,
    onPick: (event) => this.pick.emit(event),
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setHeading(this.heading()))
    effect(() => this.controller.setSubheading(this.subheading()))
    effect(() => this.controller.setPeople(this.people()))
    effect(() => this.controller.setSkills(this.skills()))
    effect(() => this.controller.setPerson(this.person()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="team-skills"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'team-skills', controller: this.controller, agent: {'actions':{'pick':'Compare one person with the team: pass their id.'}} })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
