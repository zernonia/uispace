// Generated from registry/emoji-picker/emoji-picker.spec.mjs: edit the spec, then run `pnpm generate`.
// The emoji picker as parts: holds the controller, and the parts inside (search, tabs, grid, empty, preview) go in any order.
import { createEffect, createSignal, onSettled } from 'solid-js'
import type { JSX } from '@solidjs/web'
import { createEmojiPicker, type EmojiCategory } from '@uispace/core/emoji-picker'
import { EmojiPickerContext } from './emoji-picker-context'

export interface EmojiPickerRootProps {
  categories?: EmojiCategory[]
  recent?: string[]
  columns?: number
  placeholder?: string
  onPick?: (event: { emoji: string; name: string }) => void
  children?: JSX.Element
  /** Added to the root element's classes. */
  class?: string
}

export function EmojiPickerRoot(props: EmojiPickerRootProps) {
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
    <EmojiPickerContext value={{ controller, state }}>
      <div data-slot="emoji-picker" data-us="" ref={root} data-searching={state().searching ? '' : undefined} class={props.class} style={{ '--cols': state().columns, '--tab': state().tab, '--tabs': state().tabs.length }}>{props.children}</div>
    </EmojiPickerContext>
  )
}
