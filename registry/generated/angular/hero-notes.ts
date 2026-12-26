// Generated from registry/hero-notes/hero-notes.spec.mjs: edit the spec, then run `pnpm generate`.
// A hero for people who find things out: a table of scattered notes that sorts itself into findings, and scatters again when asked.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, output, signal } from '@angular/core'
import { createHeroNotes, type FieldNote, type Finding } from '@uispace/core/blocks/hero-notes'

@Component({
  selector: 'us-hero-notes',
  host: { style: 'display: contents' },
  template: `
    <section data-slot="hero-notes" data-block data-us [attr.data-visible]="state().visible ? '' : undefined" [attr.class]="hostClass()">
      <div data-slot="hero-notes-layout">
        <div data-slot="hero-notes-copy">
          <h1>{{ state().heading }}</h1>
          @if (state().subheading) {
            <p data-slot="hero-notes-subheading">{{ state().subheading }}</p>
          }
          <div data-slot="hero-notes-actions">
            <button type="button" data-slot="button" data-variant="solid" data-size="lg" (click)="controller.act('primary')">{{ state().primary }}</button>
            @if (state().secondary) {
              <button type="button" data-slot="button" data-variant="ghost" data-size="lg" (click)="controller.act('secondary')">{{ state().secondary }}</button>
            }
          </div>
        </div>
        <div data-slot="hero-notes-stage">
          <div data-slot="hero-notes-table" [attr.data-sorted]="state().sorted ? '' : undefined" [style.--cols]="state().cols" [style.--rows]="state().rows">
            @for (f of state().findings; track f.id) {
              <h2 data-slot="hero-notes-finding" [style.--i]="f.i">{{ f.title }}</h2>
            }
            <ul>
              @for (n of state().notes; track n.id) {
                <li data-slot="hero-notes-note" [style.--g]="n.g" [style.--i]="n.i" [style.--x]="n.x" [style.--y]="n.y" [style.--turn]="n.turn">
                  <p>{{ n.text }}</p>
                  @if (n.who) {
                    <small>{{ n.who }}</small>
                  }
                </li>
              }
            </ul>
          </div>
          <button type="button" data-slot="button" data-variant="outline" [attr.aria-pressed]="state().sorted ? 'true' : 'false'" (click)="controller.toggle()">{{ state().button }}</button>
        </div>
      </div>
    </section>
  `,
})
export class HeroNotes {
  readonly heading = input.required<string>()
  readonly subheading = input<string>()
  readonly primary = input<string>()
  readonly secondary = input<string>()
  readonly notes = input.required<FieldNote[]>()
  readonly findings = input.required<Finding[]>()
  readonly sort = input<string>()
  readonly scatter = input<string>()
  readonly action = output<{ action: 'primary' | 'secondary' }>()
  /** The class on <us-hero-notes>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createHeroNotes({
    heading: undefined as unknown as string,
    subheading: undefined,
    primary: undefined,
    secondary: undefined,
    notes: [] as FieldNote[],
    findings: [] as Finding[],
    sort: undefined,
    scatter: undefined,
    onAction: (event) => this.action.emit(event),
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setHeading(this.heading()))
    effect(() => this.controller.setSubheading(this.subheading()))
    effect(() => this.controller.setPrimary(this.primary()))
    effect(() => this.controller.setSecondary(this.secondary()))
    effect(() => this.controller.setNotes(this.notes()))
    effect(() => this.controller.setFindings(this.findings()))
    effect(() => this.controller.setSort(this.sort()))
    effect(() => this.controller.setScatter(this.scatter()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="hero-notes"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'hero-notes', controller: this.controller, agent: {'actions':{'toggle':'Sort the notes into findings, or scatter them again.','act':'Follow a button: pass \'primary\' or \'secondary\'.'}} })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
