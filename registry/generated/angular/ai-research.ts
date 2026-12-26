// Generated from registry/ai-research/ai-research.spec.mjs: edit the spec, then run `pnpm generate`.
// Research with an assistant: ask, watch the reasoning stream, then read the answer and its sources.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, output, signal } from '@angular/core'
import { createAiResearch, type Source, type PromptModel } from '@uispace/core/blocks/ai-research'
import { PromptInput } from './prompt-input'
import { Reasoning } from './reasoning'
import { Sources } from './sources'

@Component({
  selector: 'us-ai-research',
  imports: [PromptInput, Reasoning, Sources],
  host: { style: 'display: contents' },
  template: `
    <section data-slot="ai-research" data-block data-us [attr.data-visible]="state().visible ? '' : undefined" [attr.class]="hostClass()">
      @if (state().heading) {
        <header data-slot="block-head">
          <h2>{{ state().heading }}</h2>
          <p>{{ state().subheading }}</p>
        </header>
      }
      <div data-slot="ai-research-body">
        <us-prompt-input [placeholder]="state().placeholder" [loading]="state().streaming" [models]="state().models" (send)="controller.ask($event.text)"></us-prompt-input>
        @if (state().asked) {
          <div data-slot="ai-research-run">
            <p data-slot="ai-research-question">{{ state().question }}</p>
            <us-reasoning [text]="state().thought" [streaming]="state().streaming"></us-reasoning>
            @if (state().done) {
              <div data-slot="ai-research-answer" aria-live="polite">
                <p>{{ state().answer }}</p>
                <us-sources [items]="state().sources"></us-sources>
              </div>
            }
          </div>
        }
      </div>
    </section>
  `,
})
export class AiResearch {
  readonly heading = input<string>()
  readonly subheading = input<string>()
  readonly thought = input.required<string>()
  readonly answer = input.required<string>()
  readonly sources = input.required<Source[]>()
  readonly placeholder = input<string>()
  readonly models = input<PromptModel[]>()
  readonly ask = output<{ text: string }>()
  /** The class on <us-ai-research>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createAiResearch({
    heading: undefined,
    subheading: undefined,
    thought: undefined as unknown as string,
    answer: undefined as unknown as string,
    sources: [] as Source[],
    placeholder: undefined,
    models: undefined,
    onAsk: (event) => this.ask.emit(event),
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setHeading(this.heading()))
    effect(() => this.controller.setSubheading(this.subheading()))
    effect(() => this.controller.setThought(this.thought()))
    effect(() => this.controller.setAnswer(this.answer()))
    effect(() => this.controller.setSources(this.sources()))
    effect(() => this.controller.setPlaceholder(this.placeholder()))
    effect(() => this.controller.setModels(this.models()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="ai-research"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'ai-research', controller: this.controller, agent: {'actions':{'ask':'Ask a research question: pass the text. The reasoning streams, then the answer and its sources.'}} })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
