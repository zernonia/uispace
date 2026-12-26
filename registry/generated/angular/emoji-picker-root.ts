// Generated from registry/emoji-picker/emoji-picker.spec.mjs: edit the spec, then run `pnpm generate`.
// The emoji picker as parts: holds the controller, and the parts inside (search, tabs, grid, empty, preview) go in any order.
// Content: children of <us-emoji-picker-root>
import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, output, signal } from '@angular/core'
import { createEmojiPicker, type EmojiCategory } from '@uispace/core/emoji-picker'

@Component({
  selector: 'us-emoji-picker-root',
  host: { style: 'display: contents' },
  template: `
    <div data-slot="emoji-picker" data-us [attr.data-searching]="state().searching ? '' : undefined" [attr.class]="hostClass()" [style.--cols]="state().columns" [style.--tab]="state().tab" [style.--tabs]="state().tabs.length">
      <ng-content>

      </ng-content>
    </div>
  `,
})
export class EmojiPickerRoot {
  readonly categories = input<EmojiCategory[]>()
  readonly recent = input<string[]>()
  readonly columns = input<number>()
  readonly placeholder = input<string>()
  readonly pick = output<{ emoji: string; name: string }>()
  /** The class on <us-emoji-picker-root>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  /** Shared with the parts inside. */
  readonly controller = createEmojiPicker({
    categories: undefined,
    recent: undefined,
    columns: undefined,
    placeholder: undefined,
    onPick: (event) => this.pick.emit(event),
  })
  readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setCategories(this.categories()))
    effect(() => this.controller.setRecent(this.recent()))
    effect(() => this.controller.setColumns(this.columns()))
    effect(() => this.controller.setPlaceholder(this.placeholder()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="emoji-picker"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'emoji-picker', controller: this.controller, agent: {'actions':{'search':'Filter the emoji: pass the search text.','go':'Scroll to a category: pass its id.','pick':'Choose an emoji: pass its id.'}} })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
