// Generated from registry/case-study/case-study.spec.mjs: edit the spec, then run `pnpm generate`.
// A customer story: the quote and who said it beside the results, as figures that count up when the section scrolls in.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, output, signal } from '@angular/core'
import { createCaseStudy, type CaseMetric } from '@uispace/core/blocks/case-study'

@Component({
  selector: 'us-case-study',
  host: { style: 'display: contents' },
  template: `
    <section data-slot="case-study" data-block data-us [attr.data-visible]="state().visible ? '' : undefined" [attr.class]="hostClass()" [style.--hue]="state().hue">
      <div data-slot="case-study-card">
        <div data-slot="case-study-quote">
          <p data-slot="case-study-company">
            <i aria-hidden="true">{{ state().mark }}</i>
            {{ state().company }}
          </p>
          <blockquote><p>{{ state().quote }}</p></blockquote>
          <div data-slot="case-study-author">
            <span aria-hidden="true">{{ state().initials }}</span>
            <b>{{ state().author }}</b>
            <small>{{ state().byline }}</small>
          </div>
          <button type="button" data-slot="case-study-link" (click)="controller.read()">{{ state().link }}<i aria-hidden="true">→</i></button>
        </div>
        <dl data-slot="case-study-metrics">
          @for (m of state().metrics; track m.id) {
            <div data-slot="case-study-metric" [style.--i]="m.i" [style.--n]="m.n">
              <dt>{{ m.label }}</dt>
              <dd>
                <span aria-hidden="true">{{ m.prefix }}<b></b>{{ m.suffix }}</span>
                <span data-slot="sr-only">{{ m.spoken }}</span>
              </dd>
            </div>
          }
        </dl>
      </div>
    </section>
  `,
})
export class CaseStudy {
  readonly company = input.required<string>()
  readonly quote = input.required<string>()
  readonly author = input.required<string>()
  readonly byline = input<string>()
  readonly metrics = input.required<CaseMetric[]>()
  readonly hue = input<number>()
  readonly link = input<string>()
  readonly read = output<Record<string, never>>()
  /** The class on <us-case-study>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createCaseStudy({
    company: undefined as unknown as string,
    quote: undefined as unknown as string,
    author: undefined as unknown as string,
    byline: undefined,
    metrics: [] as CaseMetric[],
    hue: undefined,
    link: undefined,
    onRead: (event) => this.read.emit(event),
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setCompany(this.company()))
    effect(() => this.controller.setQuote(this.quote()))
    effect(() => this.controller.setAuthor(this.author()))
    effect(() => this.controller.setByline(this.byline()))
    effect(() => this.controller.setMetrics(this.metrics()))
    effect(() => this.controller.setHue(this.hue()))
    effect(() => this.controller.setLink(this.link()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="case-study"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'case-study', controller: this.controller, agent: {'actions':{'read':'Open the full story.'}} })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
