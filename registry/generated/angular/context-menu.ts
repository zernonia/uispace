// Generated from registry/context-menu/context-menu.spec.mjs: edit the spec, then run `pnpm generate`.
// Right-click, long-press or Shift+F10 on an area for a menu at the pointer; arrows, Enter and Escape work.
// Content: children of <us-context-menu>
import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, output, signal } from '@angular/core'
import { createContextMenu, type MenuEntry } from '@uispace/core/context-menu'

@Component({
  selector: 'us-context-menu',
  host: { style: 'display: contents' },
  template: `
    <div data-slot="context-menu" data-us [attr.class]="hostClass()">
      <div data-slot="context-menu-target" tabindex="0" aria-haspopup="menu">
        <ng-content>

        </ng-content>
      </div>
      @if (state().open) {
        <div role="menu" tabindex="-1" data-slot="context-menu-content" [style.--menu-x]="state().x + 'px'" [style.--menu-y]="state().y + 'px'">
          @for (row of state().rows; track row.id) {
            <div role="none" data-slot="context-menu-row">
              @if (row.separator) {
                <div role="separator" data-slot="context-menu-separator"></div>
              } @else {
                <button type="button" role="menuitem" tabindex="-1" data-slot="context-menu-item" [attr.data-highlighted]="row.highlighted ? '' : undefined" [attr.data-danger]="row.danger ? '' : undefined" [disabled]="row.disabled" (click)="controller.select(row.id)" (pointerenter)="controller.hover(row.id)">
                  <span>{{ row.label ?? '' }}</span>
                  @if (row.shortcut) {
                    <kbd data-slot="context-menu-shortcut">{{ row.shortcut ?? '' }}</kbd>
                  }
                </button>
              }
            </div>
          }
        </div>
      }
    </div>
  `,
})
export class ContextMenu {
  readonly items = input<MenuEntry[]>()
  readonly select = output<{ item: MenuEntry }>()
  /** The class on <us-context-menu>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createContextMenu({
    items: undefined,
    onSelect: (event) => this.select.emit(event),
  })
  protected readonly state = signal(this.controller.getState())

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
