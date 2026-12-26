// Generated from registry/hero-issue/hero-issue.spec.mjs: edit the spec, then run `pnpm generate`.
// A hero for something printed: an issue that opens, its pages turned with buttons or pulled over by the edge.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, output, signal } from '@angular/core'
import { createHeroIssue, type IssuePage } from '@uispace/core/blocks/hero-issue'

@Component({
  selector: 'us-hero-issue',
  host: { style: 'display: contents' },
  template: `
    <section data-slot="hero-issue" data-block data-us [attr.data-visible]="state().visible ? '' : undefined" [attr.class]="hostClass()">
      <div data-slot="hero-issue-layout">
        <div data-slot="hero-issue-copy">
          <h1>{{ state().heading }}</h1>
          @if (state().subheading) {
            <p data-slot="hero-issue-subheading">{{ state().subheading }}</p>
          }
          <div data-slot="hero-issue-actions">
            <button type="button" data-slot="button" data-variant="solid" data-size="lg" (click)="controller.act('primary')">{{ state().primary }}</button>
            @if (state().secondary) {
              <button type="button" data-slot="button" data-variant="ghost" data-size="lg" (click)="controller.act('secondary')">{{ state().secondary }}</button>
            }
          </div>
          @if (state().note) {
            <p data-slot="hero-issue-note">{{ state().note }}</p>
          }
        </div>
        <div data-slot="hero-issue-stage">
          <div data-slot="hero-issue-book" role="group" [attr.aria-label]="state().issue || state().masthead" [attr.data-side]="state().side">
            @for (l of state().leaves; track l.id) {
              <div data-slot="hero-issue-leaf" [attr.data-near]="l.near ? '' : undefined" [style.--z]="l.z">
                <div data-slot="hero-issue-page" data-side="front" [attr.data-kind]="l.front.kind">
                  @if (l.front.image) {
                    <img draggable="false" decoding="async" [attr.src]="l.front.image" [attr.alt]="l.front.alt" />
                  }
                  @if (l.front.kind === 'cover') {
                    <p data-slot="hero-issue-masthead">{{ state().masthead }}</p>
                  }
                  <div>
                    @if (l.front.kicker) {
                      <small>{{ l.front.kicker }}</small>
                    }
                    @if (l.front.title) {
                      <b>{{ l.front.title }}</b>
                    }
                    @if (l.front.text) {
                      <p>{{ l.front.text }}</p>
                    }
                  </div>
                </div>
                <div data-slot="hero-issue-page" data-side="back" [attr.data-kind]="l.back.kind">
                  @if (l.back.image) {
                    <img draggable="false" decoding="async" [attr.src]="l.back.image" [attr.alt]="l.back.alt" />
                  }
                  @if (l.back.kind === 'cover') {
                    <p data-slot="hero-issue-masthead">{{ state().masthead }}</p>
                  }
                  <div>
                    @if (l.back.kicker) {
                      <small>{{ l.back.kicker }}</small>
                    }
                    @if (l.back.title) {
                      <b>{{ l.back.title }}</b>
                    }
                    @if (l.back.text) {
                      <p>{{ l.back.text }}</p>
                    }
                  </div>
                </div>
              </div>
            }
          </div>
          <div data-slot="hero-issue-controls">
            <button type="button" data-slot="button" data-variant="outline" data-size="sm" [disabled]="state().first" (click)="controller.prev()">Back</button>
            <span role="status">{{ state().where }}</span>
            <button type="button" data-slot="button" data-variant="outline" data-size="sm" [disabled]="state().last" (click)="controller.next()">Turn the page</button>
          </div>
        </div>
      </div>
    </section>
  `,
})
export class HeroIssue {
  readonly heading = input.required<string>()
  readonly subheading = input<string>()
  readonly primary = input<string>()
  readonly secondary = input<string>()
  readonly note = input<string>()
  readonly masthead = input.required<string>()
  readonly issue = input<string>()
  readonly pages = input.required<IssuePage[]>()
  readonly action = output<{ action: 'primary' | 'secondary' }>()
  readonly turn = output<{ page: number }>()
  /** The class on <us-hero-issue>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createHeroIssue({
    heading: undefined as unknown as string,
    subheading: undefined,
    primary: undefined,
    secondary: undefined,
    note: undefined,
    masthead: undefined as unknown as string,
    issue: undefined,
    pages: [] as IssuePage[],
    onAction: (event) => this.action.emit(event),
    onTurn: (event) => this.turn.emit(event),
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setHeading(this.heading()))
    effect(() => this.controller.setSubheading(this.subheading()))
    effect(() => this.controller.setPrimary(this.primary()))
    effect(() => this.controller.setSecondary(this.secondary()))
    effect(() => this.controller.setNote(this.note()))
    effect(() => this.controller.setMasthead(this.masthead()))
    effect(() => this.controller.setIssue(this.issue()))
    effect(() => this.controller.setPages(this.pages()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="hero-issue"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'hero-issue', controller: this.controller, agent: {'actions':{'next':'Turn to the next pages.','prev':'Turn back.','act':'Follow a button: pass \'primary\' or \'secondary\'.'}} })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
