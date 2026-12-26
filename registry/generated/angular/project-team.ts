// Generated from registry/project-team/project-team.spec.mjs: edit the spec, then run `pnpm generate`.
// A project and its people: hover the work for a preview and the faces for who they are.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, signal } from '@angular/core'
import { createProjectTeam, type PreviewItem, type TooltipPerson } from '@uispace/core/blocks/project-team'
import { HoverPreview } from './hover-preview'
import { AnimatedTooltip } from './animated-tooltip'

@Component({
  selector: 'us-project-team',
  imports: [HoverPreview, AnimatedTooltip],
  host: { style: 'display: contents' },
  template: `
    <section data-slot="project-team" data-block data-us [attr.data-visible]="state().visible ? '' : undefined" [attr.class]="hostClass()">
      @if (state().heading) {
        <header data-slot="block-head">
          <h2>{{ state().heading }}</h2>
          <p>{{ state().subheading }}</p>
        </header>
      }
      <div data-slot="project-team-grid">
        <article data-slot="block-panel" data-panel="work">
          <header data-slot="block-panel-head"><h3>Selected work</h3></header>
          <us-hover-preview [items]="state().projects"></us-hover-preview>
        </article>
        <div data-slot="project-team-people">
          <small>{{ state().count }}</small>
          <us-animated-tooltip [items]="state().people"></us-animated-tooltip>
          <p>{{ state().note }}</p>
        </div>
      </div>
    </section>
  `,
})
export class ProjectTeam {
  readonly heading = input<string>()
  readonly subheading = input<string>()
  readonly projects = input.required<PreviewItem[]>()
  readonly people = input.required<TooltipPerson[]>()
  readonly note = input<string>()

  /** The class on <us-project-team>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createProjectTeam({
    heading: undefined,
    subheading: undefined,
    projects: [] as PreviewItem[],
    people: [] as TooltipPerson[],
    note: undefined,
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setHeading(this.heading()))
    effect(() => this.controller.setSubheading(this.subheading()))
    effect(() => this.controller.setProjects(this.projects()))
    effect(() => this.controller.setPeople(this.people()))
    effect(() => this.controller.setNote(this.note()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="project-team"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'project-team', controller: this.controller })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
