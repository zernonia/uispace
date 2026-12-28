// Generated from registry/masonry/masonry.spec.mjs: edit the spec, then run `pnpm generate`.
// Photos, notes and cards of any height in even columns, with no gaps. Tiles glide to their new places when you filter, add or resize, and more load as you near the end.
// Slot "item": <ng-template #item let-item>…</ng-template>
import { afterNextRender, Component, contentChild, DestroyRef, ElementRef, effect, inject, input, output, signal, TemplateRef } from '@angular/core'
import { NgTemplateOutlet } from '@angular/common'
import { createMasonry, type MasonryItem, type MasonryPack } from '@uispace/core/masonry'

@Component({
  selector: 'us-masonry',
  imports: [NgTemplateOutlet],
  host: { style: 'display: contents' },
  template: `
    <div data-slot="masonry" role="list" data-us [attr.aria-label]="state().label || undefined" [attr.class]="hostClass()" [style.--masonry-min]="state().min" [style.--masonry-gap]="state().gap">
      @for (x of state().items; track x.id) {
        <div data-slot="masonry-item" role="listitem" [attr.data-id]="x.id">
          @if (itemTemplate(); as template) {
            <ng-container *ngTemplateOutlet="template; context: { $implicit: x }" />
          } @else {
            <article data-slot="masonry-card" [attr.data-tinted]="x.color ? '' : undefined" [style.--tint]="x.color ?? ''">
              @if (x.image) {
                <img data-slot="masonry-image" draggable="false" decoding="async" [attr.src]="x.image ?? ''" [attr.alt]="x.alt ?? ''" [attr.width]="x.width" [attr.height]="x.height" />
              }
              @if (x.title || x.text || x.meta) {
                <div data-slot="masonry-words">
                  @if (x.title) {
                    <b data-slot="masonry-title">{{ x.title ?? '' }}</b>
                  }
                  @if (x.text) {
                    <p data-slot="masonry-text">{{ x.text ?? '' }}</p>
                  }
                  @if (x.meta) {
                    <small data-slot="masonry-meta">{{ x.meta ?? '' }}</small>
                  }
                </div>
              }
              @if (x.href) {
                <a data-slot="masonry-link" [attr.href]="x.href ?? ''" [attr.aria-label]="x.title ?? x.alt ?? 'Open'"></a>
              }
            </article>
          }
        </div>
      }
      <span data-slot="masonry-end" aria-hidden="true"></span>
    </div>
  `,
})
export class Masonry {
  readonly items = input.required<MasonryItem[]>()
  readonly columnWidth = input<number>()
  readonly maxColumns = input<number>()
  readonly gap = input<number>()
  readonly pack = input<MasonryPack>()
  readonly label = input<string>()
  readonly endReached = output<{ count: number }>()
  /** The class on <us-masonry>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })
  readonly itemTemplate = contentChild<TemplateRef<{ $implicit: MasonryItem }>>('item')

  protected readonly controller = createMasonry({
    items: [] as MasonryItem[],
    columnWidth: undefined,
    maxColumns: undefined,
    gap: undefined,
    pack: undefined,
    label: undefined,
    onEndReached: (event) => this.endReached.emit(event),
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setItems(this.items()))
    effect(() => this.controller.setColumnWidth(this.columnWidth()))
    effect(() => this.controller.setMaxColumns(this.maxColumns()))
    effect(() => this.controller.setGap(this.gap()))
    effect(() => this.controller.setPack(this.pack()))
    effect(() => this.controller.setLabel(this.label()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="masonry"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'masonry', controller: this.controller, agent: {'actions':[]} })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
