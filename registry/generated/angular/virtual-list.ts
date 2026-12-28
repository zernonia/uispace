// Generated from registry/virtual-list/virtual-list.spec.mjs: edit the spec, then run `pnpm generate`.
// Ten thousand rows of any height, scrolling as smoothly as ten: only those near the view are in the page. Jump to any row, load at either end, or follow the newest.
// Slot "item": <ng-template #item let-item>…</ng-template>
import { afterNextRender, Component, contentChild, DestroyRef, ElementRef, effect, inject, input, output, signal, TemplateRef } from '@angular/core'
import { NgTemplateOutlet } from '@angular/common'
import { createVirtualList, type VirtualItem } from '@uispace/core/virtual-list'

@Component({
  selector: 'us-virtual-list',
  imports: [NgTemplateOutlet],
  host: { style: 'display: contents' },
  template: `
    <div data-slot="virtual-list" role="region" tabindex="0" data-us [attr.aria-label]="state().label" [attr.class]="hostClass()">
      <div data-slot="virtual-list-rows" role="list" [style.--tall]="state().height">
        @for (r of state().rows; track r.id) {
          <div data-slot="virtual-list-row" role="listitem" [attr.data-id]="r.id" [attr.aria-setsize]="r.size" [attr.aria-posinset]="r.at" [style.--y]="r.y">
            @if (itemTemplate(); as template) {
              <ng-container *ngTemplateOutlet="template; context: { $implicit: r.item }" />
            } @else {
              <div data-slot="virtual-list-line">
                @if (r.item.image) {
                  <img alt draggable="false" decoding="async" [attr.src]="r.item.image ?? ''" />
                }
                <div data-slot="virtual-list-words">
                  <span>
                    <b>{{ r.item.title ?? '' }}</b>
                    @if (r.item.meta) {
                      <small>{{ r.item.meta ?? '' }}</small>
                    }
                  </span>
                  @if (r.item.text) {
                    <p>{{ r.item.text ?? '' }}</p>
                  }
                </div>
              </div>
            }
          </div>
        }
      </div>
    </div>
  `,
})
export class VirtualList {
  readonly items = input.required<VirtualItem[]>()
  readonly estimate = input<number>()
  readonly show = input<string>()
  readonly follow = input<boolean>()
  readonly label = input<string>()
  readonly endReached = output<{ count: number }>()
  /** The class on <us-virtual-list>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })
  readonly itemTemplate = contentChild<TemplateRef<{ $implicit: VirtualItem }>>('item')

  protected readonly controller = createVirtualList({
    items: [] as VirtualItem[],
    estimate: undefined,
    show: undefined,
    follow: undefined,
    label: undefined,
    onEndReached: (event) => this.endReached.emit(event),
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setItems(this.items()))
    effect(() => this.controller.setEstimate(this.estimate()))
    effect(() => this.controller.setShow(this.show()))
    effect(() => this.controller.setFollow(this.follow()))
    effect(() => this.controller.setLabel(this.label()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="virtual-list"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'virtual-list', controller: this.controller, agent: {'actions':{'jump':'Bring a row into view: pass its id.'}} })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
