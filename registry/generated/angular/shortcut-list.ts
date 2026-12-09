// Generated from registry/shortcut-list/shortcut-list.spec.mjs: edit the spec, then run `pnpm generate`.
// A keyboard shortcut sheet in groups, filtered as you type with the matching words marked.

import { afterNextRender, ChangeDetectorRef, Component, contentChild, DestroyRef, ElementRef, effect, inject, input, output, signal, TemplateRef } from '@angular/core'
import { NgTemplateOutlet } from '@angular/common'
import { createShortcutList, type ShortcutGroup } from '@uiverse/core/shortcut-list'

@Component({
  selector: 'uv-shortcut-list',
  imports: [NgTemplateOutlet],
  host: { style: 'display: contents' },
  template: `
    <div data-slot="shortcut-list">
      <input type="search" data-slot="shortcut-list-search" [attr.placeholder]="state().placeholder" [attr.aria-label]="state().placeholder" />
      @for (g of state().groups; track g.id) {
        <section data-slot="shortcut-list-group">
          <h4>{{ g.label }}</h4>
          <ul>
            @for (it of g.items; track it.id) {
              <li data-slot="shortcut-list-item" [style.--i]="it.i">
                <span>{{ it.before }}<mark>{{ it.hit }}</mark>{{ it.after }}</span>
                <span data-slot="shortcut-list-keys">
                  @for (k of it.keys; track k.id) {
                    <kbd data-slot="kbd">{{ k.k }}</kbd>
                  }
                </span>
              </li>
            }
          </ul>
        </section>
      }
      @if (state().none) {
        <p data-slot="shortcut-list-empty">No shortcut matches “{{ state().q }}”.</p>
      }
    </div>
  `,
})
export class ShortcutList {
  readonly groups = input.required<ShortcutGroup[]>()
  readonly placeholder = input<string>()

  protected readonly controller = createShortcutList({
    groups: [] as ShortcutGroup[],
    placeholder: undefined,
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setGroups(this.groups()))
    effect(() => this.controller.setPlaceholder(this.placeholder()))
    afterNextRender(() => this.controller.mount(host.querySelector<HTMLElement>('[data-slot="shortcut-list"]')!))
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
