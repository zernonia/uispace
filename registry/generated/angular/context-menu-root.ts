// Generated from registry/context-menu/context-menu.spec.mjs: edit the spec, then run `pnpm generate`.
// The context menu as parts: holds the menu, and reports the item picked (`select`). Put a Target and a Content inside.
// Content: children of <us-context-menu-root>
import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, output, signal } from '@angular/core'
import { createContextMenu, type MenuEntry } from '@uispace/core/context-menu'

@Component({
  selector: 'us-context-menu-root',
  host: { style: 'display: contents' },
  template: `
    <div data-slot="context-menu" data-us [attr.class]="hostClass()">
      <ng-content>

      </ng-content>
    </div>
  `,
})
export class ContextMenuRoot {
  readonly items = input<MenuEntry[]>()
  readonly select = output<{ item: MenuEntry }>()
  /** The class on <us-context-menu-root>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  /** Shared with the parts inside. */
  readonly controller = createContextMenu({
    items: undefined,
    onSelect: (event) => this.select.emit(event),
  })
  readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setItems(this.items()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="context-menu"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'context-menu', controller: this.controller, agent: {'actions':{'select':'Choose a menu item: pass its id.','close':'Close the menu.'}} })
      el.addEventListener('select', (e: Event) => { if (!(e instanceof CustomEvent)) e.stopPropagation() })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
