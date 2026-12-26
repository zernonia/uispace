// Generated from registry/shortcut-list/shortcut-list.spec.mjs: edit the spec, then run `pnpm generate`.
// A keyboard shortcut sheet in groups, filtered as you type with the matching words marked.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, signal } from '@angular/core'
import { createShortcutList, type ShortcutGroup } from '@uispace/core/shortcut-list'

@Component({
  selector: 'us-shortcut-list',
  host: { style: 'display: contents' },
  template: `
    <div data-slot="shortcut-list" data-us [attr.class]="hostClass()">
      <input type="search" data-slot="shortcut-list-search" [attr.placeholder]="state().placeholder" [attr.aria-label]="state().placeholder" />
      @for (g of state().groups; track g.id) {
        <section data-slot="shortcut-list-group">
          <h3>{{ g.label }}</h3>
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

  /** The class on <us-shortcut-list>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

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
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="shortcut-list"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'shortcut-list', controller: this.controller, agent: {'actions':{'search':'Filter the shortcuts: pass the search text.'}} })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
