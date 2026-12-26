// Generated from registry/radial-menu/radial-menu.spec.mjs: edit the spec, then run `pnpm generate`.
// A round button that fans its actions out in an arc, one after another.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, output, signal } from '@angular/core'
import { createRadialMenu, type RadialItem } from '@uispace/core/radial-menu'

@Component({
  selector: 'us-radial-menu',
  host: { style: 'display: contents' },
  template: `
    <div data-slot="radial-menu" data-us [attr.data-open]="state().open ? '' : undefined" [attr.class]="hostClass()">
      @for (item of state().items; track item.id) {
        <button type="button" data-slot="radial-menu-item" [attr.aria-label]="item.label" [attr.title]="item.label" [attr.tabindex]="state().open ? 0 : -1" (click)="controller.select(item.id)" [style.--angle]="item.angle" [style.--i]="item.i">{{ item.icon }}</button>
      }
      <button type="button" data-slot="radial-menu-trigger" aria-label="Actions" [attr.aria-expanded]="state().open ? 'true' : 'false'" (click)="controller.toggle()"></button>
    </div>
  `,
})
export class RadialMenu {
  readonly items = input.required<RadialItem[]>()
  readonly select = output<{ item: RadialItem }>()
  /** The class on <us-radial-menu>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createRadialMenu({
    items: [] as RadialItem[],
    onSelect: (event) => this.select.emit(event),
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setItems(this.items()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="radial-menu"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'radial-menu', controller: this.controller, agent: {'actions':{'toggle':'Fan the actions out, or fold them back.','select':'Choose an action: pass its id.'}} })
      el.addEventListener('select', (e: Event) => { if (!(e instanceof CustomEvent)) e.stopPropagation() })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
