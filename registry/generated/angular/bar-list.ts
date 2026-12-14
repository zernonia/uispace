// Generated from registry/bar-list/bar-list.spec.mjs: edit the spec, then run `pnpm generate`.
// Ranked rows (pages, sources, countries) with a bar behind each label: bars grow in one after another and ease to new widths, with a button for the rest.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, signal } from '@angular/core'
import { NgTemplateOutlet } from '@angular/common'
import { createBarList, type BarListItem } from '@uispace/core/bar-list'

@Component({
  selector: 'us-bar-list',
  imports: [NgTemplateOutlet],
  host: { style: 'display: contents' },
  template: `
    <figure data-slot="bar-list">
      <ol data-slot="bar-list-rows" [attr.aria-label]="'Ranked by ' + state().valueLabel">
        @for (r of state().rows; track r.id) {
          <li data-slot="bar-list-row" [style.--w]="r.width" [style.--i]="r.index">
            <span data-slot="bar-list-bar" aria-hidden="true"></span>
            <span data-slot="bar-list-label">
              {{ r.label }}
              @if (r.detail) {
                <small>{{ r.detail }}</small>
              }
            </span>
            <span data-slot="bar-list-value">{{ r.value }}<small>{{ r.share }}</small></span>
          </li>
        }
      </ol>
      @if (state().more) {
        <button type="button" data-slot="bar-list-more" (click)="controller.showAll()">{{ state().rest }}</button>
      }
    </figure>
  `,
})
export class BarList {
  readonly data = input.required<BarListItem[]>()
  readonly limit = input<number>()
  readonly valueLabel = input<string>()
  readonly format = input<Intl.NumberFormatOptions>()

  protected readonly controller = createBarList({
    data: [] as BarListItem[],
    limit: undefined,
    valueLabel: undefined,
    format: undefined,
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setData(this.data()))
    effect(() => this.controller.setLimit(this.limit()))
    effect(() => this.controller.setValueLabel(this.valueLabel()))
    effect(() => this.controller.setFormat(this.format()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="bar-list"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'bar-list', controller: this.controller, agent: {'actions':{'showAll':'Show the rows that are folded away.'}} })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
