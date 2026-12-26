'use client'
// Generated from registry/emoji-picker/emoji-picker.spec.mjs: edit the spec, then run `pnpm generate`.
// The emoji picker as parts: holds the controller, and the parts inside (search, tabs, grid, empty, preview) go in any order.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties, type ReactNode } from 'react'
import { createEmojiPicker, type EmojiCategory } from '@uispace/core/emoji-picker'
import { EmojiPickerContext } from './emoji-picker-context'

export interface EmojiPickerRootProps {
  categories?: EmojiCategory[]
  recent?: string[]
  columns?: number
  placeholder?: string
  onPick?: (event: { emoji: string; name: string }) => void
  children?: ReactNode
  /** Added to the root element's classes. */
  className?: string
}

export function EmojiPickerRoot(props: EmojiPickerRootProps) {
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
    <EmojiPickerContext.Provider value={{ controller, state }}>
      <div data-slot="emoji-picker" data-us="" ref={root} data-searching={state.searching ? '' : undefined} className={props.className} style={{ '--cols': state.columns, '--tab': state.tab, '--tabs': state.tabs.length } as CSSProperties}>{props.children}</div>
    </EmojiPickerContext.Provider>
  )
}
