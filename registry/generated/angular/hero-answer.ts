// Generated from registry/hero-answer/hero-answer.spec.mjs: edit the spec, then run `pnpm generate`.
// A hero for an assistant that shows its work: pick a question and the answer arrives sentence by sentence, each number opening the source and the line behind it.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, output, signal } from '@angular/core'
import { createHeroAnswer, type AnswerQuestion } from '@uispace/core/blocks/hero-answer'

import { Radio, RadioGroup } from '@ui-sdk/angular/radio'

@Component({
  selector: 'us-hero-answer',
  imports: [Radio, RadioGroup],
  host: { style: 'display: contents' },
  template: `
    <section data-slot="hero-answer" data-block data-us [attr.data-visible]="state().visible ? '' : undefined" [attr.class]="hostClass()">
      <div data-slot="hero-answer-copy">
        <h1>{{ state().heading }}</h1>
        @if (state().subheading) {
          <p data-slot="hero-answer-subheading">{{ state().subheading }}</p>
        }
        <div data-slot="hero-answer-actions">
          <button type="button" data-slot="button" data-variant="solid" data-size="lg" (click)="controller.act('primary')">{{ state().primary }}</button>
          @if (state().secondary) {
            <button type="button" data-slot="button" data-variant="ghost" data-size="lg" (click)="controller.act('secondary')">{{ state().secondary }}</button>
          }
        </div>
        @if (state().note) {
          <p data-slot="hero-answer-note">{{ state().note }}</p>
        }
      </div>
      <div data-slot="hero-answer-panel">
        <div uiRadioGroup [value]="state().pick" data-variant="chips" data-part="hero-answer-questions" [attr.aria-label]="state().questionsLabel" (valueChange)="controller.choose($any($event))">
          @for (c of state().chips; track c.id) {
            <button uiRadio [value]="c.id">{{ c.label }}</button>
          }
        </div>
        <div data-slot="hero-answer-body">
          <div data-slot="hero-answer-text">
            <h2>{{ state().question }}</h2>
            <p>
              @for (s of state().sentences; track s.id) {
                <span data-slot="hero-answer-sentence" [attr.data-shown]="s.shown ? '' : undefined" [attr.data-on]="s.on ? '' : undefined">
                  {{ s.text }}
                  @if (s.n) {
                    <button type="button" data-slot="hero-answer-cite" [attr.data-source]="s.source" [attr.aria-label]="s.label" (click)="controller.cite(s.source)">{{ s.n }}</button>
                  }
                </span>
              }
            </p>
            <p data-slot="hero-answer-work" role="status" [attr.data-done]="state().done ? '' : undefined">{{ state().done ? state().work : '' }}</p>
          </div>
          <div data-slot="hero-answer-sources">
            <h3>{{ state().sourcesLabel }}</h3>
            <ol>
              @for (x of state().sources; track x.id) {
                <li [attr.data-shown]="x.shown ? '' : undefined" [attr.data-on]="x.on ? '' : undefined">
                  <i aria-hidden="true">{{ x.n }}</i>
                  <div>
                    <b>{{ x.title }}</b>
                    <small>{{ x.from }}</small>
                    <q>{{ x.quote }}</q>
                  </div>
                </li>
              }
            </ol>
          </div>
        </div>
      </div>
    </section>
  `,
})
export class HeroAnswer {
  readonly heading = input.required<string>()
  readonly subheading = input<string>()
  readonly primary = input<string>()
  readonly secondary = input<string>()
  readonly note = input<string>()
  readonly questions = input.required<AnswerQuestion[]>()
  readonly questionsLabel = input<string>()
  readonly sourcesLabel = input<string>()
  readonly action = output<{ action: 'primary' | 'secondary' }>()
  readonly source = output<{ id: string }>()
  /** The class on <us-hero-answer>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createHeroAnswer({
    heading: undefined as unknown as string,
    subheading: undefined,
    primary: undefined,
    secondary: undefined,
    note: undefined,
    questions: [] as AnswerQuestion[],
    questionsLabel: undefined,
    sourcesLabel: undefined,
    onAction: (event) => this.action.emit(event),
    onSource: (event) => this.source.emit(event),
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
    effect(() => this.controller.setQuestions(this.questions()))
    effect(() => this.controller.setQuestionsLabel(this.questionsLabel()))
    effect(() => this.controller.setSourcesLabel(this.sourcesLabel()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="hero-answer"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'hero-answer', controller: this.controller, agent: {'actions':{'choose':'Ask one of the questions: pass its id.','cite':'Light up a source: pass its id.','act':'Follow a button: pass \'primary\' or \'secondary\'.'}} })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
