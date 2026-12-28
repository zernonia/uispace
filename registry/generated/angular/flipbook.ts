// Generated from registry/flipbook/flipbook.spec.mjs: edit the spec, then run `pnpm generate`.
// A magazine whose pages fold and curl under your finger. Pull a corner, press a page or use the arrow keys; two pages side by side, or one on a phone.
// Slot "sheet": <ng-template #sheet let-leaf>…</ng-template>
import { afterNextRender, Component, contentChild, DestroyRef, ElementRef, effect, inject, input, output, signal, TemplateRef } from '@angular/core'
import { NgTemplateOutlet } from '@angular/common'
import { createFlipbook, type FlipPage } from '@uispace/core/flipbook'

@Component({
  selector: 'us-flipbook',
  imports: [NgTemplateOutlet],
  host: { style: 'display: contents' },
  template: `
    <section data-slot="flipbook" data-us [attr.aria-label]="state().label" [attr.class]="hostClass()">
      <div data-slot="flipbook-stage">
        @for (p of state().pages; track p.id) {
          <article data-slot="flipbook-page" [attr.data-index]="state().pages.indexOf(p)" [attr.data-tinted]="p.color ? '' : undefined" [attr.data-full]="p.image &amp;&amp; !p.text ? '' : undefined" [style.--tint]="p.color ?? ''">
            @if (sheetTemplate(); as template) {
              <ng-container *ngTemplateOutlet="template; context: { $implicit: p }" />
            } @else {
              @if (p.image) {
                <img draggable="false" decoding="async" [attr.src]="p.image ?? ''" [attr.alt]="p.alt ?? ''" />
              }
              @if (p.eyebrow || p.title || p.text) {
                <div data-slot="flipbook-words">
                  @if (p.eyebrow) {
                    <small>{{ p.eyebrow ?? '' }}</small>
                  }
                  @if (p.title) {
                    <h3>{{ p.title ?? '' }}</h3>
                  }
                  @if (p.text) {
                    <p>{{ p.text ?? '' }}</p>
                  }
                </div>
              }
            }
          </article>
        }
        <div data-slot="flipbook-paper" aria-hidden="true"></div>
        <div data-slot="flipbook-cast" aria-hidden="true"><i></i></div>
        <div data-slot="flipbook-gloss" aria-hidden="true"><i></i></div>
      </div>
      <footer data-slot="flipbook-foot">
        <button type="button" data-slot="flipbook-step" aria-label="Previous page" [disabled]="state().first" (click)="controller.previous()">
          <svg viewBox="0 0 16 16" aria-hidden="true"><path d="m9.500 4-4 4 4 4"></path></svg>
        </button>
        <span aria-hidden="true">{{ state().place }}</span>
        <span data-slot="sr-only" role="status">{{ state().said }}</span>
        <button type="button" data-slot="flipbook-step" aria-label="Next page" [disabled]="state().final" (click)="controller.next()">
          <svg viewBox="0 0 16 16" aria-hidden="true"><path d="m6.500 4 4 4-4 4"></path></svg>
        </button>
      </footer>
    </section>
  `,
})
export class Flipbook {
  readonly pages = input.required<FlipPage[]>()
  readonly page = input<number>()
  readonly ratio = input<number>()
  readonly label = input<string>()
  readonly pageChange = output<{ page: number; pages: number[] }>()
  /** The class on <us-flipbook>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })
  readonly sheetTemplate = contentChild<TemplateRef<{ $implicit: FlipPage }>>('sheet')

  protected readonly controller = createFlipbook({
    pages: [] as FlipPage[],
    page: undefined,
    ratio: undefined,
    label: undefined,
    onPageChange: (event) => this.pageChange.emit(event),
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setPages(this.pages()))
    effect(() => this.controller.setPage(this.page()))
    effect(() => this.controller.setRatio(this.ratio()))
    effect(() => this.controller.setLabel(this.label()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="flipbook"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'flipbook', controller: this.controller, agent: {'actions':{'next':'Turn to the next page.','previous':'Turn back a page.','open':'Open at a page: pass its number, from 0.'}} })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
