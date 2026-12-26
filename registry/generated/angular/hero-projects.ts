// Generated from registry/hero-projects/hero-projects.spec.mjs: edit the spec, then run `pnpm generate`.
// A hero for a portfolio: a list of projects beside one large photo, which wipes to the project under the pointer or the arrow keys.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, output, signal } from '@angular/core'
import { createHeroProjects, type ProjectItem } from '@uispace/core/blocks/hero-projects'

import { Radio, RadioGroup } from '@ui-sdk/angular/radio'

@Component({
  selector: 'us-hero-projects',
  imports: [Radio, RadioGroup],
  host: { style: 'display: contents' },
  template: `
    <section data-slot="hero-projects" data-block data-us [attr.data-visible]="state().visible ? '' : undefined" [attr.class]="hostClass()">
      <div data-slot="hero-projects-side">
        <h1>{{ state().heading }}</h1>
        @if (state().subheading) {
          <p data-slot="hero-projects-subheading">{{ state().subheading }}</p>
        }
        <div uiRadioGroup [value]="state().active" data-part="hero-projects-list" [attr.aria-label]="state().label" (valueChange)="controller.show($any($event))">
          @for (p of state().projects; track p.id) {
            <button uiRadio [value]="p.id" [attr.data-project]="p.id">
              <span><b>{{ p.name }}</b><small>{{ p.text }}</small></span>
              @if (p.year) {
                <time>{{ p.year }}</time>
              }
            </button>
          }
        </div>
        <div data-slot="hero-projects-foot">
          <button type="button" data-slot="button" data-variant="solid" data-size="lg" (click)="controller.act()">{{ state().primary }}</button>
          @if (state().note) {
            <p>{{ state().note }}</p>
          }
        </div>
      </div>
      <div data-slot="hero-projects-photos">
        @for (p of state().projects; track p.id) {
          <img draggable="false" decoding="async" [attr.src]="p.image" [attr.alt]="p.alt" [attr.data-on]="p.on ? '' : undefined" [attr.aria-hidden]="p.hidden ? 'true' : undefined" [style.--z]="p.z" />
        }
      </div>
    </section>
  `,
})
export class HeroProjects {
  readonly heading = input.required<string>()
  readonly subheading = input<string>()
  readonly primary = input<string>()
  readonly note = input<string>()
  readonly projects = input.required<ProjectItem[]>()
  readonly label = input<string>()
  readonly action = output<{ action: 'primary' }>()
  readonly view = output<{ id: string }>()
  /** The class on <us-hero-projects>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createHeroProjects({
    heading: undefined as unknown as string,
    subheading: undefined,
    primary: undefined,
    note: undefined,
    projects: [] as ProjectItem[],
    label: undefined,
    onAction: (event) => this.action.emit(event),
    onView: (event) => this.view.emit(event),
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setHeading(this.heading()))
    effect(() => this.controller.setSubheading(this.subheading()))
    effect(() => this.controller.setPrimary(this.primary()))
    effect(() => this.controller.setNote(this.note()))
    effect(() => this.controller.setProjects(this.projects()))
    effect(() => this.controller.setLabel(this.label()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="hero-projects"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'hero-projects', controller: this.controller, agent: {'actions':{'show':'Show a project’s photo: pass its id.','act':'Follow the button.'}} })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
