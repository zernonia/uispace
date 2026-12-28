// Generated from registry/expanding-card/expanding-card.spec.mjs: edit the spec, then run `pnpm generate`.
// Cards that grow into their whole story, picture and title along with them, and shrink back into place when you close them or pull them down.
// Slot "detail": <ng-template #detail let-item>…</ng-template>
import { afterNextRender, ChangeDetectorRef, Component, contentChild, DestroyRef, ElementRef, effect, inject, input, output, signal, TemplateRef } from '@angular/core'
import { NgTemplateOutlet } from '@angular/common'
import { createExpandingCard, type ExpandingItem } from '@uispace/core/expanding-card'

@Component({
  selector: 'us-expanding-card',
  imports: [NgTemplateOutlet],
  host: { style: 'display: contents' },
  template: `
    <div data-slot="expanding-card" role="group" data-us [attr.aria-label]="state().label" [attr.class]="hostClass()">
      @for (x of state().items; track x.id) {
        <button type="button" data-slot="expanding-card-tile" aria-haspopup="dialog" [attr.data-id]="x.id" (click)="controller.open(x.id)" [style.--tint]="x.color ?? ''">
          <img alt draggable="false" decoding="async" [attr.src]="x.image" />
          <span data-slot="expanding-card-words">
            @if (x.eyebrow) {
              <small>{{ x.eyebrow ?? '' }}</small>
            }
            <b>{{ x.title }}</b>
            @if (x.text) {
              <span>{{ x.text ?? '' }}</span>
            }
          </span>
        </button>
      }
      @if (state().isOpen && state().current) {
        <div data-slot="expanding-card-overlay" role="dialog" aria-modal="true" [attr.aria-label]="state().current?.title ?? ''">
          <div data-slot="expanding-card-backdrop" aria-hidden="true" (click)="controller.close()"></div>
          <article data-slot="expanding-card-open">
            <div data-slot="expanding-card-hero" [style.--tint]="state().current?.color ?? ''">
              <img draggable="false" [attr.src]="state().current?.image ?? ''" [attr.alt]="state().current?.alt ?? ''" />
              <span data-slot="expanding-card-words">
                @if (state().current!.eyebrow) {
                  <small>{{ state().current!.eyebrow ?? '' }}</small>
                }
                <b>{{ state().current!.title }}</b>
                @if (state().current!.text) {
                  <span>{{ state().current!.text ?? '' }}</span>
                }
              </span>
            </div>
            <div data-slot="expanding-card-more">
              @if (detailTemplate(); as template) {
                <ng-container *ngTemplateOutlet="template; context: { $implicit: state.current! }" />
              } @else {
                @for (line of (state().current?.body ?? []); track line) {
                  <p>{{ line }}</p>
                }
              }
            </div>
            <button type="button" data-slot="expanding-card-close" aria-label="Close" (click)="controller.close()">
              <svg viewBox="0 0 16 16" aria-hidden="true"><path d="m4 4 8 8M12 4l-8 8"></path></svg>
            </button>
          </article>
        </div>
      }
    </div>
  `,
})
export class ExpandingCard {
  readonly items = input.required<ExpandingItem[]>()
  readonly label = input<string>()
  readonly openChange = output<{ item: ExpandingItem; open: boolean }>()
  /** The class on <us-expanding-card>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })
  readonly detailTemplate = contentChild<TemplateRef<{ $implicit: ExpandingItem }>>('detail')

  protected readonly controller = createExpandingCard({
    items: [] as ExpandingItem[],
    label: undefined,
    onOpenChange: (event) => this.openChange.emit(event),
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setItems(this.items()))
    effect(() => this.controller.setLabel(this.label()))
    const changes = inject(ChangeDetectorRef)
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="expanding-card"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'expanding-card', controller: this.controller, agent: {'actions':{'open':'Open one card: pass its id.','close':'Close the open card.'}} })
      this.controller.mount(el, () => changes.detectChanges())
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
