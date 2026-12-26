// Generated from registry/emoji-picker/emoji-picker.spec.mjs: edit the spec, then run `pnpm generate`.
// An emoji picker: search, category tabs that follow your scroll, arrow-key navigation, a live preview and your recent picks on top.
import { createEffect, createSignal, For, onSettled, Show } from 'solid-js'
import { createEmojiPicker, type EmojiCategory } from '@uispace/core/emoji-picker'

export interface EmojiPickerProps {
  categories?: EmojiCategory[]
  recent?: string[]
  columns?: number
  placeholder?: string
  onPick?: (event: { emoji: string; name: string }) => void

  /** Added to the root element's classes. */
  class?: string
}

export function EmojiPicker(props: EmojiPickerProps) {
  const controller = createEmojiPicker({
    categories: props.categories,
    recent: props.recent,
    columns: props.columns,
    placeholder: props.placeholder,
    onPick: (event) => props.onPick?.(event),
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['div']

  createEffect(() => props.categories, (value) => controller.setCategories(value))
  createEffect(() => props.recent, (value) => controller.setRecent(value))
  createEffect(() => props.columns, (value) => controller.setColumns(value))
  createEffect(() => props.placeholder, (value) => controller.setPlaceholder(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'emoji-picker', controller: controller, agent: {'actions':{'search':'Filter the emoji: pass the search text.','go':'Scroll to a category: pass its id.','pick':'Choose an emoji: pass its id.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <div data-slot="emoji-picker" data-us="" ref={root} data-searching={state().searching ? '' : undefined} class={props.class} style={{ '--cols': state().columns, '--tab': state().tab, '--tabs': state().tabs.length }}>
      <input type="search" data-slot="emoji-picker-search" autocomplete="off" placeholder={state().placeholder} aria-label={state().placeholder} />
      <nav data-slot="emoji-picker-tabs" aria-label="Categories">
        <For each={state().tabs} keyed={(t: any) => t.id}>
          {(t$: () => any) => (
            <button type="button" data-slot="emoji-picker-tab" aria-label={t$().label} title={t$().label} aria-current={t$().on ? 'true' : undefined} onClick={() => controller.go(t$().id)}>{t$().icon}</button>
          )}
        </For>
        <span data-slot="emoji-picker-marker" aria-hidden="true"></span>
      </nav>
      <div data-slot="emoji-picker-grid" role="group" aria-label="Emoji">
        <For each={state().sections} keyed={(s: any) => s.id}>
          {(s$: () => any) => (
            <section data-slot="emoji-picker-section" data-section={s$().id}>
              <h4>{s$().label}</h4>
              <div data-slot="emoji-picker-items">
                <For each={s$().items} keyed={(x: any) => x.id}>
                  {(x$: () => any) => (
                    <button type="button" data-slot="emoji-picker-emoji" aria-label={x$().n} tabindex={x$().on ? 0 : -1} data-active={x$().on ? '' : undefined} data-picked={x$().picked ? '' : undefined} onPointerEnter={() => controller.hover(x$().id)} onFocus={() => controller.hover(x$().id)} onClick={() => controller.pick(x$().id)}>{x$().e}</button>
                  )}
                </For>
              </div>
            </section>
          )}
        </For>
        <Show when={state().none}>
          <p data-slot="emoji-picker-empty">No emoji for “{state().q}”.</p>
        </Show>
      </div>
      <footer data-slot="emoji-picker-preview" aria-live="polite">
        <span data-slot="emoji-picker-preview-emoji" aria-hidden="true">{state().preview}</span>
        <span data-slot="emoji-picker-preview-name">{state().previewName}</span>
      </footer>
    </div>
  )
}
