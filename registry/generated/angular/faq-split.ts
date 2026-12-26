// Generated from registry/faq-split/faq-split.spec.mjs: edit the spec, then run `pnpm generate`.
// A heading on one side and questions on the other; one answer opens at a time, its height easing open.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, signal } from '@angular/core'
import { createFaqSplit, type Faq } from '@uispace/core/blocks/faq-split'

@Component({
  selector: 'us-faq-split',
  host: { style: 'display: contents' },
  template: `
    <section data-slot="faq-split" data-block data-us [attr.class]="hostClass()">
      <div data-slot="faq-split-layout">
        <header data-slot="faq-split-head"><h2>{{ state().title }}</h2><p>{{ state().subtitle }}</p></header>
        <div data-slot="faq-split-list">
          @for (f of state().rows; track f.id) {
            <div data-slot="faq-split-item" [attr.data-open]="f.open ? '' : undefined">
              <h3>
                <button type="button" data-slot="faq-split-question" [attr.aria-expanded]="f.open ? 'true' : 'false'" (click)="controller.toggle(f.id)"><span>{{ f.question }}</span><i aria-hidden="true"></i></button>
              </h3>
              <div data-slot="faq-split-answer"><div><p>{{ f.answer }}</p></div></div>
            </div>
          }
        </div>
      </div>
    </section>
  `,
})
export class FaqSplit {
  readonly title = input.required<string>()
  readonly subtitle = input<string>()
  readonly items = input.required<Faq[]>()
  readonly open = input<string>()

  /** The class on <us-faq-split>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createFaqSplit({
    title: undefined as unknown as string,
    subtitle: undefined,
    items: [] as Faq[],
    open: undefined,
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setTitle(this.title()))
    effect(() => this.controller.setSubtitle(this.subtitle()))
    effect(() => this.controller.setItems(this.items()))
    effect(() => this.controller.setOpen(this.open()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="faq-split"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'faq-split', controller: this.controller, agent: {'actions':{'toggle':'Open or close an answer: pass the question id.'}} })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
