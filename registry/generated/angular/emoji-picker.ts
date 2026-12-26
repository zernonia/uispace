// Generated from registry/emoji-picker/emoji-picker.spec.mjs: edit the spec, then run `pnpm generate`.
// An emoji picker: search, category tabs that follow your scroll, arrow-key navigation, a live preview and your recent picks on top.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, output, signal } from '@angular/core'
import { createEmojiPicker, type EmojiCategory } from '@uispace/core/emoji-picker'

@Component({
  selector: 'us-emoji-picker',
  host: { style: 'display: contents' },
  template: `
    <div data-slot="emoji-picker" data-us [attr.data-searching]="state().searching ? '' : undefined" [attr.class]="hostClass()" [style.--cols]="state().columns" [style.--tab]="state().tab" [style.--tabs]="state().tabs.length">
      <input type="search" data-slot="emoji-picker-search" autocomplete="off" [attr.placeholder]="state().placeholder" [attr.aria-label]="state().placeholder" />
      <nav data-slot="emoji-picker-tabs" aria-label="Categories">
        @for (t of state().tabs; track t.id) {
          <button type="button" data-slot="emoji-picker-tab" [attr.aria-label]="t.label" [attr.title]="t.label" [attr.aria-current]="t.on ? 'true' : undefined" (click)="controller.go(t.id)">{{ t.icon }}</button>
        }
        <span data-slot="emoji-picker-marker" aria-hidden="true"></span>
      </nav>
      <div data-slot="emoji-picker-grid" role="group" aria-label="Emoji">
        @for (s of state().sections; track s.id) {
          <section data-slot="emoji-picker-section" [attr.data-section]="s.id">
            <h4>{{ s.label }}</h4>
            <div data-slot="emoji-picker-items">
              @for (x of s.items; track x.id) {
                <button type="button" data-slot="emoji-picker-emoji" [attr.aria-label]="x.n" [attr.tabindex]="x.on ? 0 : -1" [attr.data-active]="x.on ? '' : undefined" [attr.data-picked]="x.picked ? '' : undefined" (pointerenter)="controller.hover(x.id)" (focus)="controller.hover(x.id)" (click)="controller.pick(x.id)">{{ x.e }}</button>
              }
            </div>
          </section>
        }
        @if (state().none) {
          <p data-slot="emoji-picker-empty">No emoji for “{{ state().q }}”.</p>
        }
      </div>
      <footer data-slot="emoji-picker-preview" aria-live="polite">
        <span data-slot="emoji-picker-preview-emoji" aria-hidden="true">{{ state().preview }}</span>
        <span data-slot="emoji-picker-preview-name">{{ state().previewName }}</span>
      </footer>
    </div>
  `,
})
export class EmojiPicker {
  readonly categories = input<EmojiCategory[]>()
  readonly recent = input<string[]>()
  readonly columns = input<number>()
  readonly placeholder = input<string>()
  readonly pick = output<{ emoji: string; name: string }>()
  /** The class on <us-emoji-picker>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createEmojiPicker({
    categories: undefined,
    recent: undefined,
    columns: undefined,
    placeholder: undefined,
    onPick: (event) => this.pick.emit(event),
  })
  protected readonly state = signal(this.controller.getState())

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
