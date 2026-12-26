'use client'
// Generated from registry/emoji-picker/emoji-picker.spec.mjs: edit the spec, then run `pnpm generate`.
// An emoji picker: search, category tabs that follow your scroll, arrow-key navigation, a live preview and your recent picks on top.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from 'react'
import { createEmojiPicker, type EmojiCategory } from '@uispace/core/emoji-picker'

export interface EmojiPickerProps {
  categories?: EmojiCategory[]
  recent?: string[]
  columns?: number
  placeholder?: string
  onPick?: (event: { emoji: string; name: string }) => void

  /** Added to the root element's classes. */
  className?: string
}

export function EmojiPicker(props: EmojiPickerProps) {
  const [controller] = useState(() => createEmojiPicker({ categories: props.categories, recent: props.recent, columns: props.columns, placeholder: props.placeholder }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['div']>(null)

  // Latest handlers on every render, so callers can pass inline functions.
  useEffect(() => {
    controller.setOptions({ onPick: props.onPick })
  })
  useEffect(() => controller.setCategories(props.categories), [controller, props.categories])
  useEffect(() => controller.setRecent(props.recent), [controller, props.recent])
  useEffect(() => controller.setColumns(props.columns), [controller, props.columns])
  useEffect(() => controller.setPlaceholder(props.placeholder), [controller, props.placeholder])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'emoji-picker', controller: controller, agent: {'actions':{'search':'Filter the emoji: pass the search text.','go':'Scroll to a category: pass its id.','pick':'Choose an emoji: pass its id.'}} })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <div data-slot="emoji-picker" data-us="" ref={root} data-searching={state.searching ? '' : undefined} className={props.className} style={{ '--cols': state.columns, '--tab': state.tab, '--tabs': state.tabs.length } as CSSProperties}>
      <input type="search" data-slot="emoji-picker-search" autoComplete="off" placeholder={state.placeholder} aria-label={state.placeholder} />
      <nav data-slot="emoji-picker-tabs" aria-label="Categories">
        {state.tabs.map((t) => (
          <button key={t.id} type="button" data-slot="emoji-picker-tab" aria-label={t.label} title={t.label} aria-current={t.on ? 'true' : undefined} onClick={() => controller.go(t.id)}>{t.icon}</button>
        ))}
        <span data-slot="emoji-picker-marker" aria-hidden="true"></span>
      </nav>
      <div data-slot="emoji-picker-grid" role="group" aria-label="Emoji">
        {state.sections.map((s) => (
          <section key={s.id} data-slot="emoji-picker-section" data-section={s.id}>
            <h4>{s.label}</h4>
            <div data-slot="emoji-picker-items">
              {s.items.map((x) => (
                <button key={x.id} type="button" data-slot="emoji-picker-emoji" aria-label={x.n} tabIndex={x.on ? 0 : -1} data-active={x.on ? '' : undefined} data-picked={x.picked ? '' : undefined} onPointerEnter={() => controller.hover(x.id)} onFocus={() => controller.hover(x.id)} onClick={() => controller.pick(x.id)}>{x.e}</button>
              ))}
            </div>
          </section>
        ))}
        {state.none ? (
          <p data-slot="emoji-picker-empty">No emoji for “{state.q}”.</p>
        ) : null}
      </div>
      <footer data-slot="emoji-picker-preview" aria-live="polite">
        <span data-slot="emoji-picker-preview-emoji" aria-hidden="true">{state.preview}</span>
        <span data-slot="emoji-picker-preview-name">{state.previewName}</span>
      </footer>
    </div>
  )
}
