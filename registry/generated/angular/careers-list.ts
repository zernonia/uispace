// Generated from registry/careers-list/careers-list.spec.mjs: edit the spec, then run `pnpm generate`.
// Open roles with team chips and a search that filter as you type, a count that follows, and rows whose arrow slides on hover.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, output, signal } from '@angular/core'
import { createCareersList, type Job } from '@uispace/core/blocks/careers-list'

import { Radio, RadioGroup } from '@ui-sdk/angular/radio'

@Component({
  selector: 'us-careers-list',
  imports: [Radio, RadioGroup],
  host: { style: 'display: contents' },
  template: `
    <section data-slot="careers-list" data-block data-us [attr.data-visible]="state().visible ? '' : undefined" [attr.class]="hostClass()">
      <header data-slot="block-head">
        <h2>{{ state().heading }}</h2>
        <p>{{ state().subheading }}</p>
      </header>
      <div data-slot="careers-list-tools">
        <div uiRadioGroup [value]="state().teamPick" data-part="careers-list-teams" data-variant="chips" aria-label="Team" (valueChange)="controller.team($any($event))">
          @for (t of state().teams; track t.id) {
            <button uiRadio [value]="t.id">{{ t.label }}<small>{{ t.n }}</small></button>
          }
        </div>
        <label data-slot="careers-list-search">
          <span aria-hidden="true"></span>
          <input type="search" placeholder="Search roles" aria-label="Search roles" />
        </label>
      </div>
      <p data-slot="careers-list-count" aria-live="polite">{{ state().count }}</p>
      <ul data-slot="careers-list-jobs">
        @for (j of state().jobs; track j.id) {
          <li [style.--i]="j.i">
            <button type="button" data-slot="careers-list-job" (click)="controller.apply(j.id)">
              <span data-slot="careers-list-title">
                <b>{{ j.title }}</b>
                @if (j.isNew) {
                  <em>New</em>
                }
              </span>
              <span data-slot="careers-list-team">{{ j.team }}</span>
              <span data-slot="careers-list-where">{{ j.location }} · {{ j.type }}</span>
              <i aria-hidden="true"></i>
            </button>
          </li>
        }
      </ul>
      @if (state().empty) {
        <p data-slot="careers-list-empty">No roles match. Try another team or search.</p>
      }
    </section>
  `,
})
export class CareersList {
  readonly heading = input.required<string>()
  readonly subheading = input<string>()
  readonly jobs = input.required<Job[]>()
  readonly apply = output<{ id: string }>()
  /** The class on <us-careers-list>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createCareersList({
    heading: undefined as unknown as string,
    subheading: undefined,
    jobs: [] as Job[],
    onApply: (event) => this.apply.emit(event),
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setHeading(this.heading()))
    effect(() => this.controller.setSubheading(this.subheading()))
    effect(() => this.controller.setJobs(this.jobs()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="careers-list"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'careers-list', controller: this.controller, agent: {'actions':{'team':'Show one team’s roles: pass the team id from state.','apply':'Start an application for a role: pass the role id.'}} })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
