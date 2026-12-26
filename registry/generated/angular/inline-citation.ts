// Generated from registry/inline-citation/inline-citation.spec.mjs: edit the spec, then run `pnpm generate`.
// Numbered sources inside the sentence. Point at one and a card shows the page and the exact line it came from; move to the next and the card follows.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, output, signal } from '@angular/core'
import { createInlineCitation, type Citation } from '@uispace/core/inline-citation'

@Component({
  selector: 'us-inline-citation',
  host: { style: 'display: contents' },
  template: `
    <div data-slot="inline-citation" role="group" data-us [attr.aria-label]="state().label" [attr.class]="hostClass()">
      <p data-slot="inline-citation-text">
        @for (x of state().parts; track x.id) {
          <span>
            @if (x.cite) {
              <a data-slot="inline-citation-mark" target="_blank" rel="noopener" [attr.href]="x.href" [attr.data-id]="x.id" [attr.data-n]="x.n" [attr.data-on]="state().at === x.id ? '' : undefined" [attr.aria-label]="x.label" [attr.aria-describedby]="state().at === x.id ? 'inline-citation-source' : undefined">{{ x.text }}</a>
            } @else {
              {{ x.text }}
            }
          </span>
        }
      </p>
      @if (state().open) {
        <div data-slot="inline-citation-card" id="inline-citation-source" popover="manual" [attr.data-up]="state().up ? '' : undefined" [style.--x]="state().x" [style.--y]="state().y">
          <span data-slot="inline-citation-site">
            <i aria-hidden="true">{{ state().source.n }}</i>
            {{ state().source.site }}
            @if (state().source.date) {
              <time>{{ state().source.date }}</time>
            }
          </span>
          <a data-slot="inline-citation-title" target="_blank" rel="noopener" tabindex="-1" [attr.href]="state().source.url">{{ state().source.title }}</a>
          @if (state().source.quote) {
            <blockquote>{{ state().source.quote }}</blockquote>
          }
        </div>
      }
    </div>
  `,
})
export class InlineCitation {
  readonly text = input.required<string>()
  readonly sources = input.required<Citation[]>()
  readonly label = input<string>()
  readonly open = output<{ index: number }>()
  /** The class on <us-inline-citation>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createInlineCitation({
    text: undefined as unknown as string,
    sources: [] as Citation[],
    label: undefined,
    onOpen: (event) => this.open.emit(event),
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setText(this.text()))
    effect(() => this.controller.setSources(this.sources()))
    effect(() => this.controller.setLabel(this.label()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="inline-citation"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'inline-citation', controller: this.controller, agent: {'actions':[]} })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
